import { NavLink  } from "react-router";

function Header({ cartCount }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <h1 className="text-2xl font-bold">
          TechShop
        </h1>

        <div className="flex items-center gap-6">

          <nav className="hidden gap-6 md:flex">
            < NavLink   to="/"
             end
        className={({ isActive }) =>
          isActive
            ? "font-bold text-blue-600"
            : "text-gray-600 hover:text-blue-500"
        }
            >
              Home
            </ NavLink  >

            < NavLink  to='/about'
             end
        className={({ isActive }) =>
          isActive
            ? "font-bold text-blue-600"
            : "text-gray-600 hover:text-blue-500"
        }
             >
              About
            </ NavLink  >
            < NavLink  to='/dashboard'
             end
        className={({ isActive }) =>
          isActive
            ? "font-bold text-blue-600"
            : "text-gray-600 hover:text-blue-500"
        }
             >
              Dashboard
            </ NavLink  >
          </nav>

          <div className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white">
            Cart: {cartCount}
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;