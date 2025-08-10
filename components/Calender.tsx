"use client";
import * as React from "react";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { exportQueries } from "@/lib/actions/query.action";
export function Calendar22() {
  const [openFrom, setOpenFrom] = React.useState(false);
  const [openTo, setOpenTo] = React.useState(false);
  const [dateFrom, setDateFrom] = React.useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = React.useState<Date | undefined>(undefined);
  const handleDownload = async () => {
    if (!dateFrom || !dateTo) {
      alert("Please select both From and To dates");
      return;
    }

    const res = await exportQueries({
      dateFrom: dateFrom.toISOString(),
      dateTo: dateTo.toISOString(),
    });

    if (!res.success) {
      alert(res.message || "No records found");
      return;
    }

    const byteArray = Uint8Array.from(atob(res.file), (char) =>
      char.charCodeAt(0)
    );

    const blob = new Blob([byteArray], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `queries_${Date.now()}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  };
  return (
    <div className="flex w-full justify-between gap-3 max-md:flex-col sm:items-center text-dark200_light900 base-medium">
      <div className="flex flex-col gap-3 md:items-center">
        <Label htmlFor="dateFrom" className="px-1 cursor-pointer">
          From
        </Label>
        <Popover open={openFrom} onOpenChange={setOpenFrom}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              id="dateFrom"
              className="w-48 justify-between"
            >
              {dateFrom ? dateFrom.toLocaleDateString() : "Select date"}
              <ChevronDownIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={dateFrom}
              captionLayout="dropdown"
              onSelect={(date) => {
                setDateFrom(date);
                setOpenFrom(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex flex-col gap-3 md:items-center">
        <Label htmlFor="dateTo" className="px-1 cursor-pointer">
          To
        </Label>
        <Popover open={openTo} onOpenChange={setOpenTo}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              id="dateTo"
              className="w-48 justify-between"
            >
              {dateTo ? dateTo.toLocaleDateString() : "Select date"}
              <ChevronDownIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={dateTo}
              captionLayout="dropdown"
              onSelect={(date) => {
                setDateTo(date);
                setOpenTo(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="">
        <Button className="w-48 mt-5 md:mx-auto" onClick={handleDownload}>
          Download excel
        </Button>
      </div>
    </div>
  );
}
