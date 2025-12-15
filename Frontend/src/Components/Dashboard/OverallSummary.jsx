import { FaWallet, FaArrowDown, FaArrowUp } from "react-icons/fa";

const Summary = () => {
  return (
    <section className="flex flex-col justify-center gap-5 p-3 w-[95%] mx-auto mb-3 sm:flex-row lg:w-[50%]">
      <article className="gap-1 flex flex-row sm:flex- items-center rounded-md justify-center bg-white shadow-md sm:w-55 sm:h-25">
        <div className="flex items-center gap-1 my-2">
          <FaWallet className="text-xl text-gray-800" />
          <h3 className="text-xl font-semibold">Balance: </h3>
        </div>
        <p className="mt-1">340000</p>
      </article>
      <article className="bg-white gap-1 flex flex-row items-center rounded-md justify-center shadow-md sm:w-50 sm:h-25">
        <div className="flex items-center gap-1 my-2">
          <FaArrowUp className="text-xl text-gray-800" />
          <h3 className="text-xl font-semibold">Expense: </h3>
        </div>
        <p className="mt-1">340000</p>
      </article>
      <article className="bg-white gap-1 flex flex-row items-center rounded-md justify-center  shadow-md sm:w-50 sm:h-25">
        <div className="mr-2 sm:mr-0 flex items-center gap-1 my-2">
          <FaArrowDown className="text-xl text-gray-800" />
          <h3 className="text-xl font-semibold">Income:</h3>
        </div>
        <p className="mt-1">340000</p>
      </article>
    </section>
  );
};

export default Summary;
