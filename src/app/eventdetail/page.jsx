// "use client";

// import Sidebar from "../components/Sidebar";
// import Header from "../components/Header";
// import { Plus } from "lucide-react";
// import clsx from "clsx";
// import { useEffect, useState } from "react";
// import AddTalentModal from "../components/AddTalentModal.jsx";
// import Dropdown from "../components/Dropdown.jsx";

// export default function EventDetail() {
//   const [open, setOpen] = useState(false);
//   const [talents, setTalents] = useState([]);
//   const [editTalent, setEditTalent] = useState(null);
//   const token = "Bearer 980|SCvRS2kLqimYAzYIeB6QHREPKey4xoJ3jqtQUAlO4c060136"; // ganti sesuai token valid

//   // Fetch data awal
//   const fetchTalents = async () => {
//     try {
//       const res = await fetch("https://api.kolektix.cloud/api/creator");
//       const data = await res.json();
//       setTalents(Array.isArray(data) ? data : data.data || []);
//     } catch (err) {
//       console.error("Gagal ambil talent:", err);
//     }
//   };

//   useEffect(() => {
//     fetchTalents();
//   }, []);

//   // Hapus talent
//   const handleDelete = async (id) => {
//     if (!confirm("Yakin mau hapus talent ini?")) return;

//     try {
//       await fetch(`https://api.kolektix.cloud/api/creator/${id}`, {
//         method: "DELETE",
//         headers: { Authorization: token },
//       });
//       setTalents((prev) => prev.filter((t) => t.id !== id));
//     } catch (err) {
//       console.error("Gagal hapus:", err);
//     }
//   };

//   // handler toggle (UI only)
//   const handleToggleActive = (id) => {
//     setTalents((prev) => prev.map((t) => (t.id === id ? { ...t, active: !t.active } : t)));

//     // Optional: console log biar keliatan
//     const toggled = talents.find((t) => t.id === id);
//     if (toggled) {
//       console.log(`Talent ${toggled.name} sekarang ${toggled.active ? "Nonaktif" : "Active"} di UI`);
//     }
//   };

//   // Edit talent (buka modal dengan data)
//   const handleEdit = (talent) => {
//     setEditTalent(talent);
//     setOpen(true);
//   };

//   // Simpan hasil tambah / edit
//   const handleTalentAdded = (newTalent) => {
//     setTalents((prev) => {
//       const exists = prev.find((t) => t.id === newTalent.id);
//       if (exists) {
//         return prev.map((t) => (t.id === newTalent.id ? newTalent : t));
//       } else {
//         return [...prev, newTalent];
//       }
//     });
//   };

//   const getImageUrl = (image) => {
//     if (!image) return null;
//     return image.startsWith("http") ? image : `https://api.kolektix.cloud/storage/uploads/creator/${image}`;
//   };

//   return (
//     <div className="flex min-h-screen bg-[#F9FAFB] text-gray-800">
//       <Sidebar />

//       <div className="flex-1 flex flex-col">
//         <Header title="Event Detail" />

//         <main className="flex-1 p-6 space-y-6">
//           <div className="mb-2">
//             <h2 className="text-lg font-semibold text-gray-800 mb-0.5">Informasi</h2>
//             <p className="text-sm text-gray-500">Tambahkan informasi mengenai event</p>
//           </div>

//           <section className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
//             <div className="flex items-center justify-between mb-3">
//               <h3 className="text-base font-medium text-gray-700">Talent</h3>
//               <button
//                 className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
//                 onClick={() => {
//                   setEditTalent(null);
//                   setOpen(true);
//                 }}
//               >
//                 <Plus className="w-4 h-4" />
//                 Tambah Talent
//               </button>
//             </div>

//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-4">
//               {talents.map((talent) => {
//                 const isActive = talent.active;

//                 return (
//                   <div key={talent.id} className="relative bg-white rounded-xl border border-gray-200 shadow-sm p-3 hover:shadow-md transition-all">
//                     {/* Gambar */}
//                     <div className="relative w-full h-40 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
//                       {talent.image ? <img src={getImageUrl(talent.image)} alt={talent.name} className="object-cover w-full h-full rounded-lg" /> : <span className="text-gray-400 text-sm">{talent.name?.charAt(0) || "?"}</span>}

//                       {/* STATUS BADGE */}
//                       <div className={clsx("absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-md border backdrop-blur-sm", isActive ? "bg-green-100 text-green-700 border-green-200" : "bg-red-100 text-red-700 border-red-200")}>
//                         {isActive ? "Active" : "Not Active"}
//                       </div>

//                       {/* TITIK TIGA MENU */}
//                       <div className="absolute top-2 right-2 z-10">
//                         <Dropdown talent={talent} onEdit={handleEdit} onToggleActive={handleToggleActive} onDelete={handleDelete} />
//                       </div>
//                     </div>

//                     {/* Nama talent */}
//                     <p className="mt-3 text-sm font-semibold text-gray-800 text-center truncate">{talent.name || "Tanpa Nama"}</p>
//                   </div>
//                 );
//               })}
//             </div>
//           </section>

//           {/* Modal Tambah / Edit */}
//           <AddTalentModal open={open} onOpenChange={setOpen} editTalent={editTalent} onTalentAdded={handleTalentAdded} />
//         </main>
//       </div>
//     </div>
//   );
// }

"use client";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { useEffect, useState } from "react";
import AddTalentModal from "../components/AddTalentModal.jsx";
import Dropdown from "../components/Dropdown.jsx";
import AlertModal from "../components/AlertModal.jsx"; // 🆕 Tambahan
import NotificationDelete from "../components/NotificationDelete";
import NotificationAdd from "../components/NotificationAdd";
import NotificationToggle from "../components/NotificationToggle";

export default function EventDetail() {
  const [open, setOpen] = useState(false);
  const [talents, setTalents] = useState([]);
  const [editTalent, setEditTalent] = useState(null);
  const [showAlert, setShowAlert] = useState(false); // 🆕 state alert
  const [deleteId, setDeleteId] = useState(null); // 🆕 simpan id talent yang akan dihapus
  const [showDeleteNotif, setShowDeleteNotif] = useState(false);
  const [showAddNotif, setShowAddNotif] = useState(false);
  const [showToggleNotif, setShowToggleNotif] = useState(false);
  const [notifTalentName, setNotifTalentName] = useState("");

  const token = "Bearer 980|SCvRS2kLqimYAzYIeB6QHREPKey4xoJ3jqtQUAlO4c060136"; // sesuaikan

  // Fetch data awal
  const fetchTalents = async () => {
    try {
      const res = await fetch("https://api.kolektix.cloud/api/creator");
      const data = await res.json();
      setTalents(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error("Gagal ambil talent:", err);
    }
  };

  useEffect(() => {
    fetchTalents();
  }, []);

  // Konfirmasi hapus (dipanggil dari modal)
  // Handler untuk buka modal konfirmasi hapus
  const handleDelete = (id) => {
    setDeleteId(id); // tetap simpan id sementara biar tahu talent mana yang mau dihapus
    setShowAlert(true);
  };

  // Konfirmasi hapus (logika ambil dari versi lama)
  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      const deletedTalent = talents.find((t) => t.id === deleteId);

      await fetch(`https://api.kolektix.cloud/api/creator/${deleteId}`, {
        method: "DELETE",
        headers: { Authorization: token },
      });

      // Hapus dari state
      setTalents((prev) => prev.filter((t) => t.id !== deleteId));

      // Notifikasi sukses
      setNotifTalentName(deletedTalent?.name || "");
      setShowDeleteNotif(true);
      setTimeout(() => setShowDeleteNotif(false), 3000);
    } catch (err) {
      console.error("Gagal hapus:", err);
    } finally {
      setShowAlert(false);
      setDeleteId(null);
    }
  };

  // Toggle aktif/nonaktif (UI only)
  const handleToggleActive = (id) => {
    setTalents((prev) => prev.map((t) => (t.id === id ? { ...t, active: !t.active } : t)));
    const toggled = talents.find((t) => t.id === id);
    if (toggled) {
      setNotifTalentName(toggled.name || "");
      setShowToggleNotif(true);
      setTimeout(() => setShowToggleNotif(false), 3000);
    }
  };

  const handleEdit = (talent) => {
    setEditTalent(talent);
    setOpen(true);
  };

  const handleTalentAdded = (newTalent) => {
    setTalents((prev) => {
      const exists = prev.find((t) => t.id === newTalent.id);
      if (exists) {
        return prev.map((t) => (t.id === newTalent.id ? newTalent : t));
      } else {
        setNotifTalentName(newTalent.name || "");
        setShowAddNotif(true);
        setTimeout(() => setShowAddNotif(false), 3000);
        return [...prev, newTalent];
      }
    });
  };

  const getImageUrl = (image) => {
    if (!image) return null;
    return image.startsWith("http") ? image : `https://api.kolektix.cloud/storage/uploads/creator/${image}`;
  };

  return (
    <div className="flex min-h-screen bg-[#F9FAFB] text-gray-800">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header title="Event Detail" />

        <main className="flex-1 p-6 space-y-6">
          <div className="mb-2">
            <h2 className="text-lg font-semibold text-gray-800 mb-0.5">Informasi</h2>
            <p className="text-sm text-gray-500">Tambahkan informasi mengenai event</p>
          </div>

          <section className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-medium text-gray-700">Talent</h3>
              <button
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                onClick={() => {
                  setEditTalent(null);
                  setOpen(true);
                }}
              >
                <Plus className="w-4 h-4" />
                Tambah Talent
              </button>
            </div>

            {/* Grid daftar talent */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-4">
              {talents.map((talent) => {
                const isActive = talent.active;
                return (
                  <div key={talent.id} className="relative bg-white rounded-xl border border-gray-200 shadow-sm p-3 hover:shadow-md transition-all">
                    {/* Gambar */}
                    <div className="relative w-full h-40 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                      {talent.image ? <img src={getImageUrl(talent.image)} alt={talent.name} className="object-cover w-full h-full rounded-lg" /> : <span className="text-gray-400 text-sm">{talent.name?.charAt(0) || "?"}</span>}

                      {/* STATUS */}
                      <div className={clsx("absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-md border backdrop-blur-sm", isActive ? "bg-green-100 text-green-700 border-green-200" : "bg-red-100 text-red-700 border-red-200")}>
                        {isActive ? "Active" : "Not Active"}
                      </div>

                      {/* TITIK TIGA MENU */}
                      <div className="absolute top-2 right-2 z-10">
                        <Dropdown talent={talent} onEdit={handleEdit} onToggleActive={handleToggleActive} onDelete={handleDelete} />
                      </div>
                    </div>

                    {/* Nama talent */}
                    <p className="mt-3 text-sm font-semibold text-gray-800 text-center truncate">{talent.name || "Tanpa Nama"}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Modal Tambah/Edit */}
          <AddTalentModal open={open} onOpenChange={setOpen} editTalent={editTalent} onTalentAdded={handleTalentAdded} />

          {/* Modal Alert Hapus */}
          <AlertModal open={showAlert} onClose={() => setShowAlert(false)} onConfirm={confirmDelete} title="Hapus Talent" message="Apakah Anda yakin ingin menghapus talent ini? Tindakan ini tidak dapat dibatalkan." />
          <NotificationDelete open={showDeleteNotif} onClose={() => setShowDeleteNotif(false)} talentName={notifTalentName} />
          <NotificationAdd open={showAddNotif} onClose={() => setShowAddNotif(false)} talentName={notifTalentName} />
          <NotificationToggle open={showToggleNotif} onClose={() => setShowToggleNotif(false)} talentName={notifTalentName} />
        </main>
      </div>
    </div>
  );
}
