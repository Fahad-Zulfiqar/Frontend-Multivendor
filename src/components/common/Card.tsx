import { FolderOpen } from "lucide-react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  productName: string;
  description: string;
  productImages: {
    id: number;
    productImage: string;
    cloudinaryPublicId: string;
    productId: number;
  }[];
  originalPrice: string | number;
  discount: string;
  isHorizontal?: boolean;
  onClose?: () => void;
}

const Card = ({
  id,
  productName,
  productImages,
  originalPrice,
  description,
  discount,
  isHorizontal = false,
  onClose,
}: Product) => {
  //  Horizontal card layout
  if (isHorizontal) {
    return (
      <div className="flex flex-row bg-white rounded-md border border-gray-100 overflow-hidden   cursor-pointer  gap-4">
        {/* Thumbnail Preview - Left Side */}
        <Link
          to={`/product/${id}`}
          className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-[#f4f4f4]  overflow-hidden flex items-center justify-center"
          onClick={onClose}
        >
          {productImages && productImages.length > 0 ? (
            <img
              src={productImages[0].productImage}
              alt={productName}
              className="w-full h-full object-contain  mix-blend-multiply"
            />
          ) : (
            <FolderOpen className="w-8 h-8 text-gray-300" />
          )}
        </Link>

        {/* Project Info - Right Side */}
        <div className="flex flex-col flex-1 justify-center py-1 overflow-hidden pr-2">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-sm sm:text-base text-black font-semibold truncate">
              {productName}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-gray-400 mb-2 truncate">
            {description.split("|")[0]}
          </p>

          <div className="flex items-center mt-auto gap-2">
            <h3 className="text-sm sm:text-base font-bold text-black">
              Rs.{originalPrice}
            </h3>
          </div>
        </div>
      </div>
    );
  }

  //  vertical card layout
  return (
    <div className="project-card flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm cursor-pointer">
      {/* Thumbnail Preview - 1:1 aspect ratio */}
      <Link to={`/product/${id}`}>
        <div className="aspect-square relative p-2 overflow-hidden">
          {productImages && productImages.length > 0 ? (
            <img
              src={productImages[0].productImage}
              alt="card-image"
              className="w-full h-full object-contain rounded bg-[#F2F2F2]"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <FolderOpen className="w-12 h-12 text-gray-300" />
            </div>
          )}
        </div>
      </Link>

      {/* Project Info - cleaner layout */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-foreground text-[16px] md:text-[17px] truncate font-zeroBold">
            {productName}
          </h3>
          <span className=" text-red-600 text-[10px] md:text-xs px-2 py-1 rounded-full font-medium">
            {discount}
          </span>
        </div>
        <p className="text-xs md:text-[15px] text-[#808080] mb-1 truncate">
          {description.split("|")[0]}
        </p>

        <div className="flex flex-wrap gap-3 items-center justify-between my-3 ">
          <h3 className=" truncate text-sm md:text-[18px] font-zeroBold">{`Rs.${originalPrice}`}</h3>
          <Link to={`/product/${id}`}>
            <span className="text-white bg-black text-[12px] px-4 py-3 rounded-full font-medium">
              Add to Cart
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
