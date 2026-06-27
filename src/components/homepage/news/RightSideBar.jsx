"use client";

import { authClient } from '@/lib/auth-client';
import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSideBar = () => {

    const handleGoogleSignIn = async () =>{
         const data = await authClient.signIn.social({
    provider: "google",
  })};

    const handleGithubSignIn = async () =>{
           const data = await authClient.signIn.social({
        provider: "github"
    })};

    return (
        <div>
            <h2 className="font-bold text-xl text-[#808080] py-4">
                        Login With
                      </h2>
                      <div className="flex flex-col gap-3">
                        <button className="btn w-full text-blue-500 border border-blue-500 bg-white" onClick={handleGoogleSignIn}>
                            <FaGoogle />
                            <h2>Login With Google</h2>
                        </button>
                        <button className="btn w-full bg-white border border-black" onClick={handleGithubSignIn}>
                            <FaGithub />
                            <h2>Login With GitHub</h2>
                        </button>
                      </div>
        </div>
    );
};

export default RightSideBar;