import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Plus, User, Loader } from "lucide-react";
import { Button } from "../ui/button";
import {
  useGetShopQuery,
  useUpdateShopMutation,
  useUpdateShopImageMutation,
} from "@/store/api/shopApi";
import { useProfileQuery } from "@/store/api/userApi";
import CLoader from "../common/Loader";
import { useImageLoad } from "@/hooks/useImageLoad";

const ShopInfo = () => {
  const { data: profileData } = useProfileQuery({});
  const shopId = profileData?.data?.shop?.id;
  const userEmail = profileData?.data?.email;

  const { data: shopApiResponse, isLoading } = useGetShopQuery({ id: shopId });
  const shopData = shopApiResponse?.data;

  const [updateShop, { isLoading: isUpdating }] = useUpdateShopMutation();
  const [updateShopImage, { isLoading: isUploadingImage }] =
    useUpdateShopImageMutation();

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    values: shopData
      ? { name: shopData.name || "", address: shopData.address || "" }
      : { name: "", address: "" },
  });

  const displayImage = imagePreview || shopData?.shopImage;
  const shopImage = useImageLoad(displayImage);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (formValues) => {
    setMessage({ type: "", text: "" });
    try {
      await updateShop({
        id: shopId,
        name: formValues.name,
        address: formValues.address,
        email: userEmail,
      }).unwrap();

      if (image) {
        const formData = new FormData();
        formData.append("shopImage", image);
        await updateShopImage({ id: shopId, imageFormData: formData }).unwrap();
        setImage(null);
      }

      setMessage({ type: "success", text: "Shop updated successfully!" });
    } catch (err) {
      setMessage({
        type: "error",
        text: err?.data?.message || "Failed to update shop",
      });
    }
  };

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <CLoader />
      </div>
    );

  const isLoading2 = isUpdating || isUploadingImage;
  const inputClass =
    "w-full h-12 rounded-lg border-[0.6px] border-[#B1B1B1] text-primaryColor font-bold text-[15px] px-3 outline-none focus:border-primaryColor focus:ring-2 focus:ring-primaryColor";

  return (
    <>
      
      <div className="min-h-screen">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
        >
          <div className="mb-4 pb-4 border-b border-gray-100">
            <h2 className="text-2xl font-zeroBold">My Shop</h2>
            <p className="text-sm text-gray-500 mt-0.5">Edit your Shop</p>
          </div>

          {message.text && (
            <div
              className={`mb-6 p-4 rounded-lg ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
            >
              {message.text}
            </div>
          )}

          <div className="mb-6">
            <div className="relative w-36 h-36 mx-auto lg:mx-0">
              <div className="w-36 h-36 rounded-full border shadow-sm bg-white grid place-content-center overflow-hidden">
                {shopImage.isLoading && (
                  <div className="absolute inset-0 rounded-full bg-gray-300 animate-pulse" />
                )}
                {!displayImage ? (
                  <User className="w-8 h-8 text-gray-400" />
                ) : (
                  <img
                    src={shopImage.src}
                    alt="Shop"
                    className={`w-36 h-36 object-cover transition-opacity duration-300 ${
                      shopImage.isLoading ? "opacity-0" : "opacity-100"
                    }`}
                    loading="eager"
                    onLoad={shopImage.onLoad}
                    onError={shopImage.onError}
                  />
                )}
              </div>
              <label
                htmlFor="avatar-input"
                className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-black text-white grid place-content-center shadow cursor-pointer hover:bg-primaryColor transition-colors z-10"
              >
                {isUploadingImage ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <Plus className="w-5 h-5" />
                )}
              </label>
              <input
                id="avatar-input"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2">
              <label className="block text-lg font-medium text-black mb-1">
                Name
              </label>
              <input
                type="text"
                {...register("name", { required: "Shop name is required" })}
                className={inputClass}
                placeholder="Enter shop name"
              />
              {errors.name?.message && (
                <p className="text-red-600 text-xs mt-1">
                  {String(errors.name.message)}
                </p>
              )}
            </div>

            <div className="lg:col-span-2">
              <label className="block text-lg font-medium text-black mb-1">
                Email
              </label>
              <input
                type="email"
                value={userEmail || ""}
                readOnly
                className={`${inputClass} bg-gray-50 cursor-not-allowed`}
              />
            </div>

            <div className="lg:col-span-4">
              <label className="block text-lg font-medium text-black mb-1">
                Address
              </label>
              <input
                type="text"
                {...register("address", { required: "Address is required" })}
                className={inputClass}
                placeholder="Enter shop address"
              />
              {errors.address?.message && (
                <p className="text-red-600 text-xs mt-1">
                  {String(errors.address.message)}
                </p>
              )}
            </div>
          </div>

          <div className="mt-10 flex ">
            <Button
              type="submit"
              disabled={isLoading2}
              className="min-w-15 w-full lg:w-auto h-11 rounded-xl bg-black text-white font-medium  disabled:opacity-50 cursor-pointer"
            >
              {isLoading2 ? (
                <span className="flex items-center gap-2">
                  <Loader className="w-4 h-4 animate-spin" />
                  Saving...
                </span>
              ) : (
                "Save"
              )}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ShopInfo;
