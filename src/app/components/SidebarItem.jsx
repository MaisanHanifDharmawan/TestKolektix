"use client";
import Link from "next/link";
import clsx from "clsx";

export default function SidebarItem({ icon, text, href = "#", active = false }) {
  return (
    <Link href={href} className={clsx("flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all", active ? "bg-indigo-50 text-indigo-600" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900")}>
      <span className="w-5 h-5">{icon}</span>
      {text}
    </Link>
  );
}
