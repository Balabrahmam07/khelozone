import Link from "next/link";
import Image from "next/image";
import Menu from "@/app/components/Menu";
import Navbar from '@/app/components/Navbar';

export default function khelozoneLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const role = "admin";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#0f1117]">
      <Navbar/>
      <main className="flex-1 w-full max-w-screen-2xl mx-auto px-5 py-6">
        {children}
      </main>
    </div>
  );
}
