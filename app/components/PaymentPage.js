"use client";
import React from "react";
import Script from "next/script";
import { useState } from "react";
import { initiate } from "@/actions/useractions";
import { useSession } from "next-auth/react";


const PaymentPage =  ({ username }) => {



  const [paymentForm, setPaymentForm] = useState({});

  const handleChange = (e) => {
    setPaymentForm({ ...paymentForm, [e.target.value]: e.target.value });
  };

  const pay = (amount) => {
    // get the order ID
    let a = initiate(amount, username, paymentForm);
    let orderID = a.id;

    var options = {
      key: process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard
      amount: amount, // Amount is in currency subunits.
      currency: "INR",
      name: "Get me A chai", //your business name
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: orderID, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      prefill: {
        //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
        name: "Gaurav Kumar", //your customer's name
        email: "gaurav.kumar@example.com",
        contact: "+919876543210", //Provide the customer's phone number for better conversion rates
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };
    var rzp1 = new Razorpay(options);
    rzp1.open();
  };

return (
  <>
    <>
      {/* <button id="rzp-button1">Pay</button> */}
      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

      {/* frontENd page  */}
    </>
    <div className="text-white">
      <div className="logo relative top-10 left-[41%] ">
        <img
          className=" rounded-full border-2 border-white"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZtmcKMAebCm9m1vdU5CJvbCUKMNLnaw3IRw&s"
          alt="dog"
        />
      </div>

      <div className="info">
        <div className="username  ">
          <span className="flex w-full justify-center items-center mt-15 mb-4 text-xl">
            {" "}
            @ username
          </span>
        </div>

        <div className="flex justify-center items-center ">
          <span className="w-100 text-center text-slate-400">
            "Welcome! I'm username, creating instagram reels to bring more
            emotion into the world."
          </span>
        </div>

        <div>
          <span className=" flex w-full justify-center items-center text-slate-400">
            posts: 200 . followers: 23.3K{" "}
          </span>
        </div>
      </div>

      {/* payments */}
      <div className="payments flex w-full gap-2 p-10 mb-3.5">
        <div className="supporters w-1/2 bg-slate-900 p-5  rounded-lg ">
          <h2 className="text-2xl font-bold my-5">Supporters</h2>
          <ul className="flex  gap-2 items-center ">
            <span>
              <lord-icon
                src="https://cdn.lordicon.com/hroklero.json"
                trigger="hover"
              ></lord-icon>
            </span>
            <li>
              <span>
                Shubham donated <span>$30</span>with a message "I support you
                bro. Lot's of 💗"
              </span>
            </li>
          </ul>

          <ul className="flex  gap-2 items-center ">
            <span>
              <lord-icon
                src="https://cdn.lordicon.com/hroklero.json"
                trigger="hover"
              ></lord-icon>
            </span>
            <li>
              <span>
                Shubham donated <span>$30</span>with a message "I support you
                bro. Lot's of 💗"
              </span>
            </li>
          </ul>

          <ul className="flex  gap-2 items-center ">
            <span>
              <lord-icon
                src="https://cdn.lordicon.com/hroklero.json"
                trigger="hover"
              ></lord-icon>
            </span>
            <li>
              <span>
                Shubham donated <span>$30</span>with a message "I support you
                bro. Lot's of 💗"
              </span>
            </li>
          </ul>

          <ul className="flex  gap-2 items-center ">
            <span>
              <lord-icon
                src="https://cdn.lordicon.com/hroklero.json"
                trigger="hover"
              ></lord-icon>
            </span>
            <li>
              <span>
                Shubham donated <span>$30</span>with a message "I support you
                bro. Lot's of 💗"
              </span>
            </li>
          </ul>

          <ul className="flex  gap-2 items-center ">
            <span>
              <lord-icon
                src="https://cdn.lordicon.com/hroklero.json"
                trigger="hover"
              ></lord-icon>
            </span>
            <li>
              <span>
                Shubham donated <span>$30</span>with a message "I support you
                bro. Lot's of 💗"
              </span>
            </li>
          </ul>
        </div>
        <div className="pay p-5 w-1/2 bg-slate-900 flex flex-col gap-2 rounded-lg">
          <h2 className="text-xl font-bold my-5">Make a Payment</h2>
          <input
            className=" bg-[#8882822c] p-3 w-full rounded-lg focus:outline-slate-950"
            value={paymentForm.name}
            name="name"
            type="text"
            placeholder="Enter Name "
            onChange={handleChange}
          />
          <input
            className=" bg-[#8882822c] p-3 w-full rounded-lg focus:outline-slate-950"
            value={paymentForm.message}
            name="message"
            type="text"
            placeholder="Enter Message "
            onChange={handleChange}
          />
          <input
            className=" bg-[#8882822c] p-3 w-full rounded-lg focus:outline-slate-950"
            value={paymentForm.amount}
            name="amount"
            type="text"
            placeholder="Enter Amount "
            onChange={handleChange}
          />

          <button className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-1 focus:outline-none focus:ring-blue-300 font-medium text-sm px-4 py-2.5 rounded-lg cursor-pointer ">
            Pay
          </button>

          <div className="flex gap-3 py-3 justify-center">
            <button
              className="hover:bg-[#88828265]  cursor-pointer w-fit bg-[#8882822c] px-3 py-2  rounded-lg focus:outline-slate-950"
              onClick={() => pay(1000)}
            >
              Pay ₹10
            </button>
            <button
              className="hover:bg-[#88828265]  cursor-pointer w-fit bg-[#8882822c] px-3 py-2  rounded-lg focus:outline-slate-950"
              onClick={() => pay(2000)}
            >
              Pay ₹20
            </button>
            <button
              className="hover:bg-[#88828265]  cursor-pointer w-fit bg-[#8882822c] px-3 py-2  rounded-lg focus:outline-slate-950"
              onClick={() => pay(3000)}
            >
              Pay ₹30
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
);

};

export default PaymentPage;
