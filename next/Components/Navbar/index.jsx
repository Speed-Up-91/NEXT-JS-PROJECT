import Link from "next/link";
import React from "react";
import { FaShoppingCart } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="flex fixed items-center justify-between w-full h-16 top-0 left-0 backdrop-blur-md shadow-md px-8 z-50">
      <h1 className="text-2xl font-bold text-cyan-600 cursor-pointer">
        <Link href={'/'} >DigiMall</Link>
      </h1>
      <ul className="flex items-center gap-8 text-gray-700 font-medium">
        <li className="cursor-pointer hover:text-cyan-600 duration-300">
          Contact
        </li>
        <li className="cursor-pointer hover:text-cyan-600 duration-300">
          About
        </li>
        <li className="cursor-pointer hover:text-cyan-600 duration-300">
          <Link href={'/products'} >All Products</Link>
        </li>
        <li className="cursor-pointer hover:text-cyan-600 duration-300">
          About
        </li>
        <li className="cursor-pointer bg-red-500 text-white px-4 py-3 rounded-lg hover:bg-red-600 transition">
          <FaShoppingCart />
        </li>
        <li className="cursor-pointer bg-cyan-500 text-white px-5 py-2 rounded-lg hover:bg-cyan-600 transition">
          <Link href={'/login'} >Login</Link>
        </li>
      </ul>
    </nav>
  );
}
