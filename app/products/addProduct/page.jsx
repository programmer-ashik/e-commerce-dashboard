"use client";
import React, { useRef, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import { IconButton } from "@mui/material";
import { CloudUpload, Visibility, Delete } from "@mui/icons-material";
import ImageModal from "@/app/share/Modal/ImageViewModal";

/* ---------------- Validation ---------------- */
const validationSchema = Yup.object({
  title: Yup.string().required("Required"),
  price: Yup.number().required("Required"),
  quantity: Yup.number().required("Required"),
});

/* ---------------- Initial Values ---------------- */
const initialValues = {
  title: "",
  description: "",
  price: "",
  offer: "",
  status: "In Stock",
  quantity: "",
  productSerial: "",
  category: "",
  subcategory: "",
  refundPolicy: "",
  images: [],
};

export default function AddProductPage() {
  const fileInputRef = useRef(null);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const handleFiles = (files, setFieldValue, currentImages) => {
    const newFiles = Array.from(files);
    const newPreviews = newFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      url: URL.createObjectURL(file),
      file: file,
    }));
    setImagePreviews([...imagePreviews, ...newPreviews]);
    setFieldValue("images", [...currentImages, ...newFiles]);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e, setFieldValue, currentImages) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files, setFieldValue, currentImages);
    }
  };

  const removeImage = (id, setFieldValue, currentImages) => {
    const filteredPreviews = imagePreviews.filter((img) => img.id !== id);
    const deletedIndex = imagePreviews.findIndex((img) => img.id === id);
    setImagePreviews(filteredPreviews);
    const updatedFiles = [...currentImages];
    updatedFiles.splice(deletedIndex, 1);
    setFieldValue("images", updatedFiles);
  };

  const handleViewImage = (url) => {
    setSelectedImage(url);
    setOpenView(true);
  };

  return (
    <div className='bg-background dark:bg-background text-primery p-6 rounded-md shadow-md'>
      <h1 className='text-xl font-bold mb-1'>Add New Product</h1>
      <p className='text-sm text-gray-500 mb-6'>
        Fill the form and preview your product in real-time
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => console.log(values)}
      >
        {({ values, handleChange, errors, touched, setFieldValue }) => (
          <Form className='grid grid-cols-1 md:grid-cols-12 gap-6'>
            {/* ================= LEFT FORM ================= */}
            <div className='md:col-span-7 bg-background dark:bg-background rounded-xl p-6 shadow-[0_4px_5px_rgba(0,0,.3,0.5)]'>
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={(e) => handleDrop(e, setFieldValue, values.images)}
                onClick={() => fileInputRef.current.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
                  dragActive
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/10"
                    : "border-gray-300 dark:border-gray-700 hover:border-blue-400"
                }`}
              >
                <input
                  hidden
                  multiple
                  type='file'
                  ref={fileInputRef}
                  accept='image/*'
                  onChange={(e) =>
                    handleFiles(e.target.files, setFieldValue, values.images)
                  }
                />
                <CloudUpload
                  sx={{
                    fontSize: 48,
                    color: dragActive ? "#3b82f6" : "#9ca3af",
                    mb: 2,
                  }}
                />
                <p className='font-semibold text-lg'>
                  Drop images here or click to upload
                </p>
                <p className='text-sm text-gray-500 mt-1'>
                  Upload up to 5 images (PNG, JPG, WEBP)
                </p>
              </div>

              {imagePreviews.length > 0 && (
                <div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mt-4'>
                  {imagePreviews.map((img) => (
                    <div
                      key={img.id}
                      className='group relative aspect-square rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm'
                    >
                      <Image
                        src={img.url}
                        width={100}
                        height={100}
                        alt='upload'
                        className='w-full h-full object-cover transition-transform group-hover:scale-110'
                      />
                      <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2'>
                        <IconButton
                          size='small'
                          sx={{
                            color: "white",
                            bgcolor: "rgba(255,255,255,0.2)",
                            "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewImage(img.url);
                          }}
                        >
                          <Visibility fontSize='small' />
                        </IconButton>
                        <IconButton
                          size='small'
                          sx={{
                            color: "#ef4444",
                            bgcolor: "rgba(255,255,255,0.2)",
                            "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            removeImage(img.id, setFieldValue, values.images);
                          }}
                        >
                          <Delete fontSize='small' />
                        </IconButton>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6'>
                <Input
                  label='Product Title'
                  name='title'
                  value={values.title}
                  onChange={handleChange}
                  error={touched.title && errors.title}
                />

                {/* FIXED CATEGORY SELECT */}
                <Select
                  label='Category'
                  name='category'
                  value={values.category}
                  onChange={handleChange}
                >
                  <option value=''>Select Category</option>
                  <option value='Electronics'>Electronics</option>
                  <option value='Fashion'>Fashion</option>
                  <option value='Home & Garden'>Home & Garden</option>
                </Select>

                <Input
                  label='Price'
                  name='price'
                  type='number'
                  value={values.price}
                  onChange={handleChange}
                  error={touched.price && errors.price}
                />
                <Input
                  label='Offer (%)'
                  name='offer'
                  type='number'
                  value={values.offer}
                  onChange={handleChange}
                />
                <Input
                  label='Quantity'
                  name='quantity'
                  type='number'
                  value={values.quantity}
                  onChange={handleChange}
                  error={touched.quantity && errors.quantity}
                />
                <Input
                  label='Serial'
                  name='productSerial'
                  value={values.productSerial}
                  onChange={handleChange}
                />

                <Select
                  label='Status'
                  name='status'
                  value={values.status}
                  onChange={handleChange}
                >
                  <option>In Stock</option>
                  <option>Low Stock</option>
                  <option>Out of Stock</option>
                </Select>
              </div>

              <Textarea
                label='Description'
                name='description'
                value={values.description}
                onChange={handleChange}
              />
              <Textarea
                label='Refund Policy'
                name='refundPolicy'
                value={values.refundPolicy}
                onChange={handleChange}
              />
              <button type='submit' className='btn-primary'>
                Add Product
              </button>
            </div>

            {/* ================= PREVIEW ================= */}
            <div className='md:col-span-5 sticky top-6 h-fit bg-background dark:bg-background rounded-xl p-6 shadow-[0_4px_5px_rgba(0,0,.3,0.4)]'>
              <h2 className='font-semibold mb-3'>Product Preview</h2>
              <div className='h-44 rounded-lg flex items-center justify-center overflow-hidden mb-3 shadow-[0_4px_5px_rgba(0,0,.3,0.5)]'>
                {imagePreviews.length > 0 ? (
                  <Image
                    src={imagePreviews[0].url}
                    alt='preview'
                    width={400}
                    height={200}
                    className='object-cover w-full h-full'
                  />
                ) : (
                  <span className='text-xs text-gray-500'>Image not added</span>
                )}
              </div>
              <h3 className='font-bold mt-6'>
                {values.title || "Product title missing"}
              </h3>
              <p className='text-sm text-gray-500'>
                {values.category || "Category missing"}
              </p>
              <p className='text-lg font-bold mt-2'>
                {values.price ? `৳ ${values.price}` : "Price missing"}
              </p>
              <div className='flex flex-wrap gap-2 mt-3'>
                <Badge
                  text={
                    values.quantity
                      ? `Qty: ${values.quantity}`
                      : "Quantity missing"
                  }
                  active={!!values.quantity}
                />
                <Badge text={values.status} active />
                {values.offer && <Badge text={`-${values.offer}%`} active />}
              </div>
              <p className='text-sm text-gray-500 mt-4'>
                {values.description || "Description not added"}
              </p>
            </div>
          </Form>
        )}
      </Formik>

      <ImageModal
        isOpen={openView}
        onClose={() => setOpenView(false)}
        imageUrl={selectedImage}
        altText='Product Full View'
      />
    </div>
  );
}

/* ================= Reusable Components ================= */
const Input = ({ label, error, ...props }) => (
  <div className='flex flex-col'>
    <label className='text-sm mb-1'>{label}</label>
    <input
      {...props}
      className='border bg-background dark:bg-background rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
    />
    {error && <span className='text-xs text-red-500'>{error}</span>}
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div className='flex flex-col mt-4'>
    <label className='text-sm mb-1'>{label}</label>
    <textarea
      {...props}
      rows={3}
      className='border rounded-lg bg-background dark:bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
    />
  </div>
);

const Select = ({ label, children, ...props }) => (
  <div className='flex flex-col'>
    <label className='text-sm mb-1'>{label}</label>
    <select
      {...props}
      className=' relative border rounded-lg bg-background dark:bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
    >
      <div className=' absolute top-[200px] right-20 mt-40'>{children}</div>
    </select>
  </div>
);

const Badge = ({ text, active }) => (
  <span
    className={`px-3 py-1 rounded-full text-xs ${
      active
        ? "bg-primary/10 text-primary"
        : "bg-gray-100 dark:bg-gray-700 text-gray-400"
    }`}
  >
    {text}
  </span>
);
