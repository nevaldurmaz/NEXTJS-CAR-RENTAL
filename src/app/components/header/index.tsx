"use client";

import Link from "next/link";
import { CiSearch } from "react-icons/ci";
import { FaBell, FaHeart } from "react-icons/fa";
import { AiFillDollarCircle as Dollar } from "react-icons/ai";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Header = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // ✅ SAYFA YENİLEMEYİ ENGELLE

    if (searchTerm.trim()) {
      router.push(`/?search=${encodeURIComponent(searchTerm)}`);
    } else {
      router.push("/"); // ✅ ARAMA YOKSA ANA SAYFA
    }
  };
  // ✅ DRIVE LOGO'SUNA TIKLAYINCA INPUT'U TEMİZLE
  const handleDriveClick = () => {
    setSearchTerm(""); // Input'u temizle
    router.push("/"); // Ana sayfaya git
  };

  return (
    <header className="bg-white flex justify-between items-center py-5 px-7 lg:py-8 lg:px-10">
      <Link
        href="/"
        onClick={handleDriveClick} // ✅ Input'u temizle
        className="text-basic-blue font-bold text-2xl lg:text-4xl"
      >
        DRIVE
      </Link>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2 py-2 px-4 rounded-full border border-zinc-300 md:w-1/2"
      >
        <button type="submit" className="text-zinc-700 text-xl">
          <CiSearch />
        </button>
        <input
          type="text"
          placeholder="Bir marka aratın"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="outline-none text-zinc-800 w-full"
        />
      </form>

      <div className="flex items-center gap-3">
        <div className="icon max-sm:hidden">
          <FaHeart />
        </div>
        <div className="icon max-sm:hidden">
          <FaBell />
        </div>
        <Link href="/orders" className="icon text-lg">
          <Dollar />
        </Link>
      </div>
    </header>
  );
};

export default Header;
