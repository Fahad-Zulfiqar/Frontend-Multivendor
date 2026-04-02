import { formatPrice, getComparePrice, getItemPrice } from "@/utils/helper";
import React, { useState } from "react";

const RightSide = ({ checkoutItems }) => {
  const [discountCode, setDiscountCode] = useState("");

  const subtotal = checkoutItems.reduce(
    (acc, item) => acc + getItemPrice(item) * Number(item?.data?.quantity || 1),
    0,
  );

  return (
    <div className=" w-full bg-[#f1f1f1] p-10">
      <div className="max-w-105 pt-1">
        {checkoutItems.map((item, idx) => {
          const currentPrice = getItemPrice(item);
          const comparePrice = getComparePrice(item);

          return (
            <div
              key={idx}
              className="flex  items-start justify-between gap-4  pb-5"
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#d9d9d9] bg-white">
                    <img
                      src={item?.data?.productImages?.[0]?.productImage}
                      alt={item?.data?.productName}
                      className="h-14 w-14 object-contain bg-[#F2F2F2]  rounded-sm"
                    />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#666] px-1 text-[11px] text-white">
                    {item?.data?.quantity || 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-[13px] font-medium">
                    {item?.data?.productName}
                  </h3>

                  {comparePrice > currentPrice && (
                    <p className="mt-1 text-[11px] text-[#9a9a9a] line-through">
                      Rs {formatPrice(comparePrice)}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-[13px] font-medium">
                Rs {formatPrice(currentPrice)}
              </p>
            </div>
          );
        })}

        <div className="mt-5 flex gap-3">
          <input
            type="text"
            placeholder="Discount code"
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            className="h-11 flex-1 rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px] outline-none"
          />
          <button
            type="button"
            className="h-11 rounded-lg border border-[#d9d9d9] bg-[#ececec] px-4 text-[13px] text-[#555]"
          >
            Apply
          </button>
        </div>

        <div className="mt-5 space-y-3 border-b border-[#dedede] pb-4 text-[12px]">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>Rs {formatPrice(subtotal)}</span>
          </div>

          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span className="font-medium">FREE</span>
          </div>
        </div>

        <div className="pt-4">
          <div className="flex items-end justify-between">
            <span className="text-[18px] font-zeroBold">Total</span>
            <div className="flex  items-center gap-1">
              <span className="text-[12px] uppercase text-[#777]">PKR</span>
              <span className="text-[19px] font-zeroBold">
                Rs {formatPrice(subtotal)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSide;
