"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChevronDown } from "lucide-react";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

type Props = {
  date: DateRange | undefined;
  setDate: (range: DateRange | undefined) => void;
};

export default function TopBar({ date, setDate }: Props) {
  return (
    <div className="flex items-center justify-between py-6">
      
      {/* Search */}
      <div className="relative bg-white">
        <Input
          placeholder="Search..."
          className="pr-10 border-0 focus-visible:ring-0 cursor-pointer"
        />
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
      </div>

      {/* Date Picker */}
      <Popover>
        <PopoverTrigger asChild>
          <Button className="lg:w-[250px] md:w-[150px] justify-between rounded-none p-4 cursor-pointer bg-white text-gray-400 hover:bg-white">
            <span>
              {date?.from
                ? date.to
                  ? `${format(date.from, "dd MMM yyyy")} - ${format(
                      date.to,
                      "dd MMM yyyy"
                    )}`
                  : format(date.from, "dd MMM yyyy")
                : "Select date range"}
            </span>
            <ChevronDown />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          className="p-0 bg-white shadow-lg rounded-md md:min-w-[360px] lg:min-w-[500px] md:mr-20 lg:mr-60"
        >
          <div className="h-80 overflow-y-auto hide-scrollbar">
            <Calendar
              mode="range"
              numberOfMonths={2}
              selected={date}
              onSelect={setDate}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
