import { redirect } from "next/navigation";

import { columns } from "./columns";
import { DataTable } from "./data-table";

import { auth } from "@/auth";
import DataRenderer from "@/components/DataRenderer";
import { EMPTY_QUERIES } from "@/constants/states";
import { getQueries } from "@/lib/actions/query.action";
import { Calendar22 } from "@/components/Calender";

interface SearchParams {
  searchParams: Promise<{ [key: string]: string }>;
}

const QueriesAll = async ({ searchParams }: SearchParams) => {
  const session = await auth();

  if (
    !session ||
    (session?.user?.email !== "singlas106@gmail.com" &&
      session?.user?.email !== "sapsonpharma@gmail.com")
  ) {
    redirect("/");
  }
  const { page, pageSize, query, filter } = await searchParams;
  const { success, data, error } = await getQueries({
    page: Number(page) || 1,
    pageSize: Number(pageSize) || 10,
    query: query || "",
    filter: filter || "",
  });
  const { queries, totalQueries } = data || {};

  const totalPages = Math.max(
    0,
    Math.ceil((totalQueries ?? 0) / Number(pageSize ?? 10))
  );

  return (
    <>
      <section className="flex w-full justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="h1-bold text-dark100_light900 mb-10">All Queries</h1>
      </section>
      <Calendar22 />

      <DataRenderer
        success={success}
        error={error}
        data={queries}
        empty={EMPTY_QUERIES}
        render={(queries) => (
          <div className="container mx-auto py-10">
            <DataTable
              columns={columns}
              data={queries}
              totalPages={totalPages}
            />
          </div>
        )}
      />
    </>
  );
};
export default QueriesAll;
