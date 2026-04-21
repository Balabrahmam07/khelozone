"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: "./home.png",
        label: "Home",
        href: "/",
        roles: ["admin", "academy", "user"],
      },
      {
        icon: "./dashboard-white.png",
        label: "Dashboard",
        href: "./list/dashboard",
        roles: ["admin"],
      },
      {
        icon: "./analytics-white.png",
        label: "Analytics",
        href: "./list/analytics",
        roles: ["admin"],
      },
      {
        icon: "./academy-white.png",
        label: "Academies",
        href: "./list/academy",
        roles: ["admin"],
      },
      {
        icon: "./approval-white.png",
        label: "Approvals",
        href: "./list/approvals",
        roles: ["admin"],
      },
      {
        icon: "./billing-white.png",
        label: "Billings",
        href: "./list/billings",
        roles: ["admin"],
      },
      {
        icon: "./sports-white.png",
        label: "Rewards",
        href: "./list/rewards",
        roles: ["admin"],
      },
      {
        icon: "./overview-white.png",
        label: "Overview",
        href: "./list/overview",
        roles: ["academy"],
      },
      {
        icon: "./slot-manager-white.png",
        label: "Slot Manager",
        href: "./list/slotManager",
        roles: ["academy"],
      },
      {
        icon: "./courts-white.png",
        label: "Courts",
        href: "./list/courts",
        roles: ["academy"],
      },
      {
        icon: "./bookings-white.png",
        label: "Bookings",
        href: "./list/bookings",
        roles: ["academy"],
      },
      {
        icon: "./earnings.png",
        label: "Earnings",
        href: "./list/earnings",
        roles: ["academy"],
      },
      {
        icon: "./near-me-white.png",
        label: "Near Me",
        href: "./list/nearMe",
        roles: ["user"],
      },
    ],
  },
  {
    title: "OTHER",
    items: [
      {
        icon: "./profile.png",
        label: "Profile",
        href: "./profile",
        roles: ["admin", "academy", "user"],
      },
      {
        icon: "./settings-white.png",
        label: "Settings",
        href: "./list/settings",
        roles: ["admin", "academy", "user"],
      },
      {
        icon: "./logout.png",
        label: "Logout",
        href: "./logout",
        roles: ["admin", "academy", "user"],
      },
    ],
  },
];

const Menu = ({ role }) => {
  return (
    <div className="mt-4 text-sm">
      {menuItems.map((section) => {
        const visibleItems = section.items.filter((item) =>
          item.roles.includes(role)
        );

        if (visibleItems.length === 0) return null;

        return (
          <div className="flex flex-col gap-2" key={section.title}>
            <span className="hidden lg:block text-gray-400 font-light my-4">
              {section.title}
            </span>

            {visibleItems.map((item) => (
              <Link
                href={item.href}
                key={item.label}
                className="flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-2 no-underline hover:text-black"
              >
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={20}
                  height={20}
                />
                <span className="hidden lg:block">{item.label}</span>
              </Link>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default Menu;
