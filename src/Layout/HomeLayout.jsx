import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer/Footer";
import Loading from "../Components/Loading/Loading";

const HomeLayout = () => {
  const { state } = useNavigation();

  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <main className="lg:w-7xl mx-auto">
        {state == "loading" ? <Loading /> : <Outlet></Outlet>}
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;
