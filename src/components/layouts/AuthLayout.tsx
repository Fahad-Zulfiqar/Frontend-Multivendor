import type { PropsWithChildren } from "react";
import { ToastContainer } from "react-toastify";
const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className="flex min-h-screen justify-center items-center lightBackgroundImage  px-4 py-10">
      <section className=" min-w-full rounded-[10px]  px-4 py-10  sm:min-w-130 sm:px-8">
        {children}
      </section>
      <ToastContainer />
    </main>
  );
};

export default AuthLayout;
