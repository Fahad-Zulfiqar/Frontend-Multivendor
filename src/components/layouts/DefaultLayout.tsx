import { type PropsWithChildren, Suspense } from "react";
import App from "@/App";
import Footer from "../default/Footer";
import Header from "../default/Header";
import { useLocation } from "react-router-dom";
import "@mantine/core/styles.css";
import "mantine-datatable/styles.css";

import { MantineProvider } from "@mantine/core";

const DefaultLayout = ({ children }: PropsWithChildren) => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <MantineProvider>
      <App>
        {/* main content */}
        <div>
          <div
            className={`${isHome ? "absolute top-0 left-0 right-0 z-50" : ""} px-9 py-3 text-white ${
              !isHome ? "bg-black" : "bg-transparent"
            }`}
          >
            <Header />
          </div>
          <Suspense>
            <div>{children}</div>
          </Suspense>
          <div className="px-9 py-3 bg-black text-white">
            <Footer />
          </div>
        </div>
      </App>
    </MantineProvider>
  );
};

export default DefaultLayout;
