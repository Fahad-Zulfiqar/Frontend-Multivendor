import { ROUTES } from "@/constants/routes";
import { useProfileQuery } from "@/store/api/userApi";
import { logout } from "@/store/slices/authSlice";
import { AppDispatch } from "@/store/store";
import getMenuItems from "@/components/dashboard/components/getMenuItems";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import LogoutModal from "../modals/LogoutModal";

const Sidebar = () => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { data: profileData } = useProfileQuery({});
  const userRole = profileData?.data?.role;
  const menuItems = getMenuItems(userRole);

  const handleConfirmLogout = () => {
    dispatch(logout(null));
    setShowLogoutModal(false);
    navigate(ROUTES.HOME);
  };
  return (
    <>
      <aside className="fixed top-0 left-0 z-50 h-screen w-60 border-r border-[#ececec] bg-white flex flex-col">
        {/* Logo */}
        <div className="h-17 flex items-center justify-center shadow-sm px-4 py-3">
          <NavLink to="/" className="flex items-center justify-center">
            <img
              src="https://cdn.shopify.com/s/files/1/0722/8106/3702/files/logo_x320.png?v=1676901766"
              alt="logo"
              className="h-9 object-contain"
            />
          </NavLink>
        </div>

        {/* Menu */}
        <div className="flex-1  px-2 py-6">
          <nav className="flex flex-col  gap-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center  px-5  gap-2 rounded-md  py-2.5 text-base font-zeroLight transition-all duration-200 ${
                      isActive
                        ? "bg-linear-to-r to-[#292828] from-[#000000] text-white shadow-sm"
                        : "text-[#4b5563] hover:bg-[#f7f7fb]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={20}
                        className={isActive ? "text-white" : "text-[#6b7280]"}
                      />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Logout Button */}
        <div className="px-2 pb-4">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex w-full items-center px-5  gap-2 rounded-md bg-linear-to-r to-[#292828] from-[#000000] py-2.5 text-base font-medium text-white transition hover:bg-[#111] cursor-pointer"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* logout modal */}
      <LogoutModal
        onOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        logoutUser={handleConfirmLogout}
      />
    </>
  );
};

export default Sidebar;
