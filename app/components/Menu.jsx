const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: "./home.png",
        label: "Home",
        href: "/",
        visible: ["admin", "academy", "user"],
      },
      {
        icon: "./dashboard-white.png",
        label: "Dashboard",
        href: "./list/dashboard",
        visible: ["admin"],
      },
      {
        icon: "./analytics-white.png",
        label: "Analytics",
        href: "./list/analytics",
        visible: ["admin"],
      },
      {
        icon: "./academy-white.png",
        label: "Academies",
        href: "./list/academy",
        visible: ["admin"],
      },
      {
        icon: "./approval-white.png",
        label: "Approvals",
        href: "./list/approvals",
        visible: ["admin"],
      },
      {
        icon: "./billing-white.png",
        label: "Billings",
        href: "./list/billings",
        visible: ["admin"],
      },
      {
        icon: "./sports-white.png",
        label: "Rewards",
        href: "./list/rewards",
        visible: ["admin"],
      },
      {
        icon: "./overview-white.png",
        label: "Overview",
        href: "./list/overview",
        visible: ["academy"],
      },
      {
        icon: "./slot-manager-white.png",
        label: "Slot Manager",
        href: "./list/slotManager",
        visible: ["academy"],
      },
      {
        icon: "./courts-white.png",
        label: "Courts",
        href: "./list/courts",
        visible: ["academy"],
      },
      {
        icon: "./bookings-white.png",
        label: "Bookings",
        href: "./list/bookings",
        visible: ["academy"],
      },
      {
        icon: "./earnings.png",
        label: "Earnings",
        href: "./list/earnings",
        visible: ["academy"],
      },
      
      {
        icon: "./near-me-white.png",
        label: "Near Me",
        href: "./list/nearMe",
        visible: ["user"],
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
        visible: ["admin",'academy','user'],
      },
      {
        icon: "./settings-white.png",
        label: "Settings",
        href: "./list/settings",
        visible: ["admin", "academy","user"],
      },
      {
        icon: "./logout.png",
        label: "Logout",
        href: "./logout",
        visible: ["admin", "academy","user"],
      },
    ],
  },
];


import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Menu = ({ role }) => {
  return (
    <div className='mt-4 text-sm'>
      {
        menuItems.map((section) => {
          const visibleItems = section.items.filter((item) =>
                item.visible.includes(role?.toLowerCase())
          );

          if (visibleItems.length === 0) return null;

          return (
            <div className="flex flex-col gap-2 " key={section.title}>
              <span className='hidden lg:block text-gray-400 font-light my-4'>{section.title}</span>
              {
                visibleItems.map((item) => (
                  <Link href={item.href} key={item.label} className='flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-2 no-underline'>
                    <Image src={item.icon} alt="" width={20} height={20} />
                    <span className='hidden lg:block'>{item.label}</span>
                  </Link>
                ))
              }
            </div>
          );
        })
      }
      
    </div>
  )
}

export default Menu
