"use client";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function SidebarDropdown({ icon, text, isOpen, onClick, subItems = [] }) {
  return (
    <div>
      <button onClick={onClick} className="flex items-center justify-between w-full px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-all">
        <div className="flex items-center gap-3">
          <span className="w-5 h-5">{icon}</span>
          {text}
        </div>
        {isOpen ? <ChevronDown className="w-4 h-4 text-gray-500" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
      </button>

      {isOpen && (
        <div className="ml-8 mt-2 space-y-1">
          {subItems.map((item, idx) => (
            <Link key={idx} href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} className="block px-3 py-1.5 text-sm text-gray-500 hover:text-indigo-600 hover:bg-gray-50 rounded-md">
              {item}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
