import React, { useState } from "react";
import ProductSlider from "./ProductSlider";
import { useGetProductQuery } from "@/store/api/productApi";
import Services from "@/components/home/Services";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { addToCart } from "@/store/slices/cartSlice";
import { toast } from "react-toastify";
import CountDown from "../common/CountDown";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { useCreateCartMutation } from "@/store/api/cartApi";
import Loader from "../common/Loader";

interface Props {
  productId: string;
}

const Detail = ({ productId }: Props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [createCart] = useCreateCartMutation();
  const { data: product, isLoading } = useGetProductQuery(productId);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [amount, setAmount] = useState(1);

  const addToCartHandler = () => {
    dispatch(
      addToCart({
        data: {
          ...product?.data,
          quantity: amount,
        },
      }),
    );
    toast.success("Successfully added item in the cart");
  };

  const buyNowHandler = async () => {
    if (!product?.data) return;

    const backendProductId = product?.data?.id || productId;

    if (!backendProductId) {
      toast.error("Product ID not found");
      return;
    }

    try {
      await createCart({
        productId: backendProductId,
        quantity: amount,
      }).unwrap();

      dispatch(
        addToCart({
          data: {
            ...product.data,
            quantity: amount,
          },
        }),
      );

      toast.success("Item added to cart");
      navigate(ROUTES.CHECKOUT);
    } catch (error) {
      console.error("Create Cart Error:", error);
      toast.error(error?.data?.message || "Failed to add item to cart");
    }
  };

  const images =
    product?.data?.productImages?.map((img) => img.productImage) || [];
  const activeImg = images[selectedImageIndex] || "";

  const handleImageSelect = (selectedImage: string) => {
    const index = images.indexOf(selectedImage);
    if (index !== -1) {
      setSelectedImageIndex(index);
    }
  };

  return (
    <div className="flex flex-col justify-between lg:flex-row  ">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          {activeImg && (
            <ProductSlider
              images={product?.data?.productImages}
              selected={activeImg}
              onSelected={handleImageSelect}
            />
          )}

          <div className="flex flex-col px-20 pt-10 gap-2 lg:w-2/4 ">
            <h1 className="text-[32px] font-zeroBold ">
              {product?.data.productName}
            </h1>

            <div className="flex flex-col gap-2 text-[15px]">
              <p className="text-gray-400 ">{product?.data.description}</p>
              <p className="font-zeroBold">
                Brand:{" "}
                <span className="underline font-zeroLight">
                  {product?.data.brand}
                </span>
              </p>
              <p className="font-zeroBold">
                Sold and Shipped by:{" "}
                <span className=" underline font-zeroLight">
                  {product?.data.shop?.name}
                </span>
              </p>
            </div>
            <h6 className="text-[22px] font-semibold">{`RS.${product?.data?.originalPrice}`}</h6>

            <CountDown />

            <hr className="my-4 border-gray-200" />
            {product?.data.countInStock > 0 && (
              <div className="relative inline-flex  align-middle text-center mb-4">
                <span className="my-auto mr-2 text-gray-400 font-zeroBold">
                  Quantity:{" "}
                </span>
                <button
                  type="button"
                  className="  border border-r-0 border-[#d9d9d9] rounded-l-md px-5 py-2 text-sm font-semibold bg-white lg:h-11.5"
                  onClick={() =>
                    setAmount((prev) => (prev <= 1 ? 1 : prev - 1))
                  }
                >
                  -
                </button>
                <p className="px-5 py-2 border border-[#d9d9d9] flex items-center border-x-0 lg:h-11.5 ">
                  {amount}
                </p>
                <button
                  type="button"
                  className="  border border-l-0 border-[#d9d9d9] rounded-r-md px-5 py-2 text-sm font-semibold bg-white lg:h-11.5"
                  onClick={() =>
                    setAmount((prev) =>
                      prev < product?.data.countInStock ? prev + 1 : prev,
                    )
                  }
                >
                  +
                </button>
              </div>
            )}

            <button
              className=" text-black text-sm font-zeroBold w-full py-3 px-16 border rounded-full  cursor-pointer md:h-14 "
              onClick={addToCartHandler}
            >
              ADD TO CART
            </button>
            <button
              className="bg-black text-sm font-zeroBold text-white  w-full py-3 px-16 rounded-full cursor-pointer md:h-14"
              onClick={buyNowHandler}
            >
              BUY NOW
            </button>

            <div className="my-4 text-center ">
              <Services />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Detail;
