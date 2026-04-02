import Detail from "@/components/product/Detail";
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "react-router-dom";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  return (
    <div className="min-h-screen px-8 py-6">
      <div
        className=" hover:underline text-sm md:text-base items-center pb-6"
        onClick={() => navigate(-1)}
      >
        <Button className="cursor-pointer">Back</Button>
      </div>
      <Detail productId={productId} />
    </div>
  );
};

export default ProductDetail;
