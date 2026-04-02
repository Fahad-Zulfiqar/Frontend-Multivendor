import { Gem, LayoutDashboard, LogOut, User } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

interface Props {
  onClose: () => void;
  userName: string;
  onBecomeSeller: () => void;
  onLogoutClick: () => void;
}

const UserDropDown = ({
  onClose,
  userName,
  onBecomeSeller,
  onLogoutClick,
}: Props) => {
  const { userInfo } = useSelector(
    (state: RootState) => state.persistedState.auth,
  );

  const handleBecomeSeller = () => {
    onBecomeSeller();
  };

  return (
    <>
      <div
        className="absolute -right-1 top-11 z-50 bg-white rounded-md shadow-xl py-4"
        style={{
          width: "250px",
          border: "1px solid #EDEDED",
        }}
      >
        {/* Profile Header */}
        <div className="flex items-center justify-between border-none px-4">
          <div className="flex flex-wrap overflow-hidden items-center space-x-3 pb-1.5">
            <span className="w-10 h-10 rounded-full p-1 font-zeroBold text-2xl flex justify-center items-center bg-black">
              {userName.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="text-sm font-zeroBold truncate text-black">
                {userName.charAt(0).toUpperCase() + userName.slice(1)}
              </p>
              <p className="text-sm font-zeroLight truncate text-gray-500">
                {userInfo.user.email}
              </p>
            </div>
          </div>
        </div>

        <hr className="my-2 border-gray-200" />

        {/* Menu Options */}
        <div className="space-y-0.5 px-4">
          <Link
            to={ROUTES.USER_PROFILE}
            onClick={() => onClose()}
            className="w-full h-11 flex items-center justify-between px-2 rounded-xl text-black hover:bg-primaryColor/20"
          >
            <span className="flex items-center rounded-lg text-sm font-medium text-gray-600 hover:text-black transition-colors space-x-5">
              <User />
              <span>View Profile</span>
            </span>
          </Link>

          {userInfo?.user.role === "admin" ? (
            <Link
              to={ROUTES.ADMIN_DASHBOARD}
              onClick={() => onClose()}
              className="w-full h-11 flex font-zeroLight hover:font-zeroBold items-center justify-between px-2 py-1 rounded-xl text-black"
            >
              <span className="flex items-center rounded-lg text-sm font-medium text-gray-600 hover:text-black transition-colors space-x-5">
                <LayoutDashboard />
                <span>Admin Dashboard</span>
              </span>
            </Link>
          ) : userInfo?.user.role === "vendor" ? (
            <Link
              to={ROUTES.VENDOR_DASHBOARD}
              onClick={() => onClose()}
              className="w-full h-11 flex font-zeroLight hover:font-zeroBold items-center justify-between px-2 py-1 rounded-xl text-black"
            >
              <span className="flex items-center rounded-lg text-sm font-medium text-gray-600 hover:text-black transition-colors space-x-5">
                <LayoutDashboard />
                <span>Vendor Dashboard</span>
              </span>
            </Link>
          ) : (
            <button
              onClick={handleBecomeSeller}
              className="w-full h-11 flex font-zeroLight hover:font-zeroBold items-center justify-between px-2 py-1 rounded-xl text-black cursor-pointer"
            >
              <span className="flex items-center rounded-lg text-sm font-medium text-gray-600 hover:text-black transition-colors space-x-5">
                <Gem />
                <span>Become Seller</span>
              </span>
            </button>
          )}
        </div>

        <hr className="my-2 border-gray-200" />

        {/* Logout Button */}
        <div className="px-4">
          <button
            onClick={onLogoutClick}
            className="w-full h-11 flex items-center justify-between px-3 py-1 cursor-pointer rounded-xl"
          >
            <span className="flex items-center rounded-lg text-sm font-medium text-gray-600 hover:text-[#ED5E5E] transition-colors space-x-5">
              <LogOut />
              <span>Logout</span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
};

export default UserDropDown;
