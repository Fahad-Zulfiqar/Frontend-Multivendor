import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";

interface Props {
  onOpen: boolean;
  onClose: () => void;
  removeItem: () => void;
}

const RemoveItem = ({ onOpen, onClose, removeItem }: Props) => {
  const handleCancel = () => {
    onClose();
  };

  const handleRemoveItem = () => {
    removeItem();
    toast.success("Item Removed Successfully from cart");
    onClose();
  };

  return (
    <Dialog open={onOpen} onOpenChange={onClose}>
      <DialogContent>
        <h2 className="text-center font-bold text-lg">
          Products In huge demand
        </h2>

        <div className="space-y-6 text-center">
          <p className="text-gray-500">Might run out of stock.</p>
          <p className="text-gray-500">
            Are you sure you want to remove it from cart?
          </p>
        </div>

        <div className="flex flex-wrap gap-4  justify-center">
          <Button
            variant="outline"
            className="w-20 hover:bg-red-600 border-none hover:text-white shadow-xl"
            onClick={handleRemoveItem}
          >
            Yes
          </Button>
          <Button onClick={handleCancel} className="w-20">
            No
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RemoveItem;
