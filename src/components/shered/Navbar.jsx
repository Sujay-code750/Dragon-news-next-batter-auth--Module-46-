"use client";

import Image from "next/image";
import React from "react";
import userAvaterLogo from "@/assets/user.png";
import NavLink from "./NavLink";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  console.log(user, "user");

  return (
    <div className="py-5">
      <div className="container mx-auto flex justify-between items-center">
        <div></div>
        <ul className="flex justify-center items-center gap-5">
          <li>
            <NavLink href={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink href={"/about"}>About</NavLink>
          </li>
          <li>
            <NavLink href={"/career"}>Career</NavLink>
          </li>
        </ul>

        {isPending ? (
          <span className="loading loading-spinner loading-lg"></span>
        ) : user ? (
          <div className="flex justify-center items-center gap-4">
            <h2>Hello, {user.name}</h2>
            <Image
              src={userAvaterLogo}
              alt="User Image"
              width={50}
              height={50}
            ></Image>
            <button className="btn bg-gray-900 text-white font-semibold px-8" onClick={ async() => await authClient.signOut()}>
              LogOut
            </button>
          </div>
        ) : (
          <button className="btn bg-gray-900 text-white font-semibold px-8">
              <Link href={"/login"}>Login</Link>
            </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
