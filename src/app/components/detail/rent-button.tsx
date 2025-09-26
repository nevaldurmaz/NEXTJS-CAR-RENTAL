"use client";

import { Car } from "@/app/types";
import { getPaymentUrl } from "@/app/utils/service";
import { useState } from "react";
import Loader from "../loader";

interface Props {
  car: Car;
}

const RentButton = ({ car }: Props) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleRent = async () => {
    if (!car || !car._id) {
      console.error("Car objesi eksik veya _id yok:", car);
      alert("Araç bilgisi eksik, satın alma yapılamıyor.");
      return;
    }

    try {
      setIsLoading(true);

      const data = await getPaymentUrl(car);

      if (data?.url) {
        window.location.href = data.url;
      } else {
        alert("Satın alma sayfası oluşturulamadı.");
      }
    } catch (error) {
      console.error("Ödeme yönlendirmesi başarısız:", error);
      alert("Bir hata oluştu, lütfen tekrar deneyin.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleRent}
      disabled={isLoading || !car}
      className={`bg-basic-blue py-2 px-6 text-white rounded-md transition min-w-[150px] ${
        isLoading || !car
          ? "opacity-60 cursor-not-allowed"
          : "hover:brightness-90"
      }`}
    >
      {isLoading ? <Loader size="size-5" /> : "Şimdi Kirala"}
    </button>
  );
};

export default RentButton;
