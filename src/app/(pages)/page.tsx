"use client";

import { useState, useEffect } from "react";
import Hero from "../components/hero/index";
import { Car } from "../types";
import { getCars } from "../utils/service";
import Card from "../components/card";
import { useSearchParams } from "next/navigation";

const Page = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const urlSearch = searchParams.get("search");
    console.log("🔵 ANA SAYFA - URL'den gelen search:", urlSearch);
    if (urlSearch) {
      setSearch(urlSearch);
    } else {
      setSearch(""); // ✅ URL'de search yoksa temizle
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      try {
        console.log("🟡 ANA SAYFA - API'ye gönderilen search:", search);
        const { cars } = await getCars(search);
        console.log("🟢 ANA SAYFA - Gelen araç sayısı:", cars.length);
        setCars(cars);
      } catch (error) {
        console.error("Hata:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchCars, 300);
    return () => clearTimeout(timeoutId);
  }, [search]);

  return (
    <div className="min-h-screen">
      <div className="p-5 md:p-7 lg:px-10">
        <Hero />
      </div>

      <div className="p-5 md:p-7 lg:px-10">
        {search && (
          <div className="my-5 p-3 bg-gray-100 rounded">
            <p className="text-gray-800">
              <strong>Arama:</strong> "{search}"<span className="mx-2">•</span>
              <strong>Sonuç:</strong> {cars.length} araç
            </p>
          </div>
        )}

        <h1 className="text-zinc-600 font-semibold mt-5 mb-5 text-xl">
          {search ? `"${search}" için sonuçlar` : "Popüler Araçlar"}
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {loading ? (
            <p>Yükleniyor...</p>
          ) : cars?.length ? (
            cars.map((car) => <Card car={car} key={car._id} />)
          ) : search ? (
            <p>"{search}" için araç bulunamadı.</p>
          ) : (
            <p>Henüz araç bulunamadı.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
