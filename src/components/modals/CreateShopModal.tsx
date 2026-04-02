import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "react-toastify";
import { useCreateShopMutation } from "@/store/api/shopApi";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { setUserRole } from "@/store/slices/authSlice";

interface CreateShopModalProps {
  onOpen: boolean;
  onClose: () => void;
}

const CreateShopModal = ({ onOpen, onClose }: CreateShopModalProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [shopData, setShopData] = useState({
    name: "",
    shopImage: null as File | null,
    address: "",
  });

  const [createShop, { isLoading }] = useCreateShopMutation();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setShopData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setShopData((prev) => ({ ...prev, shopImage: file }));
    }
  };

  const handleSubmit = async () => {
    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("name", shopData.name);
      formData.append("address", shopData.address);
      if (shopData.shopImage) {
        formData.append("shopImage", shopData.shopImage);
      }

      await createShop(formData).unwrap();
      dispatch(setUserRole("vendor"));

      toast.success("Shop created successfully!");
      setShopData({ name: "", shopImage: null, address: "" });

      onClose();
    } catch (error) {
      toast.error(error?.data?.message || "Failed to create shop");
    }
  };

  const handleCancel = () => {
    setShopData({ name: "", shopImage: null, address: "" });
    onClose();
  };

  return (
    <Dialog open={onOpen} onOpenChange={onClose}>
      <DialogContent
        onPointerDownOutside={(e) => e.preventDefault()}
        className="max-w-md [&>button]:cursor-pointer"
      >
        <DialogHeader>
          <DialogTitle>Become a Seller</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Shop Name */}
          <div className="space-y-2">
            <Label htmlFor="shop-name">Shop Name</Label>
            <Input
              id="shop-name"
              name="name"
              type="text"
              value={shopData.name}
              onChange={handleInputChange}
              placeholder="Enter shop name"
            />
          </div>

          {/* Shop Image */}
          <div className="space-y-2">
            <Label htmlFor="shop-image">Shop Image</Label>
            <Input
              id="shop-image"
              name="shopImage"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            {shopData.shopImage && (
              <p className="text-sm text-gray-500">
                Selected: {shopData.shopImage.name}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="shop-address">Address</Label>
            <Textarea
              id="shop-address"
              name="address"
              value={shopData.address}
              onChange={handleInputChange}
              placeholder="Enter shop address"
              rows={4}
            />
          </div>
        </div>

        <DialogFooter className="gap-3">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Creating..." : "Create Shop"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateShopModal;
