import { NextResponse } from "next/server";
import Order from "../../models/Order";
import connectMongo from "../../utils/connectMongo";

export async function GET() {
  try {
    await connectMongo();

    // Sadece senin e-posta adresine ait siparişleri getir
    const orders = await Order.find({
      email: "nevaldurmaz@gmail.com",
    }).populate("product");

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Sipariş getirme hatası:", error);
    return NextResponse.json(
      { message: "Siparişler alınamadı" },
      { status: 500 }
    );
  }
}
