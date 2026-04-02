import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Props {
  onOpen: boolean;
  onClose: () => void;
  logoutUser: () => void;
}

const LogoutModal = ({ onOpen, onClose, logoutUser }: Props) => {
  return (
    <Dialog open={onOpen} onOpenChange={onClose}>
      <DialogContent
        onPointerDownOutside={(e) => e.preventDefault()}
        className="max-w-md [&>button]:cursor-pointer"
      >
        <div className="space-y-6 text-center py-4">
          <h2 className="text-lg font-semibold text-black">Confirm Logout</h2>
          <p className="text-gray-600">Are you sure you want to logout?</p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button
            onClick={() => onClose()}
            variant="outline"
            className="w-30 border-gray-300 cursor-pointer"
          >
            No
          </Button>
          <Button
            onClick={logoutUser}
            className="w-30  text-white cursor-pointer"
          >
            Yes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LogoutModal;
