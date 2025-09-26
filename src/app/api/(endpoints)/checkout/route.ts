import { NextResponse } from "next/server";
import connectMongo from "@/app/api/utils/connectMongo";
import Car, { ICar } from "@/app/api/models/Car";
import Order from "@/app/api/models/Order";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2022-11-15" as Stripe.LatestApiVersion,
});

export async function POST(req: Request) {
  try {
    await connectMongo();

    const carData = (await req.json()) as ICar;

    if (!carData || !carData._id) {
      return NextResponse.json(
        { message: "Araç bilgisi eksik" },
        { status: 400 }
      );
    }

    // Stripe product kontrolü
    let product = null;
    try {
      product = await stripe.products.retrieve(carData._id);
    } catch {
      product = await stripe.products.create({
        name: `${carData.make} ${carData.model}`,
        metadata: { carId: carData._id },
      });
    }

    // Price kontrolü
    let priceId: string;
    if (product.default_price && typeof product.default_price === "string") {
      priceId = product.default_price;
    } else {
      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: carData.price * 100,
        currency: "try",
      });
      priceId = price.id;
    }

    // Checkout session
    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "payment",
      success_url: `${process.env.API_URL}/success`,
      cancel_url: `${process.env.API_URL}/cancel`,
    });

    // ✅ MongoDB’ye sipariş kaydı ekle
    const order = new Order({
      product: carData._id, // Car referansı
      email: "nevaldurmaz@gmail.com", // kendi mailin
      money_spend: carData.price,
      currency: "TRY",
      type: "stripe",
    });
    await order.save(); // önemli: .save() ile kaydediyoruz

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Checkout HATA:", error);
    return NextResponse.json(
      { message: "Bir hata oluştu", error: error.message },
      { status: 500 }
    );
  }
}
