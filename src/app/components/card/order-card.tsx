"use client";
import { Order } from "@/app/types";
import generateImage from "@/app/utils/generateImage";

const OrderCard = ({ order }: { order: Order }) => {
  const { product } = order;

  const handleDelete = async () => {
    const res = await fetch(`/api/orders/${order._id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Sipariş silindi ✅");
      window.location.reload();
    } else {
      alert("Sipariş silinemedi ❌");
    }
  };

  const displayPaymentType = (type: string) => {
    switch (type) {
      case "stripe":
        return "Kredi Kartı (Stripe)";
      case "paypal":
        return "PayPal";
      case "cash":
        return "Kapıda Ödeme";
      default:
        return type;
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg shadow-sm p-4 bg-white hover:shadow-md transition-shadow w-full max-w-sm">
      {/* ✅ FOTOĞRAF BOYUTU VE HİZALAMA DÜZELTMESİ */}
      <div className="flex flex-col items-center gap-3 mb-3">
        {product && (
          <div className="w-full flex justify-center ">
            <img
              src={generateImage(product)}
              alt={product.model}
              className="w-full max-w-[180px] h-32 object-contain rounded-lg"
            />
          </div>
        )}
        <div className="text-center w-full">
          {product && (
            <h3 className="text-xl font-semibold text-gray-900 truncate px-2">
              {product.make} {product.model}
            </h3>
          )}
          <p className="text-2xl font-bold text-green-600 mt-1">
            {order.money_spend}₺
          </p>
        </div>
      </div>

      {/* Alt Kısım: Detaylar */}
      <div className="space-y-3 border-t pt-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Alım Tarihi:</span>
          <span className="font-medium text-gray-900">
            {new Date(order.createdAt).toLocaleDateString("tr")}
          </span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Ödeme Tipi:</span>
          <span className="font-medium text-blue-600">
            {displayPaymentType(order.type)}
          </span>
        </div>
      </div>

      {/* Silme Butonu */}
      <div className="flex justify-center mt-4">
        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
        >
          Siparişi Sil
        </button>
      </div>
    </div>
  );
};

export default OrderCard;
