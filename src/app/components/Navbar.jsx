import { Bell, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
      <h1 className="font-semibold text-lg">Dashboard</h1>
      <div className="flex items-center gap-4">
        <Bell className="text-gray-500 w-5 h-5" />
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium">Event Creator</span>
        </div>
      </div>
    </header>
  );
}
