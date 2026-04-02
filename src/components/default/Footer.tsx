const Footer = () => {
  return (
    <footer className="mt-10 bg-black text-white">
      <div className="max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Newsletter */}
          <div className="text-left">
            <h2 className="mb-3 text-lg font-bold">Be the first to know</h2>
            <p className="mt-4 text-[13px] leading-6 text-white/70">
              Sign up to stay in the loop about the hottest deals, coolest new
              products, and exclusive sales events.
            </p>

            <form
              action="#"
              method="POST"
              className="mt-6 flex w-full max-w-md"
            >
              <div className="flex-1">
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email Address"
                  className="h-12 w-full border border-white/20 bg-white px-4 text-black placeholder-gray-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="h-12 shrink-0 bg-white px-5 text-sm font-semibold text-black transition-all duration-200 hover:bg-gray-200 cursor-pointer"
              >
                Sign Up
              </button>
            </form>
          </div>

          {/* Support */}
          <div className="text-left">
            <h2 className="mb-3 text-lg font-bold">Support</h2>
            <ul className="space-y-2 text-[14px] text-white/70">
              <li>Gaddafi Stadium</li>
              <li>exclusive@gmail.com</li>
              <li>+88015-88888-9999</li>
            </ul>
          </div>

          {/* Account */}
          <div className="text-left">
            <h2 className="mb-3 text-lg font-bold">Account</h2>
            <ul className="space-y-2 text-[14px] text-white/70">
              <li>My Account</li>
              <li>Login / Register</li>
              <li>Cart</li>
              <li>Shop</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="text-left">
            <h2 className="mb-3 text-lg font-bold">Quick Link</h2>
            <ul className="space-y-2 text-[14px] text-white/70">
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
              <li>FAQ</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <hr className="my-6 border-white/10" />

        <p className="text-center text-sm text-white/50">
          © {new Date().getFullYear()}. Ecommerce-site All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
