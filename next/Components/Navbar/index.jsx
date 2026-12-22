import React from 'react'
import { FiLogIn } from "react-icons/fi";

export default function Navbar() {
  return (
    <nav className='flex w-full bg-cyan-300 justify-content-around px-4' >
      <h1 className='mx-2'>DigiMall</h1>
      <ul className='flex' >
        <li>Contact</li>
        <li>Abuot</li>
        <li>Login</li>
      </ul>

    </nav>
  )  
}
