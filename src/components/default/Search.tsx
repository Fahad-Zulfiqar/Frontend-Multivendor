import { useGetProductsQuery } from "@/store/api/productApi";
import { IoSearchOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import Card from "../common/Card";
import { useEffect, useState } from "react";

interface Props {
  onClose: () => void;
  isOpen: boolean;
}

const Search = ({ onClose, isOpen }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const changeHandle = (e) => {
    e.preventDefault();
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 2000);

    return () => clearTimeout(id);
  }, [searchQuery]);
  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsQuery({
    limit: 4,
    productName: debouncedQuery || undefined,
  });

  return (
    <div
      className={`fixed right-0 top-0 h-full w-full sm:w-112.5 z-50 bg-white shadow-xl text-black transform transition-transform duration-500 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Search Header */}
      <div className="flex justify-between items-center w-full px-5 py-4 border-b border-gray-100">
        <div className="flex items-center flex-1">
          <IoSearchOutline size={22} className="text-gray-500" />
          <input
            type="text"
            placeholder="What are you looking for?"
            className="border-none ml-3 w-full outline-none text-[15px] placeholder-gray-500"
            value={searchQuery}
            onChange={changeHandle}
            autoFocus
          />
        </div>
        <button
          onClick={onClose}
          className="text-2xl cursor-pointer text-gray-800 ml-4"
        >
          <RxCross2 />
        </button>
      </div>

      <div className="p-5 overflow-y-auto h-[calc(100vh-70px)]">
        <div>
          {searchQuery === "" && (
            <h4 className="text-sm font-bold text-black mb-4">
              BESTSELLER FOR YOU 🔥
            </h4>
          )}

          {searchQuery && (
            <h4 className="text-sm font-bold text-black mb-4">
              SEARCH RESULTS
            </h4>
          )}

          <div className="flex flex-col gap-3">
            {!isLoading &&
              !isError &&
              products?.data?.data.length > 0 &&
              products?.data?.data.map((product) => (
                <Card
                  key={product.id}
                  {...product}
                  isHorizontal={true}
                  onClose={onClose}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
