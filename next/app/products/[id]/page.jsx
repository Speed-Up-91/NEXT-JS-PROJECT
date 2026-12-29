"use client";
import notify from "@/Utils/notify";
import React, { useEffect, useState } from "react";
import Loading from "./Loading";

export default function ProductDetails({ params }) {
  const [product,setProduct] = useState()
  useEffect(() => {
    (async () => {
      try {
        const { id } = await params;
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data)
      } catch (error) {
        notify("error", error);
      }
    })();
  }, []);

  if(!product) return <Loading />

  return (
    <div className="w-full max-w-7xl mx-auto p-6 mt-10">

      <div className="flex flex-col md:flex-row items-start gap-10 bg-white p-6 rounded-2xl shadow-lg">
        <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50 rounded-2xl p-6">
          <img
            src={product?.images[0]}
            alt={product.title}
            className="w-full max-w-112.5 h-87.5 object-contain"
          />
        </div>
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <h1 className="text-3xl font-bold text-gray-800">
            {product?.title}
          </h1>
          <p className="text-gray-500 leading-8">
            {product?.description}
          </p>
          <p className="text-3xl font-bold text-cyan-600">
            {product?.price}$
          </p>
          <button className="w-full md:w-60 h-12 bg-cyan-500 text-white font-bold rounded-xl hover:bg-cyan-600 active:scale-95 transition-all">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
