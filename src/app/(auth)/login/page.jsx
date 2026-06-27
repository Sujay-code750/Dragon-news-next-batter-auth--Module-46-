"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors }} = useForm();

  const [isShowPassword, setIsShowPassword] = useState(false);
  
  // console.log(errors, "errors");

  const handleLoginFunction = async (data) => {
    // console.log(data);

    const { data:res , error } = await authClient.signIn.email({
    email: data.email, // required
    password: data.password, // required
    rememberMe: true,
    callbackURL: "/",
});

  console.log(res, error, "all components.")

  };

  return (
    <div className="bg-stone-100">
      <div className="container mx-auto flex justify-center items-center h-[80vh]">
        <div className="p-10 bg-white rounded-md w-120">
          <h2 className="text-2xl font-bold pb-5 border-b border-gray-200 text-center">
            Login your account
          </h2>

          <form className="mt-5" onSubmit={handleSubmit(handleLoginFunction)}>
            <fieldset className="fieldset space-y-2 relative">
              <label className="label font-bold">Email</label>
              <input type="email" className="input w-full" placeholder="Email"  {...register("email")}/>
              <label className="label font-bold">Password</label>
              <input
                type={ isShowPassword ? "text" : "password"}
                className="input w-full"
                placeholder="Password"
                 {...register("password", {required: "password field is Required."})}
              />
              <span className="text-2xl absolute top-[130px] right-2 cursor-pointer" onClick={() => setIsShowPassword(!isShowPassword)}>
                { isShowPassword ? <FaEye></FaEye> : <FaEyeSlash />}
              </span>
            
            {errors.password && <p className="text-red-600">{errors.password.message}</p>}
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
          </form>

          <p className="font-semibold text-stone-500 text-center text-sm mt-4">
            Don't Have An Account?{""}
            <Link href={"/register"} className="text-red-600">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
