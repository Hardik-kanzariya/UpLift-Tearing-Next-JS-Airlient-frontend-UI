"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, CirclePlus } from "lucide-react";

// ---------------- MOCK DATA ----------------
const campaigns = [
  { id: 1, title: "Name Of Campaign Goes Here", created: "24/12/23", date: "24 Dec 21 - 06 Jan 22", status: "Live" },
  { id: 2, title: "Name Of Advertisement Goes Here", created: "24/12/23", date: "24 Dec 21 - 06 Jan 22", status: "Scheduled" },
  { id: 3, title: "Name Of Advertisement Goes Here", created: "24/12/23", date: "24 Dec 21 - 06 Jan 22", status: "Completed" },
  { id: 4, title: "Name Of Advertisement Goes Here", created: "24/12/23", date: "24 Dec 21 - 06 Jan 22", status: "Paused" },
];

// ---------------- BADGE COLORS ----------------
const badgeColors: Record<string, string> = {
  Live: "bg-green-100 text-green-700",
  Scheduled: "bg-blue-100 text-blue-700",
  Completed: "bg-gray-200 text-gray-700",
  Paused: "bg-red-100 text-red-700",
};

export default function CampaignPage() {
  const [tab, setTab] = useState("all");

  // FILTERING LOGIC
  const filteredCampaigns = campaigns.filter((c) => {
    if (tab === "all") return true;
    if (tab === "active") return c.status === "Live";
    if (tab === "scheduled") return c.status === "Scheduled";
    if (tab === "completed") return c.status === "Completed";
    return true;
  });

  return (
    <div className="bg-white rounded-lg mt-7.5">
      <Tabs value={tab} onValueChange={setTab} className="w-full pt-5 pb-5 pr-7.5 pl-7.5">

        {/* ---------- Tabs Header ---------- */}
        <TabsList className="bg-transparent gap-6  flex-wrap md:flex-nowrap md:gap-6 
    px-2 md:px-0  md:justify-start lg:justify-normal ">

          <TabsTrigger
            value="all"
            className="text-[13px] text-Semibold text-dark-sapphire px-1 pb-3 hover:bg-none data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 data-[state=active]:border-blue-600 data-[state=active]:text-black data-[state=active]:shadow-none rounded-none cursor-pointer whitespace-nowrap"
          >
            All Campaigns (200)
          </TabsTrigger>

          <TabsTrigger
            value="active"
            className="text-[13px] text-Semibold text-dark-sapphire px-1 pb-3 hover:bg-none data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 data-[state=active]:border-blue-600 data-[state=active]:text-black data-[state=active]:shadow-none rounded-none cursor-pointer"
          >
            Active (4)
          </TabsTrigger>

          <TabsTrigger
            value="scheduled"
            className="text-[13px] text-Semibold text-dark-sapphire px-1 pb-3 hover:bg-none data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 data-[state=active]:border-blue-600 data-[state=active]:text-black data-[state=active]:shadow-none rounded-none cursor-pointer"
          >
            Scheduled (8)
          </TabsTrigger>

          <TabsTrigger
            value="completed"
           className="text-[13px] text-Semibold text-dark-sapphire px-1 pb-3 hover:bg-none data-[state=active]:border-b-3 border-t-0 border-l-0 border-r-0 data-[state=active]:border-blue-600 data-[state=active]:text-black data-[state=active]:shadow-none rounded-none cursor-pointer  md:mb-11 lg:mb-0 "
          >
            Completed (39)
          </TabsTrigger>

          {/* Button Inside Tab */}
          <TabsTrigger value="create" className="cursor-pointer md:mb-11 lg:mb-0">
            <Button className="bg-blue hover:bg-blue-500 font-normal text-white gap-2 text-[13px] p-5.5 cursor-pointer">
              <CirclePlus className="cursor-pointer" /> Campaign
            </Button>
          </TabsTrigger>
        </TabsList>

        {/* ---------- TAB CONTENT ---------- */}
        <TabsContent value={tab} className="mt-15 md:mt-0 lg:mt-3.5">
          {filteredCampaigns.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between py-4 border-b last:border-0" 
            >
              {/* LEFT TEXT */}
              <div>
                <h3 className="text-[13px] text-black-olive">{c.title}</h3>
                <p className="text-[12px] text-gray-500 mt-1">
                  Created on <span className="font-semibold">{c.created}</span>
                </p>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex  items-center gap-8">
                <div className="text-[13px] text-black-olive whitespace-nowrap">
                  {c.date}
                  <Badge
                    className={`flex text-[11px] px-2 py-1 rounded-md mt-1.5 cursor-pointer ${badgeColors[c.status]}`}
                  >
                    {c.status}
                  </Badge>
                </div>

                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 p-0 rounded-md bg-gray-100 cursor-pointer hover:bg-gray-100"
                >
                  <ArrowRight size={15} className="text-gray-500" />
                </Button>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
