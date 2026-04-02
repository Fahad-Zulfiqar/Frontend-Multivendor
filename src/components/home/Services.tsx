import servicesData from "@/_data/services.json";

const Services = () => {
  const data = servicesData;
  return (
    <div className="grid md:grid-cols-4 grid-cols-2 gap-4 px-aut">
      {data.map((item) => (
        <div
          key={item.text}
          className="flex flex-col  items-center   text-center  "
        >
          <div className="relative w-10 md:h-14 h-8.75 ">
            <img
              src={item.image}
              alt={item.text}
              className="w-full h-full object-contain text-gray-400"
              loading="lazy"
            />
          </div>
          <p className="text-[11px] md:text-xs font-zeroBold mt-1">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Services;
