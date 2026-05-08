import logo from "../assets/icons/floraicon.png";
import { Search, ShoppingBag, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full h-24 flex items-center justify-between px-10 bg-transparent text-gray-300">
      <div className="flex items-center">
        <div className="w-14 h-14 pt-36 flex items-center justify-center">
          <img src={logo} alt="logo" className="scale-[2.5]" />
        </div>

        <h1 className="-ml-7 text-3xl font-bold tracking-tight">FloraVision.</h1>
      </div>

      {/* Center: Navigation */}
      <ul className="hidden md:flex items-center gap-10 text-2xl font-medium font-indie">
        <li className="cursor-pointer hover:text-green-300 transition">Home</li>
        <li className="cursor-pointer hover:text-green-300 transition flex items-center gap-1">
          Plants Type <span className="text-xs">▼</span>
        </li>
        <li className="cursor-pointer hover:text-green-300 transition">More</li>
        <li className="cursor-pointer hover:text-green-300 transition">
          Contact
        </li>
      </ul>

      {/* Right: Actions */}
      <div className="flex items-center gap-6">
        <Search className="w-6 h-6 cursor-pointer hover:text-green-300 transition" />
        <ShoppingBag className="w-6 h-6 cursor-pointer hover:text-green-300 transition" />
        <Menu className="w-7 h-7 cursor-pointer hover:text-green-300 transition" />
      </div>
    </nav>
  );
};

export default Navbar;
