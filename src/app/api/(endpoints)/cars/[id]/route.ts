import { NextResponse as Res } from "next/server";
import connectMongo from "@/app/api/utils/connectMongo";
import Car from "@/app/api/models/Car";

type Params = { params: { id: string } };

export async function GET(req: Request, { params }: Params) {
  try {
    await connectMongo(); // MongoDB bağlantısı

    const car = await Car.findById(params.id); // ID'ye göre aracı bul

    if (!car) {
      return Res.json({ message: "Aranan araç bulunamadı" }, { status: 404 });
    }

    return Res.json({ car }); // Aracı JSON olarak döndür
  } catch (error) {
    console.error("Araç getirme hatası:", error);
    return Res.json({ message: "Araç verileri alınamadı" }, { status: 500 });
  }
}
