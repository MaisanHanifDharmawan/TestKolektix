import { Moon, Sun, Settings, UserCircle } from "lucide-react";

export default function Header({ title }) {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 border-b">
      <h1 className="text-lg font-semibold">{title}</h1>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
          <Sun className="w-4 h-4 text-gray-500" />
          <Moon className="w-4 h-4 text-gray-500" />
        </div>

        <Settings className="w-5 h-5 text-gray-600 cursor-pointer" />
        <div className="text-sm font-medium">ID ▾</div>

        <div className="flex items-center gap-2">
          <UserCircle className="w-6 h-6 text-gray-600" />
          <span className="text-sm">Event Creator</span>
        </div>
      </div>
    </header>
  );
}
