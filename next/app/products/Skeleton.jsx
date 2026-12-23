import React from "react";

export default function Skeleton() {
  return (
    <div className="flex justify-around flex-wrap">
      <div>
        <div className="w-75 p-4 m-2 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col justify-between gap-3 animate-pulse">
          <div className="w-full h-55 bg-gray-200 rounded-xl"></div>
          <div className="h-6 w-3/4 bg-gray-200 rounded-lg"></div>
          <div className="h-7 w-1/2 bg-gray-200 rounded-lg"></div>
          <div className="w-full h-11.25 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
      <div>
        <div className="w-75 p-4 m-2 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col justify-between gap-3 animate-pulse">
          <div className="w-full h-55 bg-gray-200 rounded-xl"></div>
          <div className="h-6 w-3/4 bg-gray-200 rounded-lg"></div>
          <div className="h-7 w-1/2 bg-gray-200 rounded-lg"></div>
          <div className="w-full h-11.25 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
      <div>
        <div className="w-75 p-4 m-2 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col justify-between gap-3 animate-pulse">
          <div className="w-full h-55 bg-gray-200 rounded-xl"></div>
          <div className="h-6 w-3/4 bg-gray-200 rounded-lg"></div>
          <div className="h-7 w-1/2 bg-gray-200 rounded-lg"></div>
          <div className="w-full h-11.25 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
      <div>
        <div className="w-75 p-4 m-2 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col justify-between gap-3 animate-pulse">
          <div className="w-full h-55 bg-gray-200 rounded-xl"></div>
          <div className="h-6 w-3/4 bg-gray-200 rounded-lg"></div>
          <div className="h-7 w-1/2 bg-gray-200 rounded-lg"></div>
          <div className="w-full h-11.25 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
}
