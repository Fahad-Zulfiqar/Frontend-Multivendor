import { useEffect } from "react";
import { useRefreshTokenMutation } from "@/store/api/userApi";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "@/store/slices/authSlice";
import { RootState } from "@/store/store";

export const useTokenRefresh = () => {
  const dispatch = useDispatch();
  const [refreshToken] = useRefreshTokenMutation();

  const userInfo = useSelector(
    (state: RootState) => state.persistedState.auth.userInfo,
  );

  useEffect(() => {
    if (!userInfo?.refreshToken) {
      return;
    }

    // Set interval to refresh token every 1 hour (3600000 ms)
    const interval = setInterval(
      async () => {
        try {
          console.log("🔄 Refreshing access token...");

          const res = await refreshToken({
            refreshToken: userInfo.refreshToken,
          }).unwrap();

          // Update auth state with new tokens
          dispatch(setCredentials(res));
          console.log("✅ Access token refreshed successfully");
        } catch (error) {
          console.error("❌ Token refresh failed:", error);
        }
      },
      24 * 60 * 60 * 1000,
    ); // 1 hour in milliseconds

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, [userInfo, refreshToken, dispatch]);
};
