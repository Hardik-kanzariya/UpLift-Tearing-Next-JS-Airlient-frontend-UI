"use client";

import React, { useState } from "react";
import { DateRange } from "react-day-picker";
import TopBar from "./TopBar";
import StatsSection from "./StatsSection";
import NotificationsSection from "./NotificationsSection";
import BottomSection from "./BottomSection";

export default function Page() {
  const [date, setDate] = useState<DateRange | undefined>();

  return (
    <main className="h-screen overflow-hidden bg-gray-100 md:ml-75 lg:ml-0 transition-all ml-10">
      <div className="max-w-7xl mx-auto px-[45px]">
        
        {/* TOP BAR */}
        <TopBar date={date} setDate={setDate} />

        {/* SCROLL AREA */}
        <div className="overflow-y-auto h-[calc(100vh-120px)] pb-10 pr-2 hide-scrollbar">

          {/* STATS + NOTIFICATIONS */}
          <div className="grid grid-cols-12 gap-6 mb-6">
            <StatsSection />
            <NotificationsSection />
          </div>

          {/* BOTTOM SECTION */}
          <BottomSection />

        </div>
      </div>
    </main>
  );
}
