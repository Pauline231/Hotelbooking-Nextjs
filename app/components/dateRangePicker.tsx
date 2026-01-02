"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { DateRange } from "react-day-picker";  // ✅ Use official type

export function DateRangePicker({
  onChange,
}: {
  onChange?: (range: DateRange | undefined) => void;
}) {
  const [range, setRange] = React.useState<DateRange | undefined>(undefined);

  const handleSelect = (selected: DateRange | undefined) => {
    setRange(selected);
    onChange?.(selected);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id="date"
          variant="outline"
          className={cn(
            " justify-start text-left text-[16px] font-normal font-poppins w-full",
            !range?.from && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />

          {range?.from ? (
            range.to ? (
              <>
                {format(range.from, "LLL dd")} — {format(range.to, "LLL dd")}
              </>
            ) : (
              format(range.from, "LLL dd")
            )
          ) : (
            <span>Select dates</span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0">
        <Calendar
          initialFocus
          mode="range"
          selected={range}
          onSelect={handleSelect}
          numberOfMonths={2}
          disabled={(date) => date < new Date()}
        />
      </PopoverContent>
    </Popover>
  );
}
