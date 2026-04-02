import categoriesData from "@/_data/zeroCategories.json";
import { Link } from "react-router-dom";

interface Category {
  image: string;
  text: string;
  route: string;
}

const Categories = () => {
  const data: Category[] = categoriesData;
  return (
    <>
      <div className="flex justify-center  items-center   gap-4  ">
        {data.map((item) => (
          <div
            key={item.text}
            className="flex flex-col items-center text-center gap-2 "
          >
            <Link to={item.route} className="cursor-pointer">
              <div className="relative w-18 md:w-22 h-22">
                <img src={item.image} alt={item.text} loading="lazy" />
              </div>
              <p className="text-[8.75px] md:text-[11.25px] font-zeroBold  ">
                {item.text}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default Categories;
