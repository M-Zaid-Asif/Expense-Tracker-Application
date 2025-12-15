import Summary from "../Dashboard/OverallSummary";
import { FaBars, FaTimes } from "react-icons/fa";

const Transaction = () => {
  return (
    <>
      <div className="flex flex-row items-start">
        <button>
 <FaBars className="mt-4 mx-4 cursor-pointer" />
        </button>
       
        <div className="flex w-[100%]">
          <aside className="w-[230px] px-2 border my-2 absolute md:relative h-[95vh] hidden">
            <div className="flex justify-between">
              <h2 className="font-semibold text-xl">Sort By:</h2>
              <button className="hover:bg-gray-300 h-auto">
                <FaTimes className="cursor-pointer " />
              </button>
            </div>
            <div>
              <form className="flex flex-col gap-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="from-date">From:</label>
                  <input type="date" id="from-date" name="from-date" />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="to-date">To:</label>
                  <input type="date" id="to-date" name="to-date" />
                </div>
                <div className="categories">
                  <h3>Select Category</h3>
                  <div className="grid grid-cols-2">
                    <div className="flex flex-row gap-1">
                      <label htmlfor="food">Food</label>
                      <input type="checkbox" name="food" id="food" />
                    </div>
                    <div className="flex flex-row gap-1">
                      <label htmlFor="rent">Rent</label>
                      <input type="checkbox" name="rent" id="rent" />
                    </div>
                    <div className="flex flex-row gap-1">
                      <label htmlFor="travel">Travel</label>
                      <input type="checkbox" name="travel" id="travel" />
                    </div>
                    <div className="flex flex-row gap-1">
                      <label htmlFor="bill">Bill</label>
                      <input type="checkbox" name="bill" id="bill" />
                    </div>
                    <div className="flex flex-row gap-1">
                      <label htmlFor="others">Others</label>
                      <input type="checkbox" name="others" id="others" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex flex-col">
                    <label for="category">Choose Type</label>
                    <select name="category" id="category" required>
                      <option value="all">All</option>
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </div>
                </div>
                <input
                  type="submit"
                  value="Apply Filters"
                  className="bg-sky-600 hover:bg-sky-700 cursor-pointer font-semibold text-white mt-2"
                />

                <input
                  type="button"
                  value="Reset Filters"
                  className="bg-red-600 hover:bg-red-700 cursor-pointer font-semibold text-white"
                />
              </form>
            </div>
          </aside>
          <div className="w-[80%] ml-3">
            <h2 className="text-2xl font-bold my-2">Transactions</h2>
            <Summary />
          </div>
        </div>
      </div>
    </>
  );
};

export default Transaction;
