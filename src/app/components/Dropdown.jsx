"use client";

import { MoreHorizontal, Pencil, X, Trash2, CheckCircle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function TalentMenu({ talent, onEdit, onToggleActive, onDelete }) {
  const isActive = talent.active ?? false;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="bg-white/80 backdrop-blur-sm p-1.5 rounded-md shadow-sm hover:bg-gray-50 transition">
          <MoreHorizontal className="w-4 h-4 text-gray-700" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44 rounded-lg border border-gray-200 bg-white shadow-md z-50">
        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer" onClick={() => onEdit(talent)}>
          <Pencil className="w-4 h-4 text-gray-700" />
          <span>Edit Talent</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer" onClick={() => onToggleActive(talent.id)}>
          {isActive ? (
            <>
              <X className="w-4 h-4 text-red-600" />
              <span className="text-red-600">Nonaktifkan</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-green-600">Aktifkan</span>
            </>
          )}
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer text-red-600 focus:text-red-700" onClick={() => onDelete(talent.id)}>
          <Trash2 className="w-4 h-4" />
          <span>Hapus</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
