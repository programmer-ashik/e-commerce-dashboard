'use client';
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import Image from "next/image";
import { Lock, Mail } from "@mui/icons-material"
import { HiEyeOff } from "react-icons/hi"
import { FaEye } from "react-icons/fa6"

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  // Validation Schema for Login
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email address").required("Required"),
    password: Yup.string().required("Password is required"),
  });

  const formik = useFormik({
    initialValues: { email: "", password: "", rememberMe: false },
    validationSchema,
    onSubmit: (values) => {
      console.log("Login attempt:", values);
      alert("Logging in...");
    },
  });

  return (
    <div className='flex min-h-screen bg-white'>
      {/* Left Side: Form Content */}
      <div className='flex flex-col justify-center w-full px-8 py-12 lg:w-1/2 md:px-24'>
        <div className='max-w-md mx-auto w-full'>
          <div className='mb-10 text-center lg:text-left'>
            <h2 className='text-4xl font-extrabold text-gray-900 tracking-tight mb-3'>
              Welcome back
            </h2>
            <p className='text-gray-500'>
              Please enter your details to sign in.
            </p>
          </div>

          {/* Google Sign In */}
          <button className='flex items-center justify-center w-full px-4 py-2.5 mb-6 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200'>
            <Image
              src='https://www.svgrepo.com/show/355037/google.svg'
              className='w-5 h-5 mr-3'
              alt='Google'
              width={800}
              height={800}
            />
            <span className='text-sm font-bold text-gray-700'>
              Sign in with Google
            </span>
          </button>

          <div className='relative flex items-center mb-8'>
            <div className='flex-grow border-t border-gray-200'></div>
            <span className='flex-shrink mx-4 text-gray-400 text-xs font-medium uppercase tracking-widest'>
              or email
            </span>
            <div className='flex-grow border-t border-gray-200'></div>
          </div>

          <form onSubmit={formik.handleSubmit} className='space-y-5'>
            {/* Email Field */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-1'>
                Email
              </label>
              <div className='relative'>
                <span className='absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400'>
                  <Mail size={18} />
                </span>
                <input
                  name='email'
                  type='email'
                  placeholder='name@company.com'
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all ${
                    formik.touched.email && formik.errors.email
                      ? "border-red-500 ring-red-100"
                      : "border-gray-300 ring-blue-500"
                  }`}
                  {...formik.getFieldProps("email")}
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <p className='mt-1 text-xs font-medium text-red-500'>
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className='block text-sm font-semibold text-gray-700 mb-1'>
                Password
              </label>
              <div className='relative'>
                <span className='absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400'>
                  <Lock size={18} />
                </span>
                <input
                  name='password'
                  type={showPassword ? "text" : "password"}
                  placeholder='••••••••'
                  className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all ${
                    formik.touched.password && formik.errors.password
                      ? "border-red-500 ring-red-100"
                      : "border-gray-300 ring-blue-500"
                  }`}
                  {...formik.getFieldProps("password")}
                />
                <button
                  type='button'
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <HiEyeOff size={20} /> : <FaEye size={20} />}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className='mt-1 text-xs font-medium text-red-500'>
                  {formik.errors.password}
                </p>
              )}
            </div>

            <div className='flex items-center justify-between py-2'>
              <label className='flex items-center space-x-2 cursor-pointer'>
                <input
                  type='checkbox'
                  className='w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500'
                  {...formik.getFieldProps("rememberMe")}
                />
                <span className='text-sm font-medium text-gray-600'>
                  Remember me
                </span>
              </label>
              <a
                href='#'
                className='text-sm font-bold text-blue-600 hover:text-blue-700'
              >
                Forgot password?
              </a>
            </div>

            <button
              type='submit'
              className='w-full py-3.5 px-4 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-[0.98] transition-all'
            >
              Sign in
            </button>
          </form>

          <p className='mt-10 text-center text-sm text-gray-600'>
            {" Don't have an account?"}
            <a href='#' className='font-bold text-blue-600 hover:underline'>
              Sign up for free
            </a>
          </p>
        </div>
      </div>

      {/* Right Side: Image/Design */}
      <div className='hidden lg:flex lg:w-1/2 bg-blue-600 items-center justify-center relative overflow-hidden'>
        {/* Decorative Circles */}
        <div className='absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-500 rounded-full opacity-50'></div>
        <div className='absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-700 rounded-full opacity-50'></div>

        <div className='relative z-10 px-20'>
          <Image
            src='https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
            alt='Productivity'
            className='rounded-3xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500'
            width={400}
            height={400}
          />
          <div className='mt-12 text-white text-center'>
            <h3 className='text-2xl font-bold'>
              {
                "Efficiency is doing things right; effectiveness is doing theright things."
              }
            </h3>
            <p className='mt-4 text-blue-100'>— Peter Drucker</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
