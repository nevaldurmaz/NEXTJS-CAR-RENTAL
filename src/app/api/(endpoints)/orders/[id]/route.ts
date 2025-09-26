import { NextResponse } from "next/server";
import Order from "@/app/api/models/Order";
import connectMongo from "@/app/api/utils/connectMongo";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectMongo();

    const deleted = await Order.findByIdAndDelete(params.id);

    if (!deleted) {
      return NextResponse.json(
        { message: "Sipariş bulunamadı" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Sipariş başarıyla silindi" });
  } catch (error) {
    console.error("Sipariş silme hatası:", error);
    return NextResponse.json(
      { message: "Sipariş silinemedi" },
      { status: 500 }
    );
  }
}
