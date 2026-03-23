import React from 'react'
import PaymentPage from '../components/PaymentPage';
import Razorpay from 'razorpay';

// Server Component
const Username = async ({ params }) => {
  // Extract username
  const username = await params.username;

  // Return client component via JSX
  return <PaymentPage username={username} />; 
};

export default Username;
