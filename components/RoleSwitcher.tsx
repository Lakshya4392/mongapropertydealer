"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function RoleSwitcher() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <div className="inline-flex bg-gray-100 p-1 rounded-full border border-gray-200 shadow-sm">
      <Link 
        href="/dashboard" 
        className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
          !isAdmin ? "bg-black text-white shadow-md" : "text-gray-500 hover:text-black"
        }`}
      >
        Client
      </Link>
      <Link 
        href="/admin" 
        className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
          isAdmin ? "bg-black text-white shadow-md" : "text-gray-500 hover:text-black"
        }`}
      >
        Admin
      </Link>
    </div>
  );
}
