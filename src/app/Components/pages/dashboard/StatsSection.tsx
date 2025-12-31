"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

const stats = [
  { title: "Total Users", value: "40,689", change: 8.5, up: true },
  { title: "New Professionals", value: "2,432", change: 8.5, up: true },
  { title: "New Business", value: "889", change: 2.5, up: false },
];

export default function StatsSection() {
  return (
    <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
      {stats.map((s) => (
        <div key={s.title} className="bg-white rounded-lg shadow-sm px-6 py-6">
          <div className="text-[15px] text-black">{s.title}</div>

          <div className="flex items-start justify-between mt-2">
            <div className="text-[32px] font-bold">{s.value}</div>

            <div>
              <div
                className={`flex items-center gap-1 font-semibold ${
                  s.up ? "text-green-600" : "text-red-500"
                }`}
              >
                {s.up ? <TrendingUp /> : <TrendingDown />}
                {s.change}%
              </div>

              <div className="text-[15px] text-black">
                {s.up ? "Up from last week" : "Down from last week"}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
