import { type PropsWithChildren } from "react";
import { ToastContainer } from "react-toastify";
import { useTokenRefresh } from "@/hooks/useTokenRefresh";

function App({ children }: PropsWithChildren) {
  useTokenRefresh();
  return (
    <div
      className={`
        relative text-sm font-normal`}
    >
      {children}
      <ToastContainer />
    </div>
  );
}

export default App;
