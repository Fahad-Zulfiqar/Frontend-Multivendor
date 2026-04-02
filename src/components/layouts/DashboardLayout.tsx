import { type PropsWithChildren } from "react";
import Sidebar from "../dashboard/Sidebar";
import Header from "../dashboard/Header";
import Footer from "../dashboard/Footer";
import "@mantine/core/styles.css";
import "mantine-datatable/styles.css";

import { MantineProvider } from "@mantine/core";
const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <MantineProvider>
      <div className="relative">
        <div className=" text-black  min-h-screen">
          <Sidebar />
          <div className="ml-60">
            <Header />
            <div className="p-6 bg-white ">
              {children}
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </MantineProvider>
  );
};

export default DashboardLayout;
