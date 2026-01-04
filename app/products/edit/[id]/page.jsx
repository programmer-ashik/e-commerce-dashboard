"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import { MOCK_PRODUCTS } from "@/app/mockData/productsData";

/* ---------------- Validation ---------------- */
const validationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  price: Yup.number().required("Price is required"),
  quantity: Yup.number().required("Quantity is required"),
});

/* ---------------- Page ---------------- */
export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  /* Load product */
  useEffect(() => {
    const found = MOCK_PRODUCTS.find((p) => p.id === id);
    if (found) {
      setProduct(found);
      setImagePreview(found.image);
    }
  }, [id]);

  if (!product) {
    return <p className='p-6'>Product not found</p>;
  }

  return (
    <div className='p-6  text-primery space-y-4'>
      <div className='box-shadow p-4'>
        <h1 className='text-2xl font-bold mb-1'>Edit Product</h1>
        <p className='text-sm opacity-70 mb-6'>
          Update product information and preview changes instantly
        </p>
      </div>
      <Formik
        enableReinitialize
        initialValues={{
          title: product.name,
          description: product.description || "",
          price: product.price,
          quantity: product.stock,
          status: product.status,
          category: product.category || "",
          imageFile: null,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Updated product:", values);
          router.push("/products");
        }}
      >
        {({ values, handleChange, setFieldValue, errors, touched }) => (
          <Form className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            {/* ================= LEFT FORM ================= */}
            <div className='lg:col-span-2 bg-card rounded-xl p-6 space-y-4 box-shadow'>
              {/* Image Upload */}
              <div>
                <label className='block font-medium mb-1'>Product Image</label>
                <input
                  type='file'
                  accept='image/*'
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setFieldValue("imageFile", file);
                    setImagePreview(
                      file ? URL.createObjectURL(file) : imagePreview
                    );
                  }}
                />
              </div>

              {/* Title */}
              <div>
                <label className='block font-medium'>Title</label>
                <input
                  name='title'
                  value={values.title}
                  onChange={handleChange}
                  className='input'
                />
                {touched.title && errors.title && (
                  <p className='text-red-500 text-sm'>{errors.title}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className='block font-medium'>Description</label>
                <textarea
                  name='description'
                  rows={3}
                  value={values.description}
                  onChange={handleChange}
                  className='input'
                />
              </div>

              {/* Price & Quantity */}
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block font-medium'>Price</label>
                  <input
                    type='number'
                    name='price'
                    value={values.price}
                    onChange={handleChange}
                    className='input'
                  />
                </div>

                <div>
                  <label className='block font-medium'>Quantity</label>
                  <input
                    type='number'
                    name='quantity'
                    value={values.quantity}
                    onChange={handleChange}
                    className='input'
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <label className='block font-medium'>Status</label>
                <select
                  name='status'
                  value={values.status}
                  onChange={handleChange}
                  className='input'
                >
                  <option>In Stock</option>
                  <option>Low Stock</option>
                  <option>Out of Stock</option>
                </select>
              </div>

              {/* Actions */}
              <div className='flex justify-end gap-3 pt-4'>
                <button
                  type='button'
                  onClick={() => router.back()}
                  className='btn-primary'
                >
                  Cancel
                </button>
                <button type='submit' className='btn-primary'>
                  Save Changes
                </button>
              </div>
            </div>

            {/* ================= RIGHT PREVIEW ================= */}
            <div className='bg-card rounded-xl p-6 sticky top-6 box-shadow'>
              <h3 className='font-semibold mb-4'>Live Preview</h3>

              <div className='h-40 rounded-lg overflow-hidden bg-muted flex items-center justify-center mb-4'>
                {imagePreview ? (
                  <Image
                    src={imagePreview}
                    alt='preview'
                    width={400}
                    height={300}
                    className='object-cover w-full h-full'
                  />
                ) : (
                  <span className='opacity-50'>No Image</span>
                )}
              </div>

              <h4 className='font-bold text-lg'>
                {values.title || "Product title missing"}
              </h4>

              <p className='text-sm opacity-70 mb-2'>
                {values.category || "Category missing"}
              </p>

              <p className='text-xl font-bold mb-2'>
                {values.price ? `৳ ${values.price}` : "Price missing"}
              </p>

              <div className='flex flex-wrap gap-2 text-sm'>
                <span className='badge bg-background dark:bg-background border border-gray-300 dark:border-gray-600'>
                  {values.quantity
                    ? `Qty: ${values.quantity}`
                    : "Quantity missing"}
                </span>
                <span className='badge bg-background dark:bg-background border border-gray-300 dark:border-gray-600'>
                  {values.status}
                </span>
              </div>

              <p className='text-sm opacity-70 mt-4'>
                {values.description || "Description not added"}
              </p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
