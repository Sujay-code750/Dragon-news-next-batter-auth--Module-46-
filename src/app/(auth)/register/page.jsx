"use client";
import { authClient } from '@/lib/auth-client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const RegisterPage = () => {
  const { register, handleSubmit, formState: { errors }} = useForm();

    const [isShowPassword, setIsShowPassword] = useState(false);
  
  // console.log(errors, "errors");

  const handleRegisterFunction = async (data) => {
    // console.log(data);

    const {email, name, photo, password} = data;
    console.log(name, photo, "all components");

    const {data: res, error} = await authClient.signUp.email({
      name: name, // required
    email: email, // required
    password: password, // required
    image: photo,
    callbackURL: "/",
    });
    console.log(res, error);

    if(error){
      alert(error.message);
    }
    if(res){
      alert("Signup sucessfully......");
    }

  };

  return (
    <div className="bg-stone-100">
      <div className="container mx-auto flex justify-center items-center py-20">
        <div className="p-10 bg-white rounded-md w-120">
          <h2 className="text-2xl font-bold pb-5 border-b border-gray-200 text-center">
            Register your account
          </h2>

          <form className="mt-5" onSubmit={handleSubmit(handleRegisterFunction)}>
            <fieldset className="fieldset space-y-2 relative">
              <label className="label font-bold">Your Name</label>
              <input type="text" className="input w-full" placeholder="Enter your name"  {...register("name")}/>
              <label className="label font-bold">Photo URL</label>
              <input type="url" className="input w-full" placeholder="Enter Your Photo URL"  {...register("photo")}/>
              <label className="label font-bold">Email</label>
              <input type="email" className="input w-full" placeholder="Email"  {...register("email")}/>
              <label className="label font-bold">Password</label>
              <input
                type={isShowPassword ? "text" : "password"}
                className="input w-full"
                placeholder="Password"
                 {...register("password", {required: "password field is Required."})}
              />
              <span className="text-2xl absolute top-[305px] right-2 cursor-pointer" onClick={() => setIsShowPassword(!isShowPassword)}>
                              { isShowPassword ? <FaEye></FaEye> : <FaEyeSlash />}
                            </span>

            
            {errors.password && <p className="text-red-600">{errors.password.message}</p>}
              <button className="btn btn-neutral mt-4">Register</button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;