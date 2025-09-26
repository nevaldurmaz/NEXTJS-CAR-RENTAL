import { getOrders } from "@/app/utils/service";
import OrderCard from "@/app/components/card/order-card";
import { Order } from "@/app/types";

const OrdersPage = async () => {
  let orders: Order[] = [];

  try {
    const res = await getOrders();
    orders = res?.orders || [];
  } catch (error) {
    console.error("Siparişler alınamadı:", error);
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-8 text-center">
        Siparişlerim ({orders.length})
      </h1>

      {/* ✅ BÜYÜK EKRANDA 3'LÜ, KÜÇÜKTE TEK SÜTUN */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 justify-items-center">
        {orders.length > 0 ? (
          orders.map((order) => <OrderCard key={order._id} order={order} />)
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">Henüz sipariş bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
