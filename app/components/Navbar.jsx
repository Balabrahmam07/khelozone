"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


/*
User Access
 */
const userNavItems = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/explore" },
  { label: "My Bookings", href: "/bookings" },
  { label: "Near Me", href: "/near-me" },
  { label: "Sports", href: "/sports" },
  { label: "Academies", href: "/academies" },
  { label: "Tournaments", href: "/tournaments" },
];


/*
Admin Access
 */
const adminNavItems = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Analytics", href: "/admin/analytics" },
  { label: "Academies", href: "/admin/academies" },
  { label: "Approvals", href: "/admin/approvals" },
  { label: "Billings", href: "/admin/billings" },
  { label: "Rewards", href: "/admin/rewards" },
  { label: "Users", href: "/admin/users" },
];

/*
Academy Access
 */
const academyNavItems = [
  { label: "Home", href: "/" },
  { label: "Overview", href: "/academy/overview" },
  { label: "Slot Manager", href: "/academy/slots" },
  { label: "Courts", href: "/academy/courts" },
  { label: "Bookings", href: "/academy/bookings" },
  { label: "Earnings", href: "/academy/earnings" },
];


/*
Drop Down Access
 */

const quickLinks = [
  { label: "Profile", href: "/profile" },
  { label: "Support", href: "/support" },
  { label: "Account", href: "/account" },
  { label: "Rewards", href: "/rewards" },
  { label: "Wallet", href: "/wallet" },
];

const profileImage = "";
const brandTagline = "Book Your Game";

/* Check Data */
const roleMeta = {
  admin: {
    label: "Admin",
    name: "JustCode",
    initials: "RS",
  },
  academy: {
    label: "Academy",
    name: "KheloZone Academy",
    initials: "KA",
  },
  user: {
    label: "User",
    name: "KheloZone User",
    initials: "KU",
  },
};

const getNavItems = (currentRole) => {
  if (currentRole === "admin") return adminNavItems;
  if (currentRole === "academy") return academyNavItems;
  return userNavItems;
};

const getRoleFromPathname = (pathname) => {
  if (pathname?.startsWith("/admin")) return "admin";
  if (pathname?.startsWith("/academy")) return "academy";
  if (pathname?.startsWith("/user")) return "user";
  return "user";
};

const getDesktopLinkClasses = (active) =>
  active
    ? "block rounded-xl bg-green-50 px-3.5 py-2 text-[13px] font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-300"
    : "block rounded-xl px-3.5 py-2 text-[13px] font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white";

const Navbar = () => {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const dropdownRef = useRef(null);

  const role = getRoleFromPathname(pathname);
  const links = getNavItems(role);
  const { label: roleLabel, name: userName, initials: userInitials } = roleMeta[role];

  useEffect(() => {
    const onMouseDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileProfileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("kz-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setDarkMode(shouldUseDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.body.classList.toggle("dark", darkMode);
    window.localStorage.setItem("kz-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const handleDesktopProfileToggle = () => {
    setMobileMenuOpen(false);
    setMobileProfileOpen(false);
    setDropdownOpen((value) => !value);
  };

  const handleMobileMenuToggle = () => {
    setDropdownOpen(false);
    setMobileProfileOpen(false);
    setMobileMenuOpen((value) => !value);
  };

  const handleMobileProfileToggle = () => {
    setDropdownOpen(false);
    setMobileProfileOpen((value) => !value);
  };

  const Avatar = ({ className = "h-10 w-10 text-sm" }) => (
    <div
      className={`relative overflow-hidden rounded-full bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-700 text-white shadow-sm ${className}`}
    >
      {profileImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={profileImage} alt={userName} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-bold">
          {userInitials}
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur dark:border-[#2a2d3a] dark:bg-[#11151d]/95">
    {/* Icon and Name  */}
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-3 px-4 sm:px-5">
          <Link href="/" className="flex shrink-0 items-center gap-3 no-underline">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-xs font-bold text-white shadow-sm">
              KZ
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-[15px] font-bold tracking-tight text-gray-900 dark:text-gray-100">
                KheloZone
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-green-600 dark:text-green-400">
                {brandTagline}
              </span>
            </div>
          </Link>


          {
            /* Pages */
          }

          <nav className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
            <ul className="flex items-center gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden">
              {links.map((item) => (
                <li key={item.href} className="shrink-0">
                  <Link href={item.href} className={getDesktopLinkClasses(isActive(item.href))}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2" ref={dropdownRef}>
            <div className="hidden items-center gap-3 px-1 py-1 lg:flex">
              <div className="hidden min-w-0 lg:flex lg:flex-col lg:items-end">
                <span className="max-w-[180px] truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {userName}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
                  {roleLabel}
                </span>
              </div>

              <button
                type="button"
                className="flex items-center rounded-full border border-gray-200 p-1 transition-colors hover:bg-gray-50 dark:border-[#2a2d3a] dark:hover:bg-white/5"
                onClick={handleDesktopProfileToggle}
                aria-label="Open profile menu"
                aria-expanded={dropdownOpen}
              >
                <Avatar />
              </button>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition-colors hover:bg-gray-100 dark:border-[#313544] dark:text-gray-200 dark:hover:bg-white/5 lg:hidden"
              onClick={handleMobileMenuToggle}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 rounded-full bg-current" />
                <span className="block h-0.5 w-5 rounded-full bg-current" />
                <span className="block h-0.5 w-5 rounded-full bg-current" />
              </span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-4 top-[calc(100%+12px)] z-[70] w-[290px] overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-2xl dark:border-[#2a2d3a] dark:bg-[#171c26]">
                <div className="border-b border-gray-100 px-5 py-4 dark:border-[#2a2d3a]">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 text-base" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {userName}
                      </p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
                        {roleLabel}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-3 py-3">
                  <span className="block px-2 pb-2 text-[11px] font-semibold text-gray-400">
                    Application
                  </span>
                  {
                    /* Drop Down */
                  }

                  {quickLinks.map((item) => (
                    <Link
                      href={item.href}
                      key={item.label}
                      className="flex items-center rounded-2xl px-3 py-3 text-[14px] text-gray-700 no-underline transition-colors hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-white/5"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span>{item.label}</span>
                    </Link>
                  ))}

                  <div className="mt-1 flex items-center gap-3 rounded-2xl bg-gray-50 px-3 py-3 text-[14px] text-gray-700 dark:bg-[#202634] dark:text-gray-200">
                    <span className="flex-1">Theme</span>
                    <button
                      type="button"
                      onClick={() => setDarkMode((value) => !value)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        darkMode ? "bg-green-600" : "bg-gray-300"
                      }`}
                      aria-label="Toggle theme"
                      aria-pressed={darkMode}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                          darkMode ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="border-t border-gray-100 px-3 py-3 dark:border-[#2a2d3a]">
                  <span className="block px-2 pb-2 text-[11px] font-semibold text-gray-400">
                    Account
                  </span>
                  <button
                    type="button"
                    className="flex w-full items-center rounded-2xl px-3 py-3 text-left text-[14px] font-semibold text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 z-10 bg-black/45"
            aria-label="Close menu overlay"
            onClick={() => {
              setMobileProfileOpen(false);
              setMobileMenuOpen(false);
            }}
          />

          <aside className="absolute right-0 top-0 z-20 flex h-full w-[min(88vw,360px)] flex-col border-l border-gray-200 bg-white shadow-2xl dark:border-[#2a2d3a] dark:bg-[#171c26]">
            <div className="border-b border-gray-100 px-5 py-5 dark:border-[#2a2d3a]">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Navigation
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
                    {roleLabel}
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-xl p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
                  onClick={() => {
                    setMobileProfileOpen(false);
                    setMobileMenuOpen(false);
                  }}
                  aria-label="Close menu"
                >
                  <span className="text-xl leading-none">&times;</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="space-y-1">
                {links.map((item) => (
                  <Link
                    href={item.href}
                    key={item.href}
                    className={
                      isActive(item.href)
                        ? "flex w-full items-center rounded-2xl bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700 dark:bg-violet-900/20 dark:text-violet-300"
                        : "flex w-full items-center rounded-2xl px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-6 border-t border-gray-100 pt-4 dark:border-[#2a2d3a]">
                <div className="flex justify-center">
                  <button
                    type="button"
                    className="rounded-full p-1 transition-colors hover:bg-gray-100 dark:hover:bg-white/5"
                    onClick={handleMobileProfileToggle}
                    aria-label="Open mobile profile menu"
                    aria-expanded={mobileProfileOpen}
                  >
                    <Avatar className="h-12 w-12 text-sm" />
                  </button>
                </div>

                {mobileProfileOpen && (
                  <div className="mt-4 rounded-[24px] border border-gray-100 bg-gray-50/80 p-3 dark:border-[#2a2d3a] dark:bg-white/5">
                    <div className="flex flex-col">
                      {quickLinks.map((item) => (
                        <Link
                          href={item.href}
                          key={item.label}
                          className="rounded-2xl px-3 py-2.5 text-[14px] text-gray-700 no-underline transition-colors hover:bg-white dark:text-gray-200 dark:hover:bg-[#202634]"
                          onClick={() => {
                            setMobileProfileOpen(false);
                            setMobileMenuOpen(false);
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>

                    <div className="mt-2 flex items-center gap-3 rounded-2xl bg-white px-3 py-3 text-[14px] text-gray-700 dark:bg-[#202634] dark:text-gray-200">
                      <span className="flex-1">Theme</span>
                      <button
                        type="button"
                        onClick={() => setDarkMode((value) => !value)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          darkMode ? "bg-green-600" : "bg-gray-300"
                        }`}
                        aria-label="Toggle theme"
                        aria-pressed={darkMode}
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                            darkMode ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="mt-2 w-full rounded-2xl px-3 py-3 text-left text-[14px] font-semibold text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20"
                      onClick={() => {
                        setMobileProfileOpen(false);
                        setMobileMenuOpen(false);
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
