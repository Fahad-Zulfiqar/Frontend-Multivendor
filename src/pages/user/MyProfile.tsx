import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { logout } from "@/store/slices/authSlice";
import { ROUTES } from "@/constants/routes";
import ChangePasswordModal from "@/components/modals/ChangePassword";
import ChangeUserProfile from "@/components/modals/ChangeUserProfile";
import CreateShopModal from "@/components/modals/CreateShopModal";
import {
  Gem,
  KeyRound,
  LayoutDashboard,
  NotepadText,
  User,
} from "lucide-react";
import MyOrders from "../../components/user/MyOrders";

//  Helper

const capitalize = (str: string) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

// ── Main Component

const MyProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCreateShopModal, setShowCreateShopModal] = useState(false);

  const { userInfo } = useSelector(
    (state: RootState) => state.persistedState.auth,
  );

  const userName = useMemo(() => userInfo?.user.name ?? "", [userInfo]);
  const userRole = userInfo?.user.role; // "admin" | "vendor" | "user"

  const handleLogout = () => {
    dispatch(logout(null));
    navigate(ROUTES.HOME);
  };

  // Role-based nav link — same logic as UserDropDown
  const renderRoleBasedLink = () => {
    if (userRole === "admin") {
      return (
        <button
          onClick={() => navigate(ROUTES.ADMIN_DASHBOARD)}
          className="w-full text-left px-5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-black transition-colors cursor-pointer"
        >
          {/* Admin Dashboard */}
          <span className="flex items-center space-x-8">
            <LayoutDashboard />
            <span>Admin Dashboard</span>
          </span>
        </button>
      );
    }

    if (userRole === "vendor") {
      return (
        <button
          onClick={() => navigate(ROUTES.VENDOR_DASHBOARD)}
          className="w-full text-left px-5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-black transition-colors cursor-pointer"
        >
          <span className="flex items-center space-x-8">
            <LayoutDashboard />
            <span>Vendor Dashboard</span>
          </span>
        </button>
      );
    }

    // Default — regular user sees "Become a Seller"
    return (
      <button
        onClick={() => setShowCreateShopModal(true)}
        className="w-full text-left px-5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-black transition-colors cursor-pointer"
      >
        <span className="flex items-center     space-x-8">
          <Gem />
          <span>Become a Seller</span>
        </span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
        {/* ── Sidebar ── */}
        <aside className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-[#DEDEDE] shadow-sm p-4 sticky top-8 flex flex-col gap-4">
            {/* Avatar + Name */}
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-white text-4xl font-zeroBold shrink-0">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <p className="text-base font-zeroBold truncate">
                  {capitalize(userName) || "User"}
                </p>
                <p className="text-sm text-gray-400 transition-colors text-left pb-0.5">
                  {userInfo.user.email}
                </p>
              </div>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-0.5">
              <button
                onClick={() => setShowProfileModal(true)}
                className="w-full text-left px-5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-black transition-colors cursor-pointer"
              >
                <span className="flex items-center     space-x-8">
                  <User />
                  <span>Edit Profile</span>
                </span>
              </button>
              {/* Change Password */}
              <button
                onClick={() => setShowPasswordModal(true)}
                className="w-full text-left px-5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-black transition-colors cursor-pointer"
              >
                <span className="flex items-center     space-x-8">
                  <KeyRound />
                  <span>Change Password</span>
                </span>
              </button>

              {/* My Orders */}
              <button
                onClick={() => navigate(ROUTES.USER_PROFILE)}
                className="w-full text-left px-5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-black transition-colors cursor-pointer"
              >
                <span className="flex items-center     space-x-8">
                  <NotepadText />
                  <span>My Orders</span>
                </span>
              </button>

              {/* Role-based: Admin Dashboard / Vendor Dashboard / Become a Seller */}
              {renderRoleBasedLink()}
            </nav>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="mt-auto w-full py-2 rounded-xl border border-[#ED5E5E] text-sm font-semibold text-[#ED5E5E] hover:bg-red-50 transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>
        </aside>

        {/* ── Main Panel ── */}
        <main className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-[#DEDEDE] shadow-sm p-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-2xl font-zeroBold">My Orders</h2>
                <p className="text-sm text-gray-400 mt-0.5">
                  Track and manage your recent purchases
                </p>
              </div>
            </div>

            {/* Order List */}
            <div>
              <MyOrders />
            </div>
          </div>
        </main>
      </div>

      {/* ── Modals ── */}
      {showPasswordModal && (
        <ChangePasswordModal
          onOpen={showPasswordModal}
          onClose={() => setShowPasswordModal(false)}
        />
      )}
      {showProfileModal && (
        <ChangeUserProfile
          onOpen={showProfileModal}
          onClose={() => setShowProfileModal(false)}
        />
      )}
      {showCreateShopModal && (
        <CreateShopModal
          onOpen={showCreateShopModal}
          onClose={() => setShowCreateShopModal(false)}
        />
      )}
    </div>
  );
};

export default MyProfile;
