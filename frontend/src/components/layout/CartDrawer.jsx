import React from 'react'
import { useState } from 'react'
import { IoMdClose } from 'react-icons/io';
const CartDrawer = ({drawerOpen,toggleCartDrawer}) => {
  
  return (
    <div className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-1/4 h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 
    ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className='absolute top-4 right-4'>
            <button onClick={toggleCartDrawer} className='hover:bg-gray-100 rounded-full p-2'>
                <IoMdClose className='h-6 w-6 text-gray-600'/>
            </button>
        </div>
    </div>
  )
}

export default CartDrawer
