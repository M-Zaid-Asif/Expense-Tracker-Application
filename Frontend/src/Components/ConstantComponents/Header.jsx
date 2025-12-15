import icon from "../../assets/logo.png";
import dashBoard from "../../assets/dashboard.png";
import addIcon from "../../assets/addIcon.png";
import profile from "../../assets/profile.png";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header className="border flex py-2 px-1 items-center bg-gray-700 gap-6 w-[100%] xl:mx-auto">
        <div className="flex flex-row gap-2 items-center">
          <img
            src={icon}
            alt="icon"
            className="[width:40px] [height:40px] filter invert"
          />
          <h2 className="text-xl font-bold text-white">Expense Tracker</h2>
        </div>
        <nav className="sm:block hidden">
          <ul className="flex flex-row gap-5 items-center px-1 mt-1">
            <li>
              <Link
                to="/"
                className="text-white hover:text-violet-300 cursor-pointer font-semibold"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/addEntry"
                className="text-white hover:text-violet-300 cursor-pointer font-semibold"
              >
                Add Transaction
              </Link>
            </li>
            <li>
              <Link
                to="/transactions"
                className="text-white hover:text-violet-300 cursor-pointer font-semibold"
              >
                Transactions
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="text-white hover:text-violet-300 cursor-pointer font-semibold"
              >
                Profile
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <nav className="sm:hidden block fixed bottom-0 w-[100%] border bg-white border-white border-t-gray-300">
        <ul className="flex flex-row justify-between items-center px-3 mt-1">
          <li className="flex flex-col items-center justify-center hover:cursor-pointer react">
            <Link
              to="/"
              className="flex flex-col items-center text-black hover:text-violet-500"
            >
              <img
                src={dashBoard}
                alt="Dashboard"
                className="w-[30px] h-[30px]"
              />
              <span>Dashboard</span>
            </Link>
          </li>
          <li className="flex flex-col items-center justify-center hover:cursor-pointer">
            <Link
              to="/addEntry"
              className="flex flex-col items-center text-black hover:text-violet-500"
            >
              <img src={addIcon} alt="Add" className="w-[30px] h-[30px]" />
              <span>Add</span>
            </Link>
          </li>
          <li className="flex flex-col items-center justify-center hover:cursor-pointer">
            <Link
              to="/transactions"
              className="flex flex-col items-center text-black hover:text-violet-500"
            >
              <img
                src={icon}
                alt="Transactions"
                className="w-[30px] h-[30px]"
              />
              <span>Transactions</span>
            </Link>
          </li>
          <li className="flex flex-col items-center justify-center hover:cursor-pointer">
            <Link
              to="/profile"
              className="flex flex-col items-center text-black hover:text-violet-500"
            >
              <img src={profile} alt="Profile" className="w-[30px] h-[30px]" />
              <span>Profile</span>
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Header;
