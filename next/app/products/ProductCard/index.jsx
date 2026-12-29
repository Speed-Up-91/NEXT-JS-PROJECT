import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function ProductCard({ title, price, image, id }) {
  return (
    <Link href={`products/${id}`} >
      <div>
        <div className="w-75 p-4 m-2 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all flex flex-col justify-between gap-3">
          <div className="w-full h-55 flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
            <Image
              src={image}
              alt={title}
              width={200}
              height={200}
              className="object-contain hover:scale-105 transition-transform"
            />
          </div>
          <h2 className="text-lg font-bold text-gray-800">{title}</h2>
          <p className="text-xl font-bold text-cyan-600">{price}$</p>
          <button className="w-full flex items-center justify-center h-11.25 bg-cyan-500 text-white font-bold rounded-xl hover:bg-cyan-600 active:scale-95 transition-all">
            <span>Add To Cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
}
