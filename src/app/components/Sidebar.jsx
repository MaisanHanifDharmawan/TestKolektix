"use client";
import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Calendar, Mail, Wallet, FileText, ChevronDown, ChevronRight, User, Shield, CreditCard, Settings } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const [laporanOpen, setLaporanOpen] = useState(false);
  const [checkinOpen, setCheckinOpen] = useState(false);

  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      // logo
      <div className="flex items-center justify-center py-6 border-b">
        <img src="/logo.svg" alt="Kolektix Logo" className="h-8" />
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-gray-400 px-2 mb-2">Dashboard</h3>
          <SidebarItem icon={<LayoutDashboard />} text="Dashboard" href="/dashboard" active={pathname === "/dashboard"} />
          <SidebarItem icon={<Calendar />} text="Event" href="/dashboard" active={pathname === "/event"} />
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-400 px-2 mb-2">Event Manajemen</h3>

          <SidebarItem icon={<FileText />} text="Event Detail" href="/eventdetail" active={pathname === "/eventdetail"} />
          <SidebarItem icon={<Mail />} text="Email Blast" href="/dashboard" active={pathname === "/email-blast"} />
          <SidebarItem icon={<Wallet />} text="Penarikan Dana" href="/dashboard" active={pathname === "/withdraw"} />

          <SidebarDropdown
            icon={<FileText />}
            text="Laporan Event"
            isOpen={laporanOpen}
            onClick={() => setLaporanOpen(!laporanOpen)}
            subItems={[
              { label: "Laporan Harian", href: "/dashboard" },
              { label: "Laporan Tiket", href: "/dashboard" },
              { label: "Laporan Transaksi", href: "/dashboard" },
            ]}
          />

          <SidebarDropdown
            icon={<User />}
            text="Check In"
            isOpen={checkinOpen}
            onClick={() => setCheckinOpen(!checkinOpen)}
            subItems={[
              { label: "QR Scanner", href: "/dashboard" },
              { label: "Manual Check", href: "/dashboard" },
            ]}
          />
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-400 px-2 mb-2">Akun</h3>
          <SidebarItem icon={<User />} text="Informasi Dasar" href="/dashboard" active={pathname === "/informasi-dasar"} />
          <SidebarItem icon={<Shield />} text="Legalitas" href="/dashboard" active={pathname === "/legalitas"} />
          <SidebarItem icon={<CreditCard />} text="Rekening" href="/dashboard" active={pathname === "/rekening"} />
          <SidebarItem icon={<Settings />} text="Pengaturan" href="/dashboard" active={pathname === "/pengaturan"} />
        </div>
      </nav>
      <div className="p-4 text-xs text-gray-400 border-t">Persingkat Menu</div>
    </aside>
  );
}

function SidebarItem({ icon, text, href, active = false }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-3 py-2 w-full rounded-xl text-sm font-medium transition-all ${active ? "bg-indigo-50 text-indigo-600" : "text-gray-600 hover:bg-gray-100"}`}>
      {icon}
      <span>{text}</span>
    </Link>
  );
}

function SidebarDropdown({ icon, text, isOpen, onClick, subItems }) {
  return (
    <div>
      <button onClick={onClick} className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100`}>
        <div className="flex items-center gap-3">
          {icon}
          <span>{text}</span>
        </div>
        {isOpen ? <ChevronDown className="w-4 h-4 text-gray-500" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
      </button>

      {isOpen && (
        <div className="ml-9 mt-1 space-y-1">
          {subItems.map((sub) => (
            <Link key={sub.label} href={sub.href} className="block text-sm text-gray-500 hover:text-indigo-600 hover:bg-gray-50 px-2 py-1 rounded-md">
              {sub.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
