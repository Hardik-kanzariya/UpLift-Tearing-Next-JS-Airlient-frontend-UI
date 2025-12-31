"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandItem, CommandList } from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import type { Application } from "@/types";

// ---------------- DATA ----------------

const data: Application[] = [
  { id: 1, role: "Professional", name: "Warren Buffet", email: "windler.warren@runte.net", phone: "+61 221 332 445", document: "filenameofdocument.pdf", status: "Pending" },
  { id: 2, role: "Business", name: "Warren Buffet", email: "windler.warren@runte.net", phone: "+61 221 332 445", document: "filenameofdocument.pdf", status: "Pending" },
  { id: 3, role: "Business", name: "Warren Buffet", email: "windler.warren@runte.net", phone: "+61 221 332 445", document: "filenameofdocument.pdf", status: "Pending" },
  { id: 4, role: "Professional", name: "Warren Buffet", email: "windler.warren@runte.net", phone: "+61 221 332 445", document: "filenameofdocument.pdf", status: "Pending" },
  { id: 5, role: "Professional", name: "Warren Buffet", email: "windler.warren@runte.net", phone: "+61 221 332 445", document: "filenameofdocument.pdf", status: "Accepted" },
  { id: 6, role: "Professional", name: "Warren Buffet", email: "windler.warren@runte.net", phone: "+61 221 332 445", document: "filenameofdocument.pdf", status: "Rejected" },
  { id: 7, role: "Professional", name: "Warren Buffet", email: "windler.warren@runte.net", phone: "+61 221 332 445", document: "filenameofdocument.pdf", status: "Rejected" },
];

const statusColor = {
  Pending: "bg-orange-100 text-orange-600",
  Accepted: "bg-green-100 text-green-600",
  Rejected: "bg-red-100 text-red-600",
};

const sortOrder: Record<string, number> = {
  Pending: 1,
  Accepted: 2,
  Rejected: 3,
};

// ---------------- PAGINATION COMPONENT ----------------
function Pagination({
  page,
  setPage,
  totalPages,
}: {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div
      className="flex items-center gap-2 mt-6
      fixed bottom-1 left-1/2 -translate-x-1/2 w-full justify-center px-4
      z-50
      md:static md:translate-x-0 md:justify-end md:w-auto "
    >
      {/* Prev */}
      <Button
        variant="outline"
        disabled={page === 1}
        className="cursor-pointer border-0 shadow-none hover:bg-transparent text-spanish-gray bg-transparent"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
      >
        <ChevronLeft />
      </Button>

      {/* Page numbers */}
      {pages.map((num) => (
        <Button
          key={num}
          size="sm"
          variant={page === num ? "default" : "outline"}
          className={`cursor-pointer ${
            page === num
              ? "bg-blue-600 text-white"
              : "bg-transparent border-0 shadow-none hover:bg-transparent text-spanish-gray"
          }`}
          onClick={() => setPage(num)}
        >
          {num}
        </Button>
      ))}

      {/* Next */}
      <Button
        variant="outline"
        disabled={page === totalPages}
        className="cursor-pointer border-0 shadow-none hover:bg-transparent bg-transparent text-spanish-gray"
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
      >
        <ChevronRight />
      </Button>
    </div>
  );
}


// ---------------- TABLE COMPONENT (reuse for all tabs) ----------------
function ApplicationsTable({ rows }: { rows: Application[] }) {
  return (
    <div className="max-h-[420px] overflow-y-scroll hide-scrollbar w-full overflow-x-auto">

      {/* DESKTOP HEADER */}
      <div className="hidden md:grid grid-cols-12 text-xs font-medium text-gray-500 border-b pb-3 sticky top-0 bg-white z-10">
        <p className="col-span-2">ROLE</p>
        <p className="col-span-3">USER</p>
        <p className="col-span-3">PHONE</p>
        <p className="col-span-3">DOCUMENTS</p>
        <p className="col-span-1">STATUS</p>
      </div>

      {/* ROWS */}
      {rows.map((row) => (
        <div
          key={row.id}
          className="
            md:grid grid-cols-12 
            flex md:flex-none flex-col 
            py-4 border-b text-[13px] lg:items-center md:items-start
          "
        >
          {/* ---------------- MOBILE VIEW ---------------- */}
          <div className="md:hidden flex flex-col gap-3">

            {/* ROLE */}
            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">Role:</span>
              <p>{row.role}</p>
            </div>

            {/* USER - FIXED FORMAT */}
            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">User:</span>
              <div className="flex flex-col">
                <p className="font-medium text-sm leading-tight">{row.name}</p>
                <p className="text-[13px] text-gray-500 leading-tight">{row.email}</p>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">Phone:</span>
              <p>{row.phone}</p>
            </div>

            {/* DOCUMENT */}
            <div className="flex gap-2 items-start">
              <span className="font-semibold text-gray-500 min-w-[90px]">Documents:</span>
              <Link href="#" className="text-blue-500 underline">{row.document}</Link>
            </div>

            {/* STATUS */}
            <div className="flex gap-2 items-center">
              <span className="font-semibold text-gray-500 min-w-[90px]">Status:</span>
              <Badge className={`h-6 px-3 rounded-full text-xs ${statusColor[row.status]}`}>
                {row.status}
              </Badge>
            </div>

          </div>

          {/* ---------------- DESKTOP VIEW ---------------- */}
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
            className={`
              hidden md:flex col-span-1 pt-1 px-4 pb-1 h-7.5 rounded-full text-xs
              items-center justify-center
              ${statusColor[row.status]}
            `}
          >
            {row.status}
          </Badge>
        </div>
      ))}
    </div>
  );
}



// ---------------- MAIN PAGE ----------------
export default function ApplicationsPage() {
  const [selectedDate, setSelectedDate] = useState("Today");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const ITEMS_PER_PAGE = 5;

  // FILTER
  const filteredData = data.filter(row =>
    row.name.toLowerCase().includes(search.toLowerCase()) ||
    row.email.toLowerCase().includes(search.toLowerCase()) ||
    row.phone.toLowerCase().includes(search.toLowerCase()) ||
    row.role.toLowerCase().includes(search.toLowerCase()) ||
    row.document.toLowerCase().includes(search.toLowerCase())
  );

  // GROUP BY STATUS
  const pendingData = filteredData.filter(row => row.status === "Pending");
  const acceptedData = filteredData.filter(row => row.status === "Accepted");
  const rejectedData = filteredData.filter(row => row.status === "Rejected");
  const allSortedData = [...filteredData].sort(
    (a, b) => sortOrder[a.status] - sortOrder[b.status]
  );

  // PAGINATION LOGIC
  const totalPages = Math.max(1, Math.ceil(filteredData.length / ITEMS_PER_PAGE));
  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;

  const pendingPaginated = pendingData.slice(start, end);
  const acceptedPaginated = acceptedData.slice(start, end);
  const rejectedPaginated = rejectedData.slice(start, end);
  const allPaginated = allSortedData.slice(start, end);

  const dates = ["Today", "Yesterday", "This Week", "This Month"];

  return (
    <main className="p-10 bg-pale-grey min-h-screen ml-10 lg:ml-0  md:overflow-auto overflow-hidden hide-scrollbar ">
      {/* ---------------------- TOP BAR ---------------------- */}
      <div className="flex items-center justify-between mb-[23px] md:relative 
        fixed md:top-0 md:left-0 w-full z-5 
        md:px-20 md:py-3 lg:px-0 lg:py-0">
        <div className="flex items-center gap-4 mt-6 ">
          {/* Search */}
          <div className="relative bg-white ">
            <Input
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); 
              }}
              className="pr-10 w-60 rounded shadow-none border-0 cursor-pointer"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 cursor-pointer" />
          </div>

          {/* Date Dropdown */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-36 justify-between bg-white text-gray-700 border-0 cursor-pointer">
                {selectedDate}
                <ChevronDown size={16} />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="p-2 w-40 cursor-pointer">
              <Command>
                <CommandList>
                  {dates.map(d => (
                    <CommandItem key={d} onSelect={() => setSelectedDate(d)}>
                      {d}
                    </CommandItem>
                  ))}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>

      {/* ---------------------- TABS + TABLE ---------------------- */}
      <Tabs defaultValue="pending" className="bg-white rounded-lg p-6 shadow-sm md:static 
          mt-17 
          h-[calc(100vh-170px)] 
          overflow-y-scroll hide-scrollbar">
        <TabsList className="pb-2 gap-6 bg-transparent">
          <TabsTrigger
            value="pending"
            className="text-[13px] text-Semibold text-dark-sapphire
             px-1 pb-3 hover:bg-none
             data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 
             data-[state=active]:border-blue-600
             data-[state=active]:text-black
             data-[state=active]:shadow-none
             rounded-none cursor-pointer"
          >
            Pending
          </TabsTrigger>

          <TabsTrigger
            value="accepted"
            className="text-[13px] text-Semibold text-dark-sapphire
             px-1 pb-3 hover:bg-none
             data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 
             data-[state=active]:border-blue-600
             data-[state=active]:text-dark-sapphire
             data-[state=active]:shadow-none
             rounded-none cursor-pointer"
          >
            Accepted
          </TabsTrigger>

          <TabsTrigger
            value="rejected"
            className="text-[13px] text-Semibold text-dark-sapphire
             px-1 pb-3 hover:bg-none
             data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 
             data-[state=active]:border-blue-600
             data-[state=active]:text-black
             data-[state=active]:shadow-none
             rounded-none cursor-pointer"
          >
            Rejected
          </TabsTrigger>

          <TabsTrigger
            value="all"
            className="text-[13px] text-Semibold text-dark-sapphire
             px-1 pb-3 hover:bg-none
             data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 
             data-[state=active]:border-blue-600
             data-[state=active]:text-black
             data-[state=active]:shadow-none
             rounded-none cursor-pointer"
          >
            All applications
          </TabsTrigger>
        </TabsList>

        {/* Pending */}
        <TabsContent value="pending" className="mt-6">
          <ApplicationsTable rows={pendingPaginated} />
        </TabsContent>

        {/* Accepted */}
        <TabsContent value="accepted" className="mt-6">
          <ApplicationsTable rows={acceptedPaginated} />
        </TabsContent>

        {/* Rejected */}
        <TabsContent value="rejected" className="mt-6">
          <ApplicationsTable rows={rejectedPaginated} />
        </TabsContent>

        {/* All (sorted P → A → R) */}
        <TabsContent value="all" className="mt-6">
          <ApplicationsTable rows={allPaginated} />
        </TabsContent>
      </Tabs>

      {/* ---------------------- BOTTOM PAGINATION ---------------------- */}
      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </main>
  );
} 