import "./AddTransaction.css";

const AddTransaction = () => {
  return (
    <section className="py-3 mt-4 w-[95%] md:w-[50%] mx-auto px-5 rounded-lg bg-white shadow-md mb-4">
      <h2 className="text-2xl font-bold my-2">Add Transaction</h2>
      <form className="flex flex-col gap-2 w-[95%] justify-center items-center">
        <div className="flex flex-col gap-2 justify-start w-[90%]">
          <p>Transaction Type </p>
          <div className="flex flex-row gap-4">
            <div className="flex flex-row gap-1">
              <label htmlFor="expense">Expense</label>
              <input type="radio" name="type" id="expense" required />
            </div>
            <div className="flex flex-row gap-1">
              <label htmlFor="income">Income</label>
              <input type="radio" name="type" id="income" required />
            </div>
          </div>
        </div>
        <div className="flex flex-col w-[90%]">
          <label htmlFor="amount">Amount</label>
          <input type="text" name="amount" id="amount" required></input>
        </div>
        <div className="flex flex-col w-[90%]">
          <label for="category">Choose a category</label>
          <select name="category" id="category" required>
            <option value="">--Please choose an option--</option>
            <option value="Food">Food</option>
            <option value="Rent">Rent</option>
            <option value="Bill">Bill</option>
            <option value="Travel">Travel</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="flex flex-col w-[90%]">
          <label htmlFor="date">Date</label>
          <input type="date" name="date" id="date" required />
        </div>
        <div className="flex flex-col w-[90%]">
          <label htmlFor="description">Description</label>
          <input
            type="description"
            name="description"
            id="description"
            required
          />
        </div>
        <input
          type="submit"
          value="Save Transaction"
          className="bg-gray-700 hover:bg-gray-800 cursor-pointer w-[90%] mt-2 font-semibold text-white py-2"
        />
        <button className="bg-red-500 border border-red-500 hover:bg-red-600 cursor-pointer w-[90%] mt-1 mb-2 font-semibold text-white py-0.5 rounded-md outline-none">
          Reset Form
        </button>
      </form>
    </section>
  );
};

export default AddTransaction;
