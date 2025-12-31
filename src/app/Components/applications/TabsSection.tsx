"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ApplicationsTable from "./ApplicationsTable";

type Props = {
  pending: any[];
  accepted: any[];
  rejected: any[];
  all: any[];
};

export default function TabsSection({
  pending,
  accepted,
  rejected,
  all,
}: Props) {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const paginate = (rows: any[]) => {
    const start = (page - 1) * pageSize;
    return rows.slice(start, start + pageSize);
  };

  const pendingPaginated = paginate(pending);
  const acceptedPaginated = paginate(accepted);
  const rejectedPaginated = paginate(rejected);
  const allPaginated = paginate(all);

  return (
    <Tabs
      defaultValue="pending"
      className="bg-white rounded-lg p-6 shadow-sm md:static 
      mt-17 h-[calc(100vh-170px)] overflow-y-scroll"
      onValueChange={() => setPage(1)} // tab change → page reset
    >
      <TabsList className="pb-2 gap-6 bg-transparent">
        <TabsTrigger
          value="pending"
          className="text-[13px] font-semibold text-dark-sapphire px-1 pb-3
          data-[state=active]:border-b-2 data-[state=active]:border-blue-600
          data-[state=active]:text-black rounded-none cursor-pointer"
        >
          Pending
        </TabsTrigger>

        <TabsTrigger
          value="accepted"
          className="text-[13px] font-semibold text-dark-sapphire px-1 pb-3
          data-[state=active]:border-b-2 data-[state=active]:border-blue-600
          rounded-none cursor-pointer"
        >
          Accepted
        </TabsTrigger>

        <TabsTrigger
          value="rejected"
          className="text-[13px] font-semibold text-dark-sapphire px-1 pb-3
          data-[state=active]:border-b-2 data-[state=active]:border-blue-600
          rounded-none cursor-pointer"
        >
          Rejected
        </TabsTrigger>

        <TabsTrigger
          value="all"
          className="text-[13px] font-semibold text-dark-sapphire px-1 pb-3
          data-[state=active]:border-b-2 data-[state=active]:border-blue-600
          rounded-none cursor-pointer"
        >
          All applications
        </TabsTrigger>
      </TabsList>

      {/* PENDING */}
      <TabsContent value="pending" className="mt-6">
        <ApplicationsTable rows={pendingPaginated} />
      </TabsContent>

      {/* ACCEPTED */}
      <TabsContent value="accepted" className="mt-6">
        <ApplicationsTable rows={acceptedPaginated} />
      </TabsContent>

      {/* REJECTED */}
      <TabsContent value="rejected" className="mt-6">
        <ApplicationsTable rows={rejectedPaginated} />
      </TabsContent>

      {/* ALL */}
      <TabsContent value="all" className="mt-6">
        <ApplicationsTable rows={allPaginated} />
      </TabsContent>
    </Tabs>
  );
}
