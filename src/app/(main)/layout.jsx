import BrakingNews from "@/components/shered/BrakingNews";
import Header from "@/components/shered/Header";
import Navbar from "@/components/shered/Navbar";
import React from "react";

const MainLayout = ({ children }) => {
  return (
    <div>
      <Header></Header>
      <BrakingNews></BrakingNews>
      <Navbar></Navbar>
      {children}
    </div>
  );
};

export default MainLayout;
