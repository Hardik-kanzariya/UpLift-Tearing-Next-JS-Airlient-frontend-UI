"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Flag,
  MessageCircle,
  PlusCircle,
  ChartPie,
  SlidersVertical,
  Settings,
  LogOut,
  LogIn,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  // ------------------------
  // OUTSIDE CLICK CLOSE
  // ------------------------
  useEffect(() => {
    if (!isMobile) return;

    function handleClickOutside(e: MouseEvent) {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile]);

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Applications", href: "/applications", icon: <UserPlus className="w-5 h-5" />, badge: "3" },
    { label: "Users", href: "/users", icon: <Users className="w-5 h-5" /> },
    { label: "Reports", href: "/reports", icon: <Flag className="w-5 h-5" /> },
    { label: "Enquiries", href: "/enquiries", icon: <MessageCircle className="w-5 h-5" /> },

    { label: "Create new", href: "#", icon: <PlusCircle className="w-5 h-5" /> },
    { label: "Campaigns", href: "/campaigns", icon: <ChartPie className="w-5 h-5" /> },

    { label: "Manage Admins", href: "/admins", icon: <SlidersVertical className="w-5 h-5" /> },
    { label: "Account Settings", href: "/account", icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div
      ref={sidebarRef}
      className={`
        h-screen bg-white border-r flex flex-col fixed md:static z-50 transition-all
        ${isMobile ? (isOpen ? "w-64 p-6" : "w-14") : "w-64 p-6"} 
      `}
    >
      {/* Logo click → toggle only on mobile */}
      <div
        className="mb-8 mt-6 flex justify-center md:justify-start cursor-pointer"
        onClick={() => isMobile && setIsOpen(!isOpen)}
      >
        {/* DESKTOP LOGO */}
        <img src="/logo.png" className="h-8 hidden md:block" />

        {/* MOBILE CLOSED → small logo */}
        {isMobile && !isOpen && (
          <img src="/m-logo.png" className="h-8 md:hidden" />
        )}

        {/* MOBILE OPEN → full logo */}
        {isMobile && isOpen && (
          <img src="/logo.png" className="h-8 md:hidden" />
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto hide-scrollbar space-y-1">
        {(isOpen || !isMobile) && (
          <p className="text-[11px] font-bold text-dark-sapphire uppercase mb-2 px-4">
            Platform Management
          </p>
        )}

        {navItems.slice(0, 5).map((item) => (
          <NavItem
            key={item.label}
            item={item}
            pathname={pathname}
            isOpen={isOpen || !isMobile}
            setIsOpen={setIsOpen}
            isMobile={isMobile}
          />
        ))}

        {(isOpen || !isMobile) && (
          <p className="text-[11px] font-bold text-black-olive uppercase mt-6 mb-2 px-4">
            Ads & Campaigns
          </p>
        )}

        {navItems.slice(5, 7).map((item) => (
          <NavItem
            key={item.label}
            item={item}
            pathname={pathname}
            isOpen={isOpen || !isMobile}
            setIsOpen={setIsOpen}
            isMobile={isMobile}
          />
        ))}

        {(isOpen || !isMobile) && (
          <p className="text-[11px] font-bold text-black-olive uppercase mt-6 mb-2 px-4">
            Admin
          </p>
        )}

        {navItems.slice(7).map((item) => (
          <NavItem
            key={item.label}
            item={item}
            pathname={pathname}
            isOpen={isOpen || !isMobile}
            setIsOpen={setIsOpen}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center px-4 py-4 border-t">
        <LogOut className="w-5 h-5 text-gray-500" />

        {(isOpen || !isMobile) && (
          <span className="text-sm text-gray-500">Sign Out</span>
        )}

        <Avatar className="ml-auto">
          <AvatarImage src="/image-1.png" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

function NavItem({ item, pathname, isOpen, setIsOpen, isMobile }: any) {
  const active = pathname === item.href;

  return (
    <Link
      href={item.href}
      onClick={() => {
        if (isMobile && !isOpen) setIsOpen(true);
      }}
    >
      <div
        className={`
          flex items-center gap-3 px-4 py-3 rounded-md cursor-pointer transition

          ${
            // DESKTOP + MOBILE OPEN → full row highlight
            active && (!isMobile || isOpen)
              ? "bg-slate-100 text-dark-sapphire"
              : "text-gray-500"
          }

          ${
            // MOBILE CLOSED → center icons inside full row
            isMobile && !isOpen
              ? "justify-center px-0"
              : ""
          }
        `}
      >
        {/* ICON WRAPPER */}
        <div
          className={`
            ${
              // MOBILE CLOSED → active icon highlight
              isMobile && !isOpen
                ? active
                  ? "bg-slate-200 p-2 rounded-md"
                  : ""
                : ""
            }
          `}
        >
          {item.icon}
        </div>

        {/* LABEL only visible on OPEN sidebar */}
        {isOpen && <span className="text-sm">{item.label}</span>}

        {isOpen && item.badge && (
          <Badge className="bg-blue-500 rounded-full h-6 w-6 flex justify-center items-center">
            {item.badge}
          </Badge>
        )}
      </div>
    </Link>
  );
}


