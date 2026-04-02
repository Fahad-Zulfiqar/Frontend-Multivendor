import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

const Header = () => {
  const Auth = useSelector(
    (state: RootState) => state.persistedState.auth.userInfo,
  );

  return (
    <header>
      <div className="relative bg-white text-black flex w-full h-17   shadow-sm">
        <div className=" flex justify-between items-center w-full px-4">
          {/* heading */}
          <div>
            <h2 className="text-xl font-zeroBold">
              Welcome back {Auth.user.name}
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Track and manage your store
            </p>
          </div>
          {/* user name */}

          <div className=" flex items-center space-x-2 px-2 py-1 ">
            <span className="w-10 h-10 rounded-full p-1 font-zeroBold text-xl flex justify-center items-center text-white  bg-black">
              {Auth.user.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className=" text-sm  font-zeroBold truncate  text-black  ">
                {Auth.user.name.charAt(0).toUpperCase() +
                  Auth.user.name.slice(1)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
