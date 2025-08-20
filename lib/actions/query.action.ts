"use server";

import { Error, FilterQuery } from "mongoose";

import action from "../handlers/action";
import handleError from "../handlers/error";
import {
  AskQuerySchema,
  EditQuerySchema,
  PaginatedSearchParamsSchema,
} from "../validations";
import ejs from "ejs";
import path from "path";

import Query, { IQuery, IQueryDoc } from "@/database/query.model";
import sendMail from "../sendMail";
import ExcelJS from "exceljs";
import { auth } from "@/auth";
// import { headers } from "next/headers";
// import { rateLimit } from "../rateLimiter";
export async function createQuery(
  params: IQuery
): Promise<ActionResponse<Query>> {
  // const h = await headers();
  // const ip = h.get("x-forwarded-for") || "unknown";
  // const ua = h.get("user-agent") || "unknown";

  // const allowed = await rateLimit(ip, ua);
  // if (!allowed) {
  //   return {
  //     success: false,
  //     status: 429,
  //     error: { message: "Too many requests. Please try again later." },
  //   };
  // }

  const validationResult = await action({
    params,
    schema: AskQuerySchema,
    // authorize: true,
  });
  if (validationResult instanceof Error) {
    return handleError(validationResult) as ErrorResponse;
  }

  try {
    const query = await Query.create({
      name: params.name,
      email: params.email,
      phone: params.phone,
      drug_license: params.drug_license,
      gst: params.gst,
      wholesaler: params.wholesaler,
      products: params.products,
      comment: params.comment,
      status: params.status,
    });

    if (!query) {
      throw new Error("Failed to create question");
    }

    const data = {
      name: params.name,
      email: params.email,
      phone: params.phone,
      products: params.products,
    };

    await ejs.renderFile(
      path.resolve(process.cwd(), "lib/mails/query-mail.ejs"),
      data
    );

    try {
      await sendMail({
        email: "akshitaggarwal06@gmail.com",
        subject: "Got a new order Query",
        template: "query-mail.ejs",
        data,
      });
      return { success: true, data: JSON.parse(JSON.stringify(query)) };
    } catch (error: any) {
      return handleError(error) as ErrorResponse;
    }
  } catch (error) {
    console.log(error, "smjh pao to");
    return handleError(error) as ErrorResponse;
  }
}

export async function getQueries(
  params: PaginatedSearchParams
): Promise<
  ActionResponse<{ queries: Query[]; isNext: boolean; totalQueries: number }>
> {
  const session = await auth();

  if (
    !session ||
    (session?.user?.email !== "singlas106@gmail.com" &&
      session?.user?.email !== "sapsonpharma@gmail.com")
  ) {
    throw new Error("Not Authorised to see this page");
  }
  const validationResult = await action({
    params,
    schema: PaginatedSearchParamsSchema,
  });

  if (validationResult instanceof Error) {
    return handleError(validationResult) as ErrorResponse;
  }

  const { page = 1, pageSize = 2, query = "", filter } = params;
  const skip = (Number(page) - 1) * pageSize;
  const limit = Number(pageSize);

  const filterQuery: FilterQuery<typeof Query> = {};

  if (query) {
    filterQuery.$or = [
      { title: { $regex: new RegExp(query, "i") } },
      { content: { $regex: new RegExp(query, "i") } },
    ];
  }

  let sortCriteria = {};

  switch (filter) {
    case "newest":
      sortCriteria = { createdAt: -1 };
      break;
    default:
      sortCriteria = { createdAt: -1 };
      break;
  }

  try {
    const totalQueries = await Query.countDocuments(filterQuery);

    const queries = await Query.find(filterQuery)
      // .populate("tags", "name")
      // .populate("author", "name image")
      // .lean()
      .sort(sortCriteria)
      .skip(skip)
      .limit(limit);

    const isNext = totalQueries > skip + queries.length;

    return {
      success: true,
      data: {
        queries: JSON.parse(JSON.stringify(queries)),
        isNext,
        totalQueries,
      },
    };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}

export async function editQuery(
  params: EditQueryParams
): Promise<ActionResponse<IQueryDoc>> {
  const validationResult = await action({
    params,
    schema: EditQuerySchema,
  });

  if (validationResult instanceof Error) {
    return handleError(validationResult) as ErrorResponse;
  }
  const { queryId, comment, status } = params;
  try {
    const query = await Query.findById(queryId);

    if (!query) {
      throw new Error("Query not found");
    }

    query.comment = comment;
    query.status = status;
    await query.save();

    return { success: true, data: JSON.parse(JSON.stringify(query)) };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}

interface ExportQueryParams {
  dateFrom: string;
  dateTo: string;
}

export async function exportQueries({
  dateFrom,
  dateTo,
}: ExportQueryParams): Promise<
  ActionResponse<{ queries: Query[]; success: boolean; message: string }>
> {
  try {
    const start = new Date(dateFrom);
    const end = new Date(dateTo);
    end.setHours(23, 59, 59, 999);

    const queries = await Query.find({
      createdAt: { $gte: start, $lte: end },
    }).lean();

    if (!queries.length) {
      return {
        success: false,
        message: "No records found in this date range.",
      };
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Queries");

    worksheet.columns = [
      { header: "Name", key: "name", width: 20 },
      { header: "Email", key: "email", width: 35 },
      { header: "Phone", key: "phone", width: 15 },
      { header: "Drug License", key: "drug_license", width: 15 },
      { header: "GST", key: "gst", width: 15 },
      { header: "Wholesaler", key: "wholesaler", width: 15 },
      { header: "Products", key: "products", width: 50 },
      { header: "Status", key: "status", width: 10 },
      { header: "Comment", key: "comment", width: 10 },
      { header: "Created At", key: "createdAt", width: 20 },
    ];

    queries.forEach((q) => {
      worksheet.addRow({
        ...q,
        products: q.products?.join(", "),
        createdAt: new Date(q.createdAt).toLocaleString(),
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const base64 = Buffer.from(buffer).toString("base64");

    return { success: true, file: base64 };
  } catch (error) {
    console.log(error, "while trying to download");
    return handleError(error) as ErrorResponse;
  }
}
