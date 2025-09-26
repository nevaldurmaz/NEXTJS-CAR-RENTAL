import { Car, Order } from "../types";

const API_URL = process.env.API_URL || "http://localhost:3000";

type GetCarsReturn = {
  cars: Car[];
};

// 🔍 search parametresini opsiyonel yaptık
export const getCars = async (search?: string): Promise<GetCarsReturn> => {
  try {
    const url = new URL(`${API_URL}/api/cars`);

    if (search) {
      url.searchParams.append("search", search);
    }

    const res = await fetch(url.toString(), { cache: "no-store" });

    if (!res.ok) {
      console.error("Araç verileri alınamadı:", res.status, res.statusText);
      return { cars: [] };
    }

    return res.json();
  } catch (error) {
    console.error("getCars hata:", error);
    return { cars: [] };
  }
};

type GetCarReturn = {
  car: Car;
};

export const getCar = async (id: string): Promise<GetCarReturn> => {
  try {
    const res = await fetch(`${API_URL}/api/cars/${id}`, { cache: "no-store" });

    if (!res.ok) {
      console.error("Araç bilgisi alınamadı:", res.status, res.statusText);
      return { car: {} as Car };
    }

    return res.json();
  } catch (error) {
    console.error("getCar hata:", error);
    return { car: {} as Car };
  }
};

type GetPaymentUrlReturn = {
  url: string;
};

export const getPaymentUrl = async (car: Car): Promise<GetPaymentUrlReturn> => {
  try {
    const res = await fetch(`${API_URL}/api/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(car),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("getPaymentUrl fetch hatası:", text);
      throw new Error("Ödeme URL'si alınamadı");
    }

    return res.json();
  } catch (error) {
    console.error("getPaymentUrl hata:", error);
    throw error;
  }
};

type GetOrdersReturn = {
  orders: Order[];
};

export const getOrders = async (): Promise<GetOrdersReturn> => {
  try {
    const res = await fetch(`${API_URL}/api/orders`, { cache: "no-store" });

    if (!res.ok) {
      console.error("Siparişler alınamadı:", res.status, res.statusText);
      return { orders: [] };
    }

    return res.json();
  } catch (error) {
    console.error("getOrders hata:", error);
    return { orders: [] };
  }
};
