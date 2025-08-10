"use client";

import { useRouter, useSearchParams } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "./ui/label";

export function Pagination({ totalPages }: { totalPages: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(page));
    router.push(`?${params.toString()}`);
  };
  const handlePageSizeChange = (pageSize: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("pageSize", String(pageSize));
    params.set("page", "1");
    router.push(`?${params.toString()}`);
  };
  const pageSizeArr = [10, 20, 30, 40, 50];
  return (
    <div className="my-10 text-dark100_light900 flex justify-between items-center max-md:flex-col max-md:items-start max-md:gap-5">
      <div className="">
        <Label>Page Size</Label>
        <Select
          defaultValue={searchParams.get("pageSize") || "10"}
          onValueChange={(value) => handlePageSizeChange(Number(value))}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Choose Page Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {pageSizeArr.map((item: number, idx: number) => (
                <SelectItem key={idx} value={String(item)}>
                  {item}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        {totalPages > 1 &&
          Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            return (
              <button
                key={page}
                className={`px-3 py-1 rounded text-dark100_light900 ${
                  currentPage === page ? "bg-primary-500" : ""
                }`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            );
          })}
      </div>
    </div>
  );
}
