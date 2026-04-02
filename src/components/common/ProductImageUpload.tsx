import React, { useEffect, useMemo, useRef } from "react";
import { FormControl, FormItem, FormLabel } from "@/components/ui/form";
import { RxCross1 } from "react-icons/rx";
import {
  RiAddCircleFill,
  RiArrowLeftDoubleFill,
  RiArrowRightDoubleFill,
} from "react-icons/ri";
import { ProductImages } from "@/types/Products";

type Props = {
  files: File[];
  setFiles: (files: File[]) => void;
  onChange: (files: File[]) => void;
  existingImages?: ProductImages[];
  onDeleteExistingImage?: (imageId: number) => void;
};

const ProductImageUpload = ({
  files,
  setFiles,
  existingImages = [],
  onDeleteExistingImage,
  onChange,
}: Props) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const previewUrls = useMemo(() => {
    return files.map((file) => URL.createObjectURL(file));
  }, [files]);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const updated = [...files, ...selected];

    setFiles(updated);
    onChange(updated);
  };

  const handleDelete = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onChange(updated);
  };

  const handlePrev = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" });
  };

  const handleNext = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <FormItem>
      <FormLabel>Product Images</FormLabel>

      <FormControl>
        <div className="relative w-full overflow-hidden border border-gray-300 shadow-sm pl-37.5 pr-7.5 h-35.5 rounded-[6px] ">
          {/* LEFT ARROW */}
          <div className="absolute left-0.5 top-1/2 -translate-y-1/2">
            <button
              type="button"
              className="text-[24px] text-gray-400 cursor-pointer"
              onClick={handlePrev}
            >
              <RiArrowLeftDoubleFill />
            </button>
          </div>

          {/* Upload Button */}
          <div className="absolute left-7.5 top-1/2  -translate-y-1/2">
            <label className="block cursor-pointer">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex items-center justify-center w-28 h-28 border border-gray-300 shadow-sm  rounded-md cursor-pointer">
                <RiAddCircleFill className="text-[25px] text-gray-400" />
              </div>
            </label>
          </div>

          {/* IMAGES */}
          <div className="flex items-center p-3 pt-3.5 ">
            {/* SCROLL LIST */}
            <div
              ref={scrollRef}
              className="flex gap-2 overflow-x-auto max-w-full  custom-scrollbar-hidden"
            >
              {existingImages.map((img) => (
                <div key={img.id} className="relative shrink-0">
                  <img
                    src={img.productImage}
                    alt="existing"
                    className="w-28 h-28 object-cover border border-gray-300 shadow-sm rounded-md"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder.png";
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => onDeleteExistingImage?.(img.id)}
                    className="absolute top-2 right-2 bg-black rounded-sm p-1"
                  >
                    <RxCross1 className="text-sm   text-white hover:text-red-700 cursor-pointer" />
                  </button>
                </div>
              ))}

              {previewUrls.map((url, idx) => (
                <div key={idx} className="relative shrink-0">
                  <img
                    src={url}
                    alt="preview"
                    className="w-28 h-28 object-cover border border-gray-300 shadow-sm rounded-md"
                  />

                  <button
                    type="button"
                    onClick={() => handleDelete(idx)}
                    className="absolute top-2 right-2 bg-black rounded-sm p-1"
                  >
                    <RxCross1 className="text-sm text-white hover:text-red-700 cursor-pointer" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT ARROW */}
          <div className="absolute right-0.5 top-1/2 -translate-y-1/2">
            <button
              type="button"
              className="text-[24px] text-gray-400 cursor-pointer"
              onClick={handleNext}
            >
              <RiArrowRightDoubleFill />
            </button>
          </div>
        </div>
      </FormControl>
    </FormItem>
  );
};

export default ProductImageUpload;
