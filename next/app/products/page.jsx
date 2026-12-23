"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Skeleton from "./Skeleton";
import notify from "@/Utils/notify";

export default function Products() {
  const [products, setProducts] = useState();
  useEffect(() => {
    try {
      (async () => {
        const res = await fetch("https://dummyjson.com/products?limit=194");
        const data = await res.json();
        setProducts(data?.products);
      })();
    } catch (error) {
      if (error == "Failed to load resource: net::ERR_CONNECTION_RESET") {
        notify("error", "Conecton Error");
      }else{
        notify("error",error)
      }
    }
  }, []);
  if (!products) return <Skeleton />;
  const items = products?.map((item) => (
    <ProductCard
      title={item?.title}
      price={item?.price}
      image={item?.images[0]}
      id={item?.id}
    />
  ));
  return <div className="flex justify-around flex-wrap">{items}</div>;
}
