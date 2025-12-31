"use client";

import TopProfessionals from "../dashboard/TopProfessionals";
import CampaignPage from "./Campaigns";

export default function BottomSection() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-4">
        <TopProfessionals />
      </div>

      <div className="col-span-12 md:col-span-8">
        <CampaignPage />
      </div>
    </div>
  );
}
