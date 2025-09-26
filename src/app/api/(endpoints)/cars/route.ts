// app/api/cars/route.ts
import { NextResponse } from "next/server";
import connectMongo from "@/app/api/utils/connectMongo";
import Car from "@/app/api/models/Car";

export async function GET(req: Request) {
  try {
    await connectMongo();

    const url = new URL(req.url);
    const search = url.searchParams.get("search") || "";

    console.log("🔵 API ROUTE - Gelen search:", search);
    console.log("🔵 API ROUTE - Tam URL:", req.url);

    let filter: any = {};
    if (search && search.trim() !== "") {
      filter = {
        $or: [
          { make: { $regex: search, $options: "i" } },
          { model: { $regex: search, $options: "i" } },
        ],
      };
    }

    console.log("🟡 API ROUTE - Filter:", JSON.stringify(filter));

    const cars = await Car.find(filter);
    console.log("🟢 API ROUTE - Bulunan araç sayısı:", cars.length);

    return NextResponse.json({ cars }, { status: 200 });
  } catch (error) {
    console.error("🔴 API ROUTE - Hata:", error);
    return NextResponse.json(
      { message: "Araç verileri alınamadı" },
      { status: 500 }
    );
  }
}
