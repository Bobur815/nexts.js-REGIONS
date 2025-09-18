import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <div className='p-5 bg-blue-400 text-white flex justify-center items-center sticky'>
        <ul className='flex gap-10'>
            <li>
                <Link href='/' className='font-bold'>Home</Link>
            </li>
            <li>
                <Link href='/about' className='font-bold'>About</Link>
            </li>
            <li>
                <Link href='/contact' className='font-bold'>Contact</Link>
            </li>
        </ul>
    </div>
  )
}

export default Header