"use client";

import ActionButton from "@/components/Buttons/ActionButton";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ValidatedNumberInput from "@/components/ValidateNumberInput/ValidateNumberInput";
import { useDataGetter } from "@/hooks/useDataGetter";
import { useUserStore } from "@/stores/useStore";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

interface OauthUserData {
  data: {
    user: {
      productId: string;
    };
  };
}
interface tokenData {
  data: {
    access_token: string;
  };
}

interface ProductData {
  data: {
    price: number;
    productId?: string;
    title?: string;
  };
} //fix these //TODO

const PriceConfirmPage = () => {
  const oauthUser = useUserStore(
    (state) => state.createUserData as OauthUserData | null
  );
  const orderUser = useUserStore((state) => state.userData) as tokenData | null;

  const productId = oauthUser?.data?.user?.productId ?? ""; // in local sotarge saved with omitting when reload
  
  const accessToken = orderUser?.data?.access_token; //in local sorage save wihtout omitting
  // console.log("oauthUser", oauthUser?.data?.user?.productId);
  // console.log("orderUser", orderUser?.data?.access_token);

  const {
    fetch,
    error,
    data: productData,
  } = useDataGetter<ProductData, string>({
    url: (productId: string) =>
      `/orders/v1/divar/get-product-data/${productId}`,
    method: "POST",
    token: accessToken,
  });

  useEffect(() => {
    if (productId && accessToken) {
      fetch({ urlParams: productId });
    }
  }, [productId, accessToken]);

  const productTitle = productData?.data?.title;
  const productPrice = productData?.data?.price;
  // console.log("productTitle", productTitle);
  // console.log("productPrice", productPrice);

  const validatedInput = ValidatedNumberInput({
    id: "amount",
    label: "مبلغ توافق شده",
    min: 10000,
    max: productPrice,
    unit: "تومان",
  });

  return (
    <main className="flex flex-col min-h-screen">
      <div className="flex-1 px-6">
        <h1 className="flex flex-row p-4 w-full justify-around items-center text-lg font-semibold text-secondary mt-4">
          {productTitle}
        </h1>
        <hr className="rounded mx-auto w-1/3"></hr>
        <div className="flex flex-row text-center justify-between p-4 text-md gap-4 font-bold text-secondary-foreground">
          <p>مبلغ ذکر شده در آگهی</p>
          <p>
            {productPrice
              ? `${productPrice.toLocaleString("en-US")} ریال`
              : "-"}
          </p>
        </div>
        <div className="px-6 mb-10">
          <ActionButton
            smallSize
            buttons={[
              {
                text: "پرداخت کامل",
                icon: (
                  <Image
                    src="/logo/receive.png"
                    alt="logo"
                    width={24}
                    height={24}
                    className="mx-auto"
                  />
                ),
                iconPosition: "right",
                onClick: () => {
                  if (productPrice) validatedInput.setValue(productPrice);
                },
              },
            ]}
          />
        </div>
        <div className="flex flex-col p-4 w-full justify-between gap-2 text-gray">
          {validatedInput.input}
        </div>
        <div className="flex flex-col p-4 mb-10 w-full justify-between gap-2 text-gray">
          <Label htmlFor="message">توضیحات</Label>
          <Textarea className="bg-card text-gray p-4" />
        </div>
      </div>

      {/* --- Fixed confirm button --- */}
      <div className="px-6 mb-10">
        <Link href="/payment-method">
          <ActionButton
            buttons={[
              {
                text: "تایید و ادامه",
              },
            ]}
          />
        </Link>
      </div>
    </main>
  );
};

export default PriceConfirmPage;
