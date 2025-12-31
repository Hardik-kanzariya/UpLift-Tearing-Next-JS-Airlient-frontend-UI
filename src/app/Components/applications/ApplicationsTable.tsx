"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Application } from "@/types";

const statusColor = {
  Pending: "bg-orange-100 text-orange-600",
  Accepted: "bg-green-100 text-green-600",
  Rejected: "bg-red-100 text-red-600",
};

export default function ApplicationsTable({ rows }: { rows: Application[] }) {
  return (
    <div className="max-h-[420px] overflow-y-scroll hide-scrollbar w-full overflow-x-auto">
      {/* Header */}
      <div className="hidden md:grid grid-cols-12 text-xs font-medium text-gray-500 border-b pb-3 sticky top-0 bg-white z-10">
        <p className="col-span-2">ROLE</p>
        <p className="col-span-3">USER</p>
        <p className="col-span-3">PHONE</p>
        <p className="col-span-3">DOCUMENTS</p>
        <p className="col-span-1">STATUS</p>
      </div>

      {/* Rows */}
      {rows.map((row) => (
        <div
          key={row.id}
          className="md:grid grid-cols-12 flex flex-col py-4 border-b text-[13px]"
        >
          {/* MOBILE */}
          <div className="md:hidden flex flex-col gap-3">
            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">
                Role:
              </span>
              <p>{row.role}</p>
            </div>

            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">
                User:
              </span>
              <div className="flex flex-col">
                <p className="font-medium text-sm">{row.name}</p>
                <p className="text-[13px] text-gray-500">{row.email}</p>
              </div>
            </div>

            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">
                Phone:
              </span>
              <p>{row.phone}</p>
            </div>

            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">
                Documents:
              </span>
              <Link href="#" className="text-blue-500 underline">
                {row.document}
              </Link>
            </div>

            <div className="flex gap-2 items-center">
              <span className="font-semibold text-gray-500 min-w-[90px]">
                Status:
              </span>
              <Badge
                className={`h-6 px-3 rounded-full text-xs ${
                  statusColor[row.status]
                }`}
              >
                {row.status}
              </Badge>
            </div>
          </div>

          {/* DESKTOP */}
          <p className="hidden md:flex col-span-2">{row.role}</p>

          <div className="hidden md:flex flex-col col-span-3">
            <p className="font-medium text-sm">{row.name}</p>
            <p className="text-[13px] text-gray-500">{row.email}</p>
          </div>

          <p className="hidden md:flex col-span-3">{row.phone}</p>

          <Link
            href="#"
            className="hidden md:flex col-span-3 text-blue-500 underline"
          >
            {row.document}
          </Link>

          <Badge
            className={`hidden md:flex col-span-1 pt-1 px-4 pb-1 h-7.5 rounded-full text-xs items-center justify-center ${
              statusColor[row.status]
            }`}
          >
            {row.status}
          </Badge>
        </div>
      ))}
    </div>
  );
}
