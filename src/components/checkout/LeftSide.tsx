import { ROUTES } from "@/constants/routes";
import { useCreateOrderMutation } from "@/store/api/orderApi";
import { removeFromCart } from "@/store/slices/cartSlice";
import { AppDispatch, RootState } from "@/store/store";
import { AlertCircle } from "lucide-react";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "./Footer";

export type CheckoutItem = {
  data: {
    id: number;
    productId: number;
    originalPrice: number;
    salePrice: number;
    quantity: number;
    productName: string;
    countInStock: string;
    productImages: {
      id: number;
      productImage: string;
      cloudinaryPublicId: string;
    };
  };
};

const inputBase =
  "h-[44px] w-full rounded-[4px] border bg-white px-3 text-[13px] text-black outline-none transition";

const LeftSide = ({ checkoutItems }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const state = useSelector((store: RootState) => store.persistedState);
  const userEmail = state?.auth?.userInfo?.user?.email ?? "";
  const [createOrder, { isLoading }] = useCreateOrderMutation();

  const [form, setForm] = useState({
    email: userEmail,
    newsletter: true,
    country: "Pakistan",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
    saveInfo: false,
    paymentMethod: "Cash on Delivery (COD)",
    billingAddress: "same",
  });
  //   const [errors, setErrors] = useState<Record<string, string>>({});

  const setField = (name: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCompleteOrder = async () => {
    if (!checkoutItems.length) {
      toast.error("No item found for checkout");
      return;
    }

    const fullAddressString =
      `${form.address}, ${form.city}, ${form.postalCode}, ${form.country}`.trim();

    // Include all checkout items in payload
    const payload = {
      shippingAddress: fullAddressString,
      shippingPhone: form.phone,
      cartItems: checkoutItems.map((item) => ({
        productId: item.data.id,
        quantity: item.data.quantity,
      })),
    };

    try {
      await createOrder(payload).unwrap();
      toast.success("Order placed successfully");
      checkoutItems.forEach((item) => {
        const itemId = item?.data?.id;

        if (itemId) {
          dispatch(
            removeFromCart({
              data: {
                id: itemId,
              },
            }),
          );
        }
      })
      navigate(ROUTES.HOME);
    } catch (error) {
      console.error("Backend Error:", error);
      toast.error(error?.data?.message || "Failed to place order");
    }
  };
  return (
    <div className="mt-8 bg-white px-8">
      <div className="mx-auto max-w-115">
        {/* Contact */}
        <h2 className="mb-2 text-[21px] font-zeroBold">Contact</h2>

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setField("email", e.target.value)}
          className={`${inputBase}  border-[#d9d9d9]`}
        />
        {/* {errors.email && (
          <p className="mt-1 text-[12px] text-[#e2574c]">{errors.email}</p>
        )} */}

        <label className="flex mt-2 items-center gap-2 text-[12px] text-black ">
          <input
            type="checkbox"
            checked={form.newsletter}
            onChange={(e) => setField("newsletter", e.target.checked)}
            className="h-3.5 w-3.5 rounded border-[#bdbdbd] bg-black"
          />
          Email me with news and offers
        </label>

        {/* Delivery */}
        <h2 className="mb-2 mt-7 text-[21px] font-zeroBold">Delivery</h2>

        <select
          value={form.country}
          onChange={(e) => setField("country", e.target.value)}
          className={`${inputBase} border-[#d9d9d9]`}
        >
          <option>Pakistan</option>
        </select>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <input
              type="text"
              placeholder="First name"
              value={form.firstName}
              onChange={(e) => setField("firstName", e.target.value)}
              className={`${inputBase} border-[#d9d9d9]`}
            />
            {/* {errors.firstName && (
              <p className="mt-1 text-[12px] text-[#e2574c]">
                {errors.firstName}
              </p>
            )} */}
          </div>

          <div>
            <input
              type="text"
              placeholder="Last name"
              value={form.lastName}
              onChange={(e) => setField("lastName", e.target.value)}
              className={`${inputBase}  border-[#d9d9d9]`}
            />
            {/* {errors.lastName && (
              <p className="mt-1 text-[12px] text-[#e2574c]">
                {errors.lastName}
              </p>
            )} */}
          </div>
        </div>

        <div className="mt-3">
          <input
            type="text"
            placeholder="Address"
            value={form.address}
            onChange={(e) => setField("address", e.target.value)}
            className={`${inputBase} border-[#d9d9d9]`}
          />
          {/* {errors.address && (
            <p className="mt-1 text-[12px] text-[#e2574c]">{errors.address}</p>
          )} */}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <input
              type="text"
              placeholder="City"
              value={form.city}
              onChange={(e) => setField("city", e.target.value)}
              className={`${inputBase}  border-[#d9d9d9]`}
            />
            {/* {errors.city && (
              <p className="mt-1 text-[12px] text-[#e2574c]">{errors.city}</p>
            )} */}
          </div>

          <div>
            <input
              type="text"
              placeholder="Postal code (optional)"
              value={form.postalCode}
              onChange={(e) => setField("postalCode", e.target.value)}
              className={`${inputBase} border-[#d9d9d9]`}
            />
          </div>
        </div>

        <div className="relative mt-3">
          <input
            type="text"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setField("phone", e.target.value)}
            className={`${inputBase} pr-10 border-[#d9d9d9]`}
          />
          <AlertCircle
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8c8c8c]"
          />
          {/* {errors.phone && (
            <p className="mt-1 text-[12px] text-[#e2574c]">{errors.phone}</p>
          )} */}
        </div>

        <label className="mt-3 flex items-center gap-2 text-[12px] text-[#333]">
          <input
            type="checkbox"
            checked={form.saveInfo}
            onChange={(e) => setField("saveInfo", e.target.checked)}
            className="h-3.5 w-3.5 rounded border-[#bdbdbd]"
          />
          Save this information for next time
        </label>

        {/* Shipping method */}
        <h2 className="mb-2 mt-7 text-[21px] font-zeroBold">Shipping method</h2>

        <div className="flex h-11 items-center justify-between rounded-lg border border-[#1f1f1f] bg-white px-3 text-[12px]">
          <span>Free Delivery</span>
          <span className="font-semibold">FREE</span>
        </div>

        {/* Payment */}
        <h2 className="mb-1 mt-7 text-[18px] font-semibold">Payment</h2>
        <p className="mb-3 text-[11px] text-[#777]">
          All transactions are secure and encrypted.
        </p>

        <div className="overflow-hidden rounded-lg border border-[#d9d9d9] bg-white">
          <label className="flex cursor-pointer items-center justify-between border-b border-[#e9e9e9] px-3 py-3 text-[12px]">
            <div className="flex items-center gap-2">
              <input
                type="radio"
                checked={form.paymentMethod === "Cash on Delivery (COD)"}
                onChange={() =>
                  setField("paymentMethod", "Cash on Delivery (COD)")
                }
              />
              <span>Cash on Delivery (COD)</span>
            </div>
          </label>

          <label className="flex cursor-pointer items-center justify-between px-3 py-3 text-[12px]">
            <div className="flex items-center gap-2">
              <input
                type="radio"
                checked={form.paymentMethod === "Card/Wallet/Bank"}
                onChange={() => setField("paymentMethod", "Card/Wallet/Bank")}
              />
              <span>PAYFAST(Pay via Debit/Credit/Wallet/Bank Account)</span>
            </div>

            <div className="flex items-center gap-1">
              <span className="rounded bg-[#1a1f71] px-1.5 py-0.5 text-[9px] font-bold text-white">
                VISA
              </span>
              <span className="rounded bg-[#eb001b] px-1.5 py-0.5 text-[9px] font-bold text-white">
                MC
              </span>
              <span className="rounded bg-[#016fd0] px-1.5 py-0.5 text-[9px] font-bold text-white">
                AMEX
              </span>
            </div>
          </label>
        </div>

        {/* Billing */}
        <h2 className="mb-2 mt-7 text-[21px] font-zeroBold">Billing address</h2>

        <div className="overflow-hidden rounded-lg border border-[#d9d9d9] bg-white">
          <label className="flex items-center gap-2 border-b border-[#e9e9e9] px-3 py-3 text-[12px]">
            <input
              type="radio"
              checked={form.billingAddress === "same"}
              onChange={() => setField("billingAddress", "same")}
            />
            <span>Same as shipping address</span>
          </label>

          <label className="flex items-center gap-2 px-3 py-3 text-[12px]">
            <input
              type="radio"
              checked={form.billingAddress === "different"}
              onChange={() => setField("billingAddress", "different")}
            />
            <span>Use a different billing address</span>
          </label>
        </div>

        <button
          onClick={handleCompleteOrder}
          disabled={isLoading}
          className="mt-7 flex h-11.5 w-full items-center justify-center rounded-lg bg-black text-[13px] font-medium text-white disabled:opacity-70"
        >
          {isLoading ? "Placing order..." : "Complete order"}
        </button>

        <Footer />
      </div>
    </div>
  );
};

export default LeftSide;
