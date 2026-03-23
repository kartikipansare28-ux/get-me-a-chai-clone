import { NextResponse } from "next/server";
import crypto from "crypto";
import Payment from "@/models/Payment";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export const POST = async (req) => {
  // Connect to DB
  await connectDb();

  // Parse formData from Razorpay
  let body = await req.formData();
  body = Object.fromEntries(body);

  // Check if order exists
  const payment = await Payment.findOne({ oid: body.razorpay_order_id });
  if (!payment) {
    return NextResponse.json({ success: false, message: "Order Id not found" });
  }

  // Fetch the secret of the user receiving the payment
  const user = await User.findOne({ username: payment.to_user });
  if (!user || !user.razorpaysecret) {
    return NextResponse.json({ success: false, message: "User secret not found" });
  }
  const secret = user.razorpaysecret;

  // Verify payment signature
  const generatedSignature = crypto
    .createHmac("sha256", secret)
    .update(body.razorpay_order_id + "|" + body.razorpay_payment_id)
    .digest("hex");

  const isAuthentic = generatedSignature === body.razorpay_signature;

  if (isAuthentic) {
    // Update payment status
    const updatedPayment = await Payment.findOneAndUpdate(
      { oid: body.razorpay_order_id },
      { done: true },
      { new: true }
    );

    // Redirect to user page with paymentdone=true
    // Relative path avoids NEXT_PUBLIC_URL issues
    return NextResponse.redirect(`/${updatedPayment.to_user}?paymentdone=true`);
  }

  // Payment verification failed
  return NextResponse.json({ success: false, message: "Payment verification failed" });
};
