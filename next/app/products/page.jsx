'use client'
import React, { useEffect, useState } from 'react'
import Loading from './Loading';
import ProductCard from './ProductCard';

export default function Products() {
    const [products, setProducts] = useState();
    useEffect(() => {
        (async () => {
            const res = await fetch('https://dummyjson.com/products');
            const data = await res.json();
            setProducts(data?.products);
        })();
    },[])
    if(!products) return <Loading />;
    const items = products?.map((item) => (
        <ProductCard title={item?.title} price={item?.price} image={item?.images[0]} id={item?.id} />
    ));
  return (
    <div className='flex flex-wrap'>
        {items}
    </div>
  )
}
