import { Link } from "react-router-dom";

const SignUp = () => {
  return (
    <main className="border border-gray-300 rounded-lg flex flex-col gap-3 w-[80%] sm:w-[60%] md:w-[600px] shadow-md mx-auto mt-10 p-5">
      <h2 className="text-2xl font-bold">Sign Up</h2>
      <form className="flex flex-col gap-3">
        <div className="flex flex-col">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            className="border border-gray-400 p-1 rounded-md focus:outline-1 focus:outline-gray-600"
            pattern="^[a-zA-Z0-9_]{3,16}$"
            title="Username should be 3–16 characters and contain only letters, numbers, or underscores"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="border border-gray-400 p-1 rounded-md focus:outline-1 focus:outline-gray-600"
            pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
            title="Enter a valid email address"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            className="border border-gray-400 p-1 rounded-md focus:outline-1 focus:outline-gray-600"
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$"
            title="Password must be at least 8 characters long and include uppercase, lowercase, a number, and a special character"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            className="border border-gray-400 p-1 rounded-md focus:outline-1 focus:outline-gray-600"
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$"
            title="Password must be at least 8 characters long and include uppercase, lowercase, a number, and a special character"
            required
          />
        </div>
        <input
          type="submit"
          value="Submit"
          className="border rounded-md bg-sky-500 hover:cursor-pointer hover:bg-sky-600 text-white font-semibold p-1"
        />
      </form>
      <p className="text-center">
        Already have an account ?{" "}
        <Link className="text-blue-700 cursor-pointer" to="/signin">
          Sign In
        </Link>
      </p>
    </main>
  );
};

export default SignUp;
