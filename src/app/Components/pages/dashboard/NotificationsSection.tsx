"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const notifications = [
  { id: 1, title: "New business account application.", datetime: "Today, 12:45 PM" },
  { id: 2, title: "Report on professional article post.", datetime: "Today, 08:00 AM" },
  { id: 3, title: "Report on user account.", datetime: "21 March 2024, 4:21 PM" },
  { id: 4, title: "Report on user account.", datetime: "21 March 2024, 4:21 PM" },
  { id: 5, title: "Report on user account.", datetime: "21 March 2024, 4:21 PM" },
];

export default function NotificationsSection() {
  return (
    <div className="col-span-12 md:col-span-8">
      <div className="bg-white rounded-lg px-6 py-6">
        <h3 className="text-base font-semibold mb-6">Latest Notifications</h3>

        {notifications.map((n) => (
          <div
            key={n.id}
            className="flex items-center justify-between py-4 border-b last:border-0 mt-1"
          >
            <div className="text-[13px] text-blue-950">{n.title}</div>

            <div className="flex items-center gap-6">
              <span className="text-xs text-gray-500">{n.datetime}</span>

              <Button size="icon" variant="ghost" className="h-7 w-7 bg-gray-100">
                <ArrowRight className="text-gray-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
