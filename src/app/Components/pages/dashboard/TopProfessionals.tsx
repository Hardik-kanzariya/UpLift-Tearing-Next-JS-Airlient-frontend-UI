"use client";

import Image from "next/image";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { icons, Star, StarIcon } from "lucide-react";

const professionals = [
  {
    id: 1,
    name: "Warren Buffet",
    role: "Financial Advisor",
    reviews: 155,
    articles: "92,821",
    image: "/image-2.png",
  },
  {
    id: 2,
    name: "Warren Buffet",
    role: "Financial Advisor",
    reviews: 155,
    articles: "92,821",
    image: "/image-2.png",
  },
  {
    id: 3,
    name: "Warren Buffet",
    role: "Financial Advisor",
    reviews: 155,
    articles: "92,821",
    image: "/image-2.png",
  },
  {
    id: 4,
    name: "Warren Buffet",
    role: "Financial Advisor",
    reviews: 155,
    articles: "92,821",
    image: "/image-2.png",
  },
  {
    id: 5,
    name: "Warren Buffet",
    role: "Financial Advisor",
    reviews: 155,
    articles: "92,821",
    image: "/image-2.png",
  },
];

export default function  TopProfessionals() {
  return (
    <div className="bg-white rounded-lg shadow-sm pr-6.5 pl-6.5 pt-5 mt-7.5">

      {/* HEADER */}
      <h3 className="text-md font-semibold text-gray-800 mb-[17px]">
        Top Professionals
      </h3>

      {/* TABLE HEADER */}
      <div className="grid grid-cols-12 text-[13px] text-gray-500 pb-3 border-b">
        <div className="col-span-5 text-start">Name</div>
        <div className="col-span-4 text-center">Reviews</div>
        <div className="col-span-3 text-end">Articles</div>
      </div>

      {/* LIST ITEMS */}
      <div className="divide-y">
        {professionals.map((pro) => (
          <div
            key={pro.id}
            className="grid grid-cols-12 py-4 items-center"
          >
            {/* NAME + AVATAR */}
            <div className="col-span-6 flex items-center gap-1.5">
              <Avatar className="h-9 w-9">
                <AvatarImage src="/image-2.png" className="cursor-pointer object-cover" />
                <AvatarFallback>WB</AvatarFallback>
              </Avatar>

              <div>
                <div className=" text-gray-900 text-sm">
                  {pro.name}
                </div>
                <div className="text-xs text-gray-500">
                  {pro.role}
                </div>
              </div>
            </div>

            {/* REVIEWS */}
            <div className="col-span-3 flex flex-col">
              <div className="flex gap-0.5 text-center cursor-pointer">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon
                    size={14}
                    key={i}
                    className=" text-blue-500 fill-blue-500"
                  />
                ))}
              </div>

              <span className="text-xs text-blue-600 mt-0.5 lg:text-center md:text-justify">
                {pro.reviews} Reviews
              </span>
            </div>
                {/* ARTICLES */}
            <div className="col-span-3 text-end text-sm text-gray-700">
              {pro.articles}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
