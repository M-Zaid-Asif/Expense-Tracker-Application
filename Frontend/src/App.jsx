import { Routes, Route } from "react-router-dom";
import SignUp from "./Components/SignInComponents/SignUp";
import SignIn from "./Components/SignInComponents/SignIn";
import DashBoard from "./Components/Dashboard/Dashboard";
import AddTransaction from "./Components/AddTransaction/AddTransaction";
import Transaction from "./Components/Transactions/Transaction";
import Profile from "./Components/Profile/Profile";
import Layout from "./Components/Layout";
import "./App.css";

function App() {
  return (
    <>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<DashBoard />} />
          <Route path="addEntry" element={<AddTransaction />} />
          <Route path="transactions" element={<Transaction />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
