"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Pagination({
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

