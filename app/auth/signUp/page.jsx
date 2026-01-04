"use client";
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import Image from "next/image";
import { HiEyeOff } from "react-icons/hi";
import { FaEye } from "react-icons/fa6";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  // Validation Schema
  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full name is required"),
    email: Yup.string().email("Invalid email address").required("Required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Required"),
  });

  const formik = useFormik({
    initialValues: { fullName: "", email: "", password: "" },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form Data", values);
      alert("Sign up successful!");
    },
  });

  return (
    <div className='flex min-h-screen bg-background dark:bg-background'>
      {/* Left Side: Form */}
      <div className='flex flex-col justify-center w-full px-8 py-12 lg:w-1/2 md:px-24'>
        <div className='max-w-md mx-auto w-full'>
          <h2 className='text-3xl font-bold text-primery dark:text-primery mb-2'>
            Create an account
          </h2>
          <p className='text-gray-500 mb-8'>Start your 30-day free trial.</p>

          {/* Google Sign Up Button */}
          <button className='flex items-center justify-center w-full px-4 py-2 mb-6 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'>
            <Image
              src='https://www.svgrepo.com/show/355037/google.svg'
              className='w-5 h-5 mr-2'
              alt='Google'
              width={800}
              height={800}
            />
            <span className='text-sm font-semibold text-primery dark:text-primery'>
              Sign up with Google
            </span>
          </button>

          <div className='relative flex items-center mb-6'>
            <div className='flex-grow border-t border-gray-300'></div>
            <span className='flex-shrink mx-4 text-gray-400 text-sm'>OR</span>
            <div className='flex-grow border-t border-gray-300'></div>
          </div>

          <form onSubmit={formik.handleSubmit} className='space-y-4'>
            {/* Name Field */}
            <div>
              <label className='block text-sm font-medium text-primery dark:text-primery'>
                Full Name
              </label>
              <input
                name='fullName'
                type='text'
                className={`w-full p-3 mt-1 border rounded-lg focus:ring-2 outline-none ${
                  formik.touched.fullName && formik.errors.fullName
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                {...formik.getFieldProps("fullName")}
              />
              {formik.touched.fullName && formik.errors.fullName && (
                <p className='mt-1 text-xs text-red-500'>
                  {formik.errors.fullName}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className='block text-sm font-medium text-primery dark:text-primery'>
                Email Address
              </label>
              <input
                name='email'
                type='email'
                className={`w-full p-3 mt-1 border rounded-lg focus:ring-2 outline-none ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email && (
                <p className='mt-1 text-xs text-red-500'>
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className='relative'>
              <label className='block text-sm font-medium text-primery dark:text-primery'>
                Password
              </label>
              <input
                name='password'
                type={showPassword ? "text" : "password"}
                className={`w-full p-3 mt-1 border rounded-lg focus:ring-2 outline-none ${
                  formik.touched.password && formik.errors.password
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                {...formik.getFieldProps("password")}
              />
              <button
                type='button'
                className='absolute right-3 top-10 text-gray-500'
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <HiEyeOff size={20} /> : <FaEye size={20} />}
              </button>
              {formik.touched.password && formik.errors.password && (
                <p className='mt-1 text-xs text-red-500'>
                  {formik.errors.password}
                </p>
              )}
            </div>

            <div className='flex items-center justify-between'>
              <a
                href='#'
                className='text-sm font-semibold text-blue-600 hover:underline'
              >
                Forgot password?
              </a>
            </div>

            <button
              type='submit'
              className='w-full py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors'
            >
              Create account
            </button>
          </form>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className='hidden lg:block lg:w-1/2'>
        <Image
          src='https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80'
          alt='Office space'
          className='object-cover w-full h-full'
          width={800}
          height={800}
        />
      </div>
    </div>
  );
};

export default SignUpPage;
