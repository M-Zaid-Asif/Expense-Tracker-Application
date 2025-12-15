import { FaChartPie, FaListAlt } from "react-icons/fa";
import SpendingPieChart from "./PieChart";
import Summary from "./OverallSummary";
import PieChartTable from "./PieChartTable";
import { Link } from "react-router-dom";
import RecentTransaction from "./RecentTransaction";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <>
      <h2 className="text-2xl font-bold my-2 text-center">DashBoard</h2>
      <Summary />

      <section className="flex justify-center w-[95%] p-3 sm:w-80 bg-gray-700 hover:bg-gray-800 rounded-lg shadow-md mt-5 mb-8 py-2 mx-auto">
        <Link
          className="text-white font-semibold hover:cursor-pointer text-center hover:text-gray-300"
          to="/addEntry"
        >
          Want to add New Transaction &rarr;
        </Link>
      </section>

      <div className="flex flex-row justify-center gap-2 items-center">
        <FaChartPie />
        <h2 className="text-lg font-semibold text-center">
          Spending Breakdown
        </h2>
      </div>

      <section className="flex flex-col md:flex-row sm:items-center sm:w-[80%] sm:justify-center mx-auto gap-2 lg:w-[50%]">
        <div className="bg-white flex justify-center sm:items-center sm:mx-auto md:w-[48%] p-4 rounded-lg shadow-md w-full h-[260px]">
          <SpendingPieChart />
        </div>
        <PieChartTable />
      </section>

      <div className="flex flex-row justify-center my-4 gap-2 items-center">
        <FaListAlt />
        <h2 className="text-lg font-semibold text-center">
          Recent Transactions
        </h2>
      </div>
      <RecentTransaction />
    </>
  );
};

export default Dashboard;
