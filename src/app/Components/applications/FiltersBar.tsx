"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandItem, CommandList } from "@/components/ui/command";
import { Search, ChevronDown } from "lucide-react";

export default function FiltersBar({
  search,
  setSearch,
  selectedDate,
  setSelectedDate,
  dates,
  children
}: any) {
  return (
    <div className="flex items-center justify-between mb-[23px] fixed top-0 left-0 w-full px-20 py-3 z-5 md:relative">
      <div className="flex items-center gap-4 mt-6">
        {/* SEARCH */}
        <div className="relative bg-white">
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pr-10 w-60 rounded border-0 shadow-none cursor-pointer"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        {/* DATE DROPDOWN */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-36 justify-between bg-white text-gray-700 border-0">
              {selectedDate}
              <ChevronDown size={16} />
            </Button>
          </PopoverTrigger>

          <PopoverContent className="p-2 w-40 cursor-pointer">
            <Command>
              <CommandList>
                {dates.map((d: string) => (
                  <CommandItem key={d} onSelect={() => setSelectedDate(d)}>
                    {d}
                  </CommandItem>
                ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      {/* Pagination injected */}
      {children}
    </div>
  );
}
