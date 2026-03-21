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
    <div className="h-screen flex">
      {/*
      LEFT 
       */}
       <div className="w-[14%] md:w-[14%] lg:w-[16%] xl:w-[14%] p-4">
        <Link href="/" className="flex items-center justify-center lg:justify-start gap-2 no-underline">
          <Image src="./user-white.png" alt="logo" width={32} height={32}/>
          <span className="hidden lg:block">
            KheloZone
          </span>
        </Link>
       <Menu role={role}/>
       </div>
       {
        /*
        Right
         */
       }
       <div className="w-[78%] md:w-[82%] lg:w-[84%] xl:w-[86%] bg-[#f7f8fa] overflow-scroll">
        <Navbar/>
          {children}
        
       </div>

    </div>
  );
}
