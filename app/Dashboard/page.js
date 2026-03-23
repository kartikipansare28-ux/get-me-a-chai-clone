"use client";
import React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";

const Dashboard = () => {
  const { data: session } = useSession();
  const router = useRouter()
  const [form, setform] = useState({})

  
  useEffect(() => {
    if (!session) {
      router.push("/Login");
    }
  }, [session, router]);


  return <div className="text-white flex flex-col items-center p-4">

    <h2 className="text-white text-2xl font-bold">🙏 Welcome to your Dashboard</h2>

    <label className=" w-2/5 flex justify-start mb-1" htmlFor="name">Name</label>
    <input className="bg-[#88828275] w-2/5 rounded-md p-1 text-white mb-2 " type="text" />

    <label className=" w-2/5 flex justify-start mb-1" htmlFor="name">Email</label>
    <input className="bg-[#88828275] w-2/5 rounded-md p-1 text-white mb-2 " type="text" />

    <label className=" w-2/5 flex justify-start mb-1" htmlFor="name">Username</label>
    <input className="bg-[#88828275] w-2/5 rounded-md p-1 text-white mb-2 " type="text" />

    <label className=" w-2/5 flex justify-start mb-1" htmlFor="name">Profile picture</label>
    <input className="bg-[#88828275] w-2/5 rounded-md p-1 text-white mb-2 " type="text" />

    <label className=" w-2/5 flex justify-start mb-1" htmlFor="name">Cover picture</label>
    <input className="bg-[#88828275] w-2/5 rounded-md p-1 text-white mb-2 " type="text" />

    <label className=" w-2/5 flex justify-start mb-1" htmlFor="name">Razopay Id</label>
    <input className="bg-[#88828275] w-2/5 rounded-md p-1 text-white mb-2 " type="text" />

    <label className=" w-2/5 flex justify-start mb-1" htmlFor="name">Razopay secret</label>
    <input className="bg-[#88828275] w-2/5 rounded-md p-1 text-white mb-2 " type="text" />

    <button className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-1 focus:outline-none focus:ring-blue-300 font-medium text-sm px-4 py-2 rounded-md cursor-pointer w-2/5 mt-3 ">Save</button>

  </div>;

  //  return <div className='container mx-auto py-5 px-6 '>
  //   <h1 className='text-center my-5 text-3xl font-bold'>Welcome to your Dashboard</h1>

  //   <form className="max-w-2xl mx-auto">

  //     <div className='my-2'>
  //       <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name</label>
  //       <input value={form.name ? form.name : ""} type="text" name='name' id="name" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  //     </div>
  //     {/* input for email */}
  //     <div className="my-2">
  //       <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
  //       <input value={form.email ? form.email : ""} type="email" name='email' id="email" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  //     </div>
  //     {/* input forusername */}
  //     <div className='my-2'>
  //       <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Username</label>
  //       <input value={form.username ? form.username : ""} type="text" name='username' id="username" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  //     </div>
  //     {/* input for profile picture of input type text */}
  //     <div className="my-2">
  //       <label htmlFor="profilepic" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Profile Picture</label>
  //       <input value={form.profilepic ? form.profilepic : ""} type="text" name='profilepic' id="profilepic" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  //     </div>

  //     {/* input for cover pic  */}
  //     <div className="my-2">
  //       <label htmlFor="coverpic" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Cover Picture</label>
  //       <input value={form.coverpic ? form.coverpic : ""} type="text" name='coverpic' id="coverpic" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  //     </div>
  //     {/* input razorpay id */}
  //     <div className="my-2">
  //       <label htmlFor="razorpayid" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Razorpay Id</label>
  //       <input value={form.razorpayid ? form.razorpayid : ""} type="text" name='razorpayid' id="razorpayid" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  //     </div>
  //     {/* input razorpay secret */}
  //     <div className="my-2">
  //       <label htmlFor="razorpaysecret" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Razorpay Secret</label>
  //       <input value={form.razorpaysecret ? form.razorpaysecret : ""} type="text" name='razorpaysecret' id="razorpaysecret" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
  //     </div>

  //     {/* Submit Button  */}
  //     <div className="my-6">
  //       <button type="submit" className="block w-full p-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:ring-blue-500 focus:ring-4 focus:outline-none   dark:focus:ring-blue-800 font-medium text-sm">Save</button>
  //     </div>
  //   </form>


  // </div>
};

export default Dashboard;
