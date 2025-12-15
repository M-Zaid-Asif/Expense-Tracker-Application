import "./Dashboard.css";
import { Link } from "react-router-dom";

const RecentTransaction = () => {
  return (
   <section className="flex flex-col bg-white shadow-md rounded-lg justify-center gap-5 p-3 sm:w-[80%] lg:w-[50%] mx-auto mb-3">
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Food</td>
              <td>300</td>
              <td>02 Aug</td>
            </tr>
            <tr>
              <td>Rent</td>
              <td>300</td>
              <td>02 Aug</td>
            </tr>
            <tr>
              <td>Travel</td>
              <td>300</td>
              <td>02 Aug</td>
            </tr>
            <tr>
              <td>Bills</td>
              <td>300</td>
              <td>02 Aug</td>
            </tr>
            <tr>
              <td>Other</td>
              <td>300</td>
              <td>02 Aug</td>
            </tr>
          </tbody>
        </table>
        <Link className="text-blue-600 text-center  cursor-pointer hover:text-blue-800" to="/transactions">
          View All Transactions &rarr;
        </Link>
      </section>
  )
}

export default RecentTransaction