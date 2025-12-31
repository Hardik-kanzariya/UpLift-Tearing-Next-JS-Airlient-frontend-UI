import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { DateRange } from "react-day-picker";

 const [date, setDate] = useState<DateRange | undefined>();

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
              className="
      p-0 
      bg-white shadow-lg rounded-md
      md:min-w-[360px]
      lg:min-w-[500px]
      md:mr-20
      lg:mr-60
    "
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