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
import { useState } from "react";
import { toast } from "react-toastify";
import { useUpdateProfileMutation } from "@/store/api/userApi";

interface Props {
  onOpen: boolean;
  onClose: () => void;
}

const ChangeUserProfile = ({ onOpen, onClose }: Props) => {
  const [newName, setnewName] = useState("");
  const [newEmail, setNewEmail] = useState("");

  const [updateProfile] = useUpdateProfileMutation();
  const handleSubmit = async (data: { name: string; email: string }) => {
    try {
      await updateProfile(data).unwrap();

      toast.success("Successfully updated profile");
      onClose();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Dialog open={onOpen} onOpenChange={onClose}>
      <DialogContent
        onPointerDownOutside={(e) => e.preventDefault()}
        className="max-w-md [&>button]:cursor-pointer"
      >
        <DialogHeader>
          <DialogTitle>Update Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Old Password */}
          <div className="space-y-2">
            <Label htmlFor="new-name">Name</Label>
            <div className="relative">
              <Input
                id="new-name"
                type={"text"}
                value={newName}
                onChange={(e) => setnewName(e.target.value)}
                placeholder="Enter new name"
              />
            </div>
          </div>

          {/* New Password */}
          <div className="space-y-2">
            <Label htmlFor="new-email">Email</Label>
            <div className="relative">
              <Input
                id="new-email"
                type={"email"}
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Enter new email"
              />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-3">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            onClick={() =>
              handleSubmit({
                name: newName,
                email: newEmail,
              })
            }
          >
            Change
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ChangeUserProfile;
