import { NavLink, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { IoSearchOutline, IoCartOutline } from "react-icons/io5";
import Cart from "./Cart";
import { useEffect, useRef, useState } from "react";
import { ROUTES } from "@/constants/routes";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { ChevronDown } from "lucide-react";
import UserDropDown from "../modals/UserDropDown";
import CreateShopModal from "@/components/modals/CreateShopModal";
import Search from "./Search";
import AnimatedNavLink from "./AnimatedNavLink";
import { logout } from "@/store/slices/authSlice";
import LogoutModal from "../modals/LogoutModal";

const Header = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [showCreateShopModal, setShowCreateShopModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };
  const state = useSelector((state: RootState) => state.persistedState);
  const user = state.auth?.userInfo?.user.name;
  const cart = state?.cart?.cartItem;

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (isCartOpen || isSearchOpen) {
      document.documentElement.classList.add("overflow-hidden");
    } else {
      document.documentElement.classList.remove("overflow-hidden");
    }
  }, [isCartOpen, isSearchOpen]);

  const subMenuCategories = [
    {
      title: "Best Seller",
      items: [
        { label: "Luna", to: "/product/1" },
        { label: "Ignite", to: "/product/2" },
        { label: "Carbon", to: "/product/37" },
        { label: "Revoltt", to: "/product/17" },
      ],
    },
    {
      title: "Newly Launched",
      items: [
        { label: "J-10", to: "/product/59" },
        { label: "Evo", to: "/product/58" },
        { label: "Vibe", to: "/product/57" },
        { label: "Crystal", to: "/product/56" },
      ],
    },
    {
      title: "Luxury Collection",
      items: [
        { label: "Arcade 800", to: "/product/52" },
        { label: "Arcade 900", to: "/product/54" },
        { label: "Quantum", to: "/product/41" },
        { label: "Vogue", to: "/product/21" },
      ],
    },
  ];

  const handleOpenLogoutModal = () => {
    setShowLogoutModal(true);
    setUserDropdown(false);
  };

  const handleConfirmLogout = () => {
    dispatch(logout(null));
    setUserDropdown(false);
    setShowLogoutModal(false);
    navigate(ROUTES.HOME);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedInsideUser = dropdownRef.current?.contains(target);

      if (!clickedInsideUser) setUserDropdown(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <>
      <header>
        {/* Added px-4 for mobile spacing */}
        <ul className="flex justify-between h-11.5 items-center text-[16px] py-2 lg:px-0 lg:space-x-1.5 xl:space-x-8">
          {/* Hamburger Menu - Visible only on < 1024px */}
          <li className="lg:hidden">
            <button
            //  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </li>

          {/* Logo - Order changes on mobile if needed, usually stays start */}
          <li>
            <NavLink to={ROUTES.HOME}>
              <img
                src="https://zerolifestyle.co/cdn/shop/files/zero-lifestyle-logo_5b9310b8-4d88-410b-84d0-b1f7fada86b2.webp?v=1683120623&width=100&height=25"
                alt="logo"
              />
            </NavLink>
          </li>

          {/* Nav Links - Hidden on < 1024px, shown on lg+ */}
          <li className="hidden lg:flex items-center gap-9 ">
            <AnimatedNavLink to={ROUTES.HOME}>Home</AnimatedNavLink>
            <div className="group relative">
              <AnimatedNavLink to={ROUTES.PRODUCTS}>Products</AnimatedNavLink>
              <div className="absolute  hidden group-hover:block w-165 mx-auto -ml-20 h-6 top-full z-50  pointer-events-auto" />

              {/* SUB‑MENU */}
              <ul
                className="absolute w-165 mx-auto hidden group-hover:block mt-6 z-50 -ml-20 p-4 bg-white rounded-sm shadow-lg  text-black  
    "
              >
                {/* Sub‑menu items */}
                <div className="flex  gap-20   w-140 mx-auto text-black ">
                  {subMenuCategories.map((category) => (
                    <div key={category.title}>
                      <h3 className="font-zeroBold text-xs text-[#282828] mb-4 uppercase">
                        {category.title}
                      </h3>
                      {category.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className="block text-[15px] hover:text-gray-500 py-0.5"
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </div>
                  ))}
                </div>
              </ul>
            </div>
            <AnimatedNavLink to={`${ROUTES.CATEGORY}/smart-watches`}>
              Smart Watches
            </AnimatedNavLink>
            <AnimatedNavLink to={`${ROUTES.CATEGORY}/earbuds`}>
              Zero Earbuds
            </AnimatedNavLink>
            <AnimatedNavLink to={`${ROUTES.CATEGORY}/headphones`}>
              Headphones
            </AnimatedNavLink>
            <AnimatedNavLink to={ROUTES.CONTACT}>Contact</AnimatedNavLink>
          </li>

          {/* Actions - Search, Cart, User */}
          <li className="flex items-center gap-3">
            <button onClick={toggleSearch} className="cursor-pointer">
              <IoSearchOutline size={25} />
            </button>
            <NavLink
              // to={ROUTES.CART}
              to={"/"}
              className="flex items-center cursor-pointer"
            >
              <div className="relative" onClick={toggleCart}>
                <IoCartOutline size={25} />
                {cart?.length > 0 && (
                  <span className="absolute left-3 -bottom-1 bg-white text-black rounded-full mb-4 px-1.5 text-sm">
                    {cart.reduce((a, c) => a + c.data.quantity, 0)}
                  </span>
                )}
              </div>
            </NavLink>

            {/* User Login - Hidden on < 1024px to match Image 2 mobile layout */}
            <div>
              {state.auth.userInfo ? (
                <div ref={dropdownRef} className="relative">
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => setUserDropdown(!userDropdown)}
                  >
                    <p className="text-white max-w-40 truncate">
                      {user.charAt(0).toUpperCase() + user.slice(1)}
                    </p>
                    <ChevronDown
                      className={`text-white transition-all ${userDropdown && "rotate-180"}`}
                    />
                  </div>
                  {userDropdown && (
                    <UserDropDown
                      onClose={() => setUserDropdown(false)}
                      userName={user}
                      onBecomeSeller={() => {
                        setShowCreateShopModal(true);
                        setUserDropdown(false);
                      }}
                      onLogoutClick={handleOpenLogoutModal}
                    />
                  )}
                </div>
              ) : (
                <NavLink to={ROUTES.SIGN_IN}>
                  <FaUser />
                </NavLink>
              )}
            </div>
          </li>
        </ul>
      </header>

      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black opacity-25 z-40 transition-opacity duration-300 overflow-hidden"
          onClick={() => setIsCartOpen(false)}
        />
      )}
      {isSearchOpen && (
        <div
          className="fixed inset-0 bg-black opacity-25 z-40 transition-opacity duration-300"
          onClick={() => setIsSearchOpen(false)}
        />
      )}

      {isSearchOpen && (
        <Search onClose={() => setIsSearchOpen(false)} isOpen={isSearchOpen} />
      )}

      {isCartOpen && (
        <Cart onClose={() => setIsCartOpen(false)} isOpen={isCartOpen} />
      )}

      {/* Modal */}
      {showCreateShopModal && (
        <CreateShopModal
          onOpen={showCreateShopModal}
          onClose={() => setShowCreateShopModal(false)}
        />
      )}

      {/* logout modal */}
      <LogoutModal
        onOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        logoutUser={handleConfirmLogout}
      />
    </>
  );
};

export default Header;
