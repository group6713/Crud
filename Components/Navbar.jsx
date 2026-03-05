import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>
        <nav className='bg-lime-500 flex justify-center items-center h-[90px]'>
            <ul className='flex gap-3.5'>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/Product">Product</Link></li>
                <li><Link href="/Create">Create</Link></li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar