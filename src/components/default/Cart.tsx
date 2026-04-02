import { ROUTES } from "@/constants/routes";
import { addToCart, removeFromCart } from "@/store/slices/cartSlice";
import { AppDispatch, RootState } from "@/store/store";
import { formatPrice, getOldPrice } from "@/utils/helper";
import { IoBagHandleOutline, IoLockClosedOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

interface Props {
  onClose: () => void;
  isOpen: boolean;
}

const Cart = ({ onClose, isOpen }: Props) => {
  const dispatch = useDispatch<AppDispatch>();

  const { cartItem = [], totalPrice } = useSelector(
    (state: RootState) => state.persistedState.cart,
  );

  const totalItemsPrice =
    Number(totalPrice) ||
    cartItem.reduce(
      (acc: number, cur) =>
        acc + Number(cur?.data?.salePrice) * Number(cur?.data?.quantity),
      0,
    );

  const totalItems = cartItem.reduce(
    (acc: number, cur) => acc + Number(cur?.data?.quantity || 0),
    0,
  );

  const handleQuantityChange = (item, newQuantity: number) => {
    const maxStock = Number(item?.data?.countInStock || 99);

    if (newQuantity < 1) {
      removeFromCartHandler(item.data.id);
      return;
    }

    const validQuantity = Math.max(1, Math.min(newQuantity, maxStock));

    dispatch(
      addToCart({
        data: {
          ...item.data,
          quantity: validQuantity,
        },
      }),
    );
  };

  const removeFromCartHandler = (id: string | number) => {
    dispatch(
      removeFromCart({
        data: {
          id,
        },
      }),
    );
  };

  return (
    <>
      {/* overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 h-dvh w-full max-w-107.5 bg-white text-black shadow-[0_0_30px_rgba(0,0,0,0.15)] transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* top bar */}
          <div className="flex h-14.5 items-center justify-between border-b border-[#d9d9d9] px-[18px]">
            <div className="flex items-center gap-2.5">
              <IoBagHandleOutline size={20} className="text-black" />
              <p className="text-[16px] font-normal leading-none">
                {cartItem.length > 0
                  ? totalItems === 1
                    ? "1 item"
                    : `${totalItems} items`
                  : "Cart"}
              </p>
            </div>

            <button
              onClick={onClose}
              className="cursor-pointer text-[24px] leading-none"
              aria-label="Close cart"
            >
              <RxCross2 />
            </button>
          </div>

          {/* empty state */}
          {cartItem.length === 0 ? (
            <div className="relative flex flex-1 flex-col items-center bg-[#f6f6f4]">
              <div className="flex flex-1 flex-col items-center justify-center">
                <p className="mb-7.5 text-[16px] font-normal text-black">
                  Your cart is empty
                </p>

                <Link
                  to={ROUTES.PRODUCTS}
                  onClick={onClose}
                  className="inline-flex h-11.5 min-w-53.5 items-center justify-center rounded-[5px] bg-black px-7 text-[13px] font-semibold tracking-[0.16em] text-white"
                >
                  START SHOPPING
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* shipping */}
              <div className="border-b border-transparent p-4">
                <p className="text-center text-[14px] font-medium text-black">
                  You are eligible for free shipping!
                </p>

                <div className="mt-3.5 h-1.75 w-full rounded-full bg-black" />
              </div>

              {/* items */}
              <div className="flex-1 overflow-y-auto px-4 pt-5">
                {cartItem.map((item) => {
                  const oldPrice = getOldPrice(item);

                  return (
                    <div
                      key={item.data.id}
                      className="grid grid-cols-[72px_1fr] gap-3.5 pb-5.5"
                    >
                      <Link to={`/product/${item.data.id}`} onClick={onClose}>
                        <img
                          src={item?.data?.productImages?.[0]?.productImage}
                          alt={item?.data?.productName}
                          className="h-21 w-18 object-contain"
                        />
                      </Link>

                      <div className="flex justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            to={`/product/${item.data.id}`}
                            onClick={onClose}
                            className="block text-[17px] font-semibold leading-[1.2] text-black"
                          >
                            {item?.data?.productName}
                          </Link>

                          <div className="mt-5.5 flex items-center gap-3.5">
                            <div className="flex h-8.5 items-center overflow-hidden rounded-[5px] border border-[#d7d7d7] bg-white">
                              <button
                                type="button"
                                className="flex h-full w-8 items-center justify-center text-[18px]"
                                onClick={() =>
                                  handleQuantityChange(
                                    item,
                                    Number(item?.data?.quantity || 1) - 1,
                                  )
                                }
                              >
                                -
                              </button>

                              <span className="flex h-full w-9.5 items-center justify-center text-[14px]">
                                {item?.data?.quantity}
                              </span>

                              <button
                                type="button"
                                className="flex h-full w-8 items-center justify-center text-[18px]"
                                onClick={() =>
                                  handleQuantityChange(
                                    item,
                                    Number(item?.data?.quantity || 1) + 1,
                                  )
                                }
                              >
                                +
                              </button>
                            </div>

                            <button
                              className="text-[13px] text-[#666] underline"
                              onClick={() =>
                                removeFromCartHandler(item.data.id)
                              }
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="text-[18px] font-semibold leading-none">
                            Rs.{formatPrice(Number(item?.data?.salePrice || 0))}
                          </p>

                          {oldPrice > 0 && (
                            <p className="mt-2.5 text-[14px] text-[#9a9a9a] line-through">
                              Rs.{formatPrice(oldPrice)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* footer */}
              <div className="border-t border-[#d9d9d9] bg-[#f6f6f4] px-4 pb-[18px] pt-3.5">
                <div className="mb-3.5 flex items-center justify-between gap-4">
                  <button className="text-[13px] text-[#666] underline underline-offset-2">
                    Add order note
                  </button>

                  <p className="text-right text-[13px] text-[#666]">
                    Shipping & taxes calculated at checkout
                  </p>
                </div>

                <Link
                  to={ROUTES.CHECKOUT}
                  state={{ checkoutItems: cartItem }}
                  className="flex h-11.5 w-full items-center justify-center gap-2.5 rounded-[5px] bg-black text-[13px] font-semibold tracking-[0.16em] text-white"
                >
                  <IoLockClosedOutline size={16} />
                  CHECKOUT ・ RS.{formatPrice(Number(totalItemsPrice))} PKR
                </Link>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
};

export default Cart;
