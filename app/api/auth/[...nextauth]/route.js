import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import mongoose from "mongoose";
import User from "@/app/models/User";
import Payment from "@/app/models/Payment";
// connect to the database
import connectDB from "@/app/db/connectDB";

export const authoptions = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  // for backend
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      await connectDB();
      if (account.provider == "google") {
        // Use email safely
        const email = user?.email || profile?.email;
        if (!email) {
          console.log("Google login failed: email not found");
          return false; // stop login safely
        }

        // check if user already exits in data-base
        const currentUser = await User.findOne({ email });
        if (!currentUser) {
          // jr current user nasel tr new entry banv
          const newUser = new User({
            email: email,
            username: email.split("@")[0],
          });
          // save that user
          await newUser.save();
        }
        return true;
      }
    },

    // In NextAuth, callbacks let you modify data before it’s sent to the frontend.

    // By default, NextAuth session gives you something like:

    // session.user = {
    //   name: "Google Name",
    //   email: "abc@gmail.com",
    //   image: "..."
    // }
    // But you want:

    // user data from YOUR database
    // not Google’s name
    // maybe username, role, etc.
    
    callbacks: {
      async session({ session, token, user }) {
        const dbUser = await User.findOne({ email: session.user.email });
        if (dbUser) {
          session.user.name = dbUser.username;
        }
        return session;
      },
    },
  },
});

export { authoptions as GET, authoptions as POST };
