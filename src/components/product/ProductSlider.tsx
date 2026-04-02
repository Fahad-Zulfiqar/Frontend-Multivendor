import React from "react";

interface Props {
  images: {
    id: number;
    productImage: string;
    cloudinaryPublicId: string;
  }[];
  selected: string;
  onSelected: (image: string) => void;
}

const ProductSlider = ({ images, selected, onSelected }: Props) => {
  return (
    <div className="flex flex-col gap-6 lg:w-130">
      <img
        src={selected}
        alt=""
        className="w-full h-full aspect-square object-cover rounded-xl"
      />
      <div className="flex flex-row gap-4 h-24">
        {images.length > 1 &&
          images?.map((image, index) => (
            <img
              key={index}
              src={image.productImage}
              alt={`Product thumbnail ${index + 1}`}
              className="w-24 h-24 rounded-md cursor-pointer border-2 border-transparent hover:border-gray-300"
              onClick={() => onSelected(image.productImage)}
            />
          ))}
      </div>
    </div>
  );
};

export default ProductSlider;
