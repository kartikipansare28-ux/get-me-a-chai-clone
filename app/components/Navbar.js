"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"
import Google from 'next-auth/providers/google'
import { useState } from 'react'

const Navbar = () => {

  const { data: session } = useSession()
  const [open, setOpen] = useState(false);
  // if (session) {
  //   return <>
  //     <div className='text-white text-center font-bold text-2xl '>
  //       You are signed in
  //     </div>
  //   </>
  // }


  return (
    <div>
      <nav className='flex h-14 p-4 items-center justify-between text-white bg-slate-800'>
        <p className='font-bold text-2xl'>GetMeaChai!</p>
        <ul className='flex gap-2'>
          {/* <li className='cursor-pointer hover:text-slate-500 transition'>Home</li>
            <li className='cursor-pointer hover:text-slate-500 transition'>About</li>
            <li className='cursor-pointer hover:text-slate-500 transition'>Projects</li>
            <li className='cursor-pointer hover:text-slate-500 transition'>Sign Up</li>
            <li className='cursor-pointer hover:text-slate-500 transition'>Login</li> */}

 {/* session jeva false asel teva.. */}
          {!session && <Link href={"/Login"}><button className='text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium text-sm px-4 py-2.5 rounded-3xl cursor-pointer '>Log In</button></Link> }

{/* session jev true asel.. */}
{session && 
            <><button  onClick={()=>setOpen(!open)} id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium text-sm px-4 py-2.5 min-w-80 flex items-center rounded-3xl cursor-pointer relative " type="button">
              welcome {session.user.email}
              <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
            </button>
            
           <div id="dropdown" className={`z-10 ${open?"":"hidden"} bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44 absolute top-15 right-5 `}>
                <ul className="p-2 text-sm text-body font-medium bg-slate-400" aria-labelledby="dropdownDefaultButton">
                  <li>
                    <Link href="/Dashboard" className="inline-flex items-center w-full p-2 hover:bg-slate-50 hover:text-black transition hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</Link>
                  </li>
                  <li>
                    <Link href={`${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-slate-50 hover:text-black transition hover:bg-neutral-tertiary-medium hover:text-heading rounded">Your Page</Link>
                  </li>
                  <li>
                    <Link href="#" onClick={signOut} className="inline-flex items-center w-full p-2 hover:bg-slate-50 hover:text-black transition hover:bg-neutral-tertiary-medium hover:text-heading rounded">Log out</Link>
                  </li>
                </ul>
              </div>
            </>
}

{session && <button onClick={signOut} className='text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium text-sm px-4 py-2.5 rounded-3xl cursor-pointer '>Log Out</button>}


        </ul>
      </nav>
    </div>
  )
}

export default Navbar
