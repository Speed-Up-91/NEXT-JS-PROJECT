import Image from "next/image";
import React from "react";

export default function ProductCard({ title, price, image, id }) {
  return (
    <div>
      <div className="w-[300px] p-3 m-2 border border-red-500 rounded-2xl pe-auto flex-col flex justify-content-between">
        <Image src={image} alt={title} width={200} height={200} />
        <h2>{title}</h2>
        <p>{price}$</p>
        <button className="flex flex-col align-items-center justify-content-center h-[40px] bg-red-500 rounded-2xl"><span>Add To Cart</span></button>
      </div>
    </div>
  );
}
