"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../component/ui/dialog";
import { Button } from "../component/ui/button";
import { Input } from "../component/ui/input";

export default function AddTalentModal({ open, onOpenChange, onTalentAdded, editTalent }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [talents, setTalents] = useState([]);

  const token = "Bearer 980|SCvRS2kLqimYAzYIeB6QHREPKey4xoJ3jqtQUAlO4c060136";

  useEffect(() => {
    const fetchTalents = async () => {
      try {
        const res = await fetch("https://api.kolektix.cloud/api/creator");
        const data = await res.json();
        setTalents(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        console.error("Gagal mengambil data talent:", error);
      }
    };
    fetchTalents();
  }, []);

  useEffect(() => {
    if (open) {
      const nextNumber = talents.length + 1;
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      setEmail(`testpercobaan${nextNumber}-${randomSuffix}@gmail.com`);
      setPhone("08" + Math.floor(1000000000 + Math.random() * 9000000000));
    }
  }, [open, talents]);

  useEffect(() => {
    if (editTalent) {
      setName(editTalent.name || "");
    } else {
      setName("");
      setImage(null);
    }
  }, [editTalent]);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return alert("Nama talent harus diisi!");
    if (!image && !editTalent) return alert("Pilih foto talent terlebih dahulu!");

    setLoading(true);
    try {
      const base64Image = image ? await toBase64(image) : editTalent?.image;

      const body = {
        image: base64Image,
        name_event_organizer: "darihanip",
        name,
        email,
        phone_number: phone,
      };

      const url = editTalent ? `https://api.kolektix.cloud/api/creator/${editTalent.id}` : "https://api.kolektix.cloud/api/creator";
      const method = editTalent ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Gagal menyimpan talent");

      console.log("Talent berhasil disimpan:", data);
      onTalentAdded(data.data || body);
      onOpenChange(false);
    } catch (err) {
      console.error("Error upload:", err);
      alert("Upload gagal. Coba cek token atau format data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editTalent ? "Edit Talent" : "Tambah Talent Baru"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nama Talent</label>
            <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Masukkan nama talent" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Foto Talent</label>
            <Input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          </div>

          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Menyimpan..." : editTalent ? "Perbarui Talent" : "Tambah Talent"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
