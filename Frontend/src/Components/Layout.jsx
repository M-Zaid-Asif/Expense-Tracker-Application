import { Outlet } from "react-router-dom";
import Header from "./ConstantComponents/Header";

const Layout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
