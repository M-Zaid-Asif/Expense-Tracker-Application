import { Link } from "react-router-dom";
import "./Dashboard.css";

const PieChartTable = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-full mt-3 sm:mt-0 h-[260px] md:w-[48%] flex justfiy-center flex-col">
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Expense</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Food</td>
            <td>300</td>
          </tr>
          <tr>
            <td>Rent</td>
            <td>300</td>
          </tr>
          <tr>
            <td>Travel</td>
            <td>300</td>
          </tr>
          <tr>
            <td>Bills</td>
            <td>300</td>
          </tr>
          <tr>
            <td>Other</td>
            <td>300</td>
          </tr>
        </tbody>
      </table>
      <Link
        className="text-blue-600 text-center  cursor-pointer hover:text-blue-800"
        to="/transactions"
      >
        View All Transactions &rarr;
      </Link>
    </div>
  );
};

export default PieChartTable;
