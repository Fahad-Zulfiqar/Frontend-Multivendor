import LeftSide, { CheckoutItem } from "@/components/checkout/LeftSide";
import RightSide from "@/components/checkout/RightSide";
import { ROUTES } from "@/constants/routes";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

const Checkout = () => {
  const location = useLocation();
  const state = useSelector((store: RootState) => store.persistedState);
  const cartItems = state?.cart?.cartItem ?? [];
  const routeState = location.state as
    | { checkoutItems?: CheckoutItem[]; mode?: string }
    | undefined;

  const checkoutItems: CheckoutItem[] = routeState?.checkoutItems?.length
    ? routeState.checkoutItems
    : cartItems;

  if (!checkoutItems.length) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f5f5] px-4">
        <div className="text-center">
          <p className="mb-5 text-[18px]">No checkout item found.</p>
          <Link
            to={ROUTES.PRODUCTS}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-black px-6 text-[13px] font-medium text-white"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] ">
      <LeftSide checkoutItems={checkoutItems} />

      <RightSide checkoutItems={checkoutItems} />
    </div>
  );
};

export default Checkout;
