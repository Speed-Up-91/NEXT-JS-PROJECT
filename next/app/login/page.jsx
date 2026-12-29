"use client";
import notify from "@/Utils/notify";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  if (localStorage.getItem("token")) {
    return (
      <div className="m-auto flex items-center justify-center flex-col">
        <p className="text-gray-600 transition-colors text-2xl font-bold text-center">
          You are login
        </p>
        <Link
          className="text-cyan-600 underline hover:text-cyan-700 transition-colors text-2xl font-bold text-center"
          href={"/products"}
        >
          See products!
        </Link>
      </div>
    );
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });
      const data = await res.json();
      setLoading(false);
      if (!data?.accessToken) {
        if (data?.message == "Invalid credentials") {
          notify("error", "Username or Password is incorect");
        } else {
          notify("error", "error");
        }
      }
      notify("success", "login successfuly");
      localStorage.setItem("token", data?.accessToken);
      router.push("/");
    } catch (error) {
      setLoading(false);
      if (error == "TypeError: Failed to fetch") {
        notify("error", "connection error");
      }
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-100 px-4 overflow-hidden">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl flex flex-col gap-6"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Welcome back to{" "}
          <Link
            href="/"
            className="text-cyan-600 underline hover:text-cyan-700 transition-colors"
          >
            DigiMall
          </Link>
        </h1>

        <input
          type="text"
          required
          name="Username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full h-12 px-4 border border-gray-300 rounded-xl outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 transition-all"
        />

        <input
          type="password"
          required
          name="Password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full h-12 px-4 border border-gray-300 rounded-xl outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 transition-all"
        />

        <button
          type="submit"
          disabled={loading == true}
          className="w-full h-12 bg-cyan-500 text-white font-bold rounded-xl hover:bg-cyan-600 active:scale-95 transition-all shadow-md"
        >
          {loading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}
