import { useRouter } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

export default function Cart() {
  const { cart } = useSelector();
  const route = useRouter()
  if(!localStorage.getItem('token')){
    route.push('/login')
  }
  const items = cart.map((item) => {
    (async () => {
      try {
        const res = await fetch('')
      } catch (error) {}
    })();
    return <tr></tr>;
  });
  return (
    <div>
      <table>
        <thead>
          <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Count</td>
            <td>Price</td>
            <td>TotalPrice</td>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
  );
}
