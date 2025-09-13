import React from 'react'
import { Link } from 'react-router-dom'
import {HiOutlineShoppingBag, HiOutlineUser} from 'react-icons/hi'
import {HiBars3} from 'react-icons/hi2'
import SearchBar from './SearchBar'
import CartDrawer from '../layout/CartDrawer'
import { useState } from 'react'
const Navbar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const toggleCartDrawer = () => {
    setDrawerOpen(!drawerOpen);
    };
  return (
    <>
    <nav className='container mx-auto flex justify-between items-center py-4 px-6'>
    {/* left - logo */}
    <div>
        <Link to='/' className='text-2xl font-medium'>activeXwomen</Link>
    </div>
    {/* center - menu */}
    <div className='hidden md:flex space-x-6'>
        <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Men</Link>
        <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Women</Link>
        <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Top Wear</Link>
        <Link to="#" className='text-gray-700 hover:text-black text-sm font-medium uppercase'>Bottom Wear</Link>
    </div>
    {/* right - icons */}
    <div className='flex items-center space-x-4'>
        <Link to="/profile"><HiOutlineUser className='h-6 w-6 text-gray-700'/></Link>
        <button onClick={toggleCartDrawer} className='relative hover:text-black'>
            <HiOutlineShoppingBag className='h-6 w-6 text-gray-700'/>
            <span className='absolute -top-1 bg-black text-white text-xs rounded-full px-2 py-0.5'>4</span>
        </button>
        {/* search */}
        <div className="overflow-hidden">
            <SearchBar />
        </div>
        <button className='md:hidden'>
            <HiBars3 className="h-6 w-6 text-gray-700"/>
        </button>
    </div>
    </nav>
    <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer}/>
    </>
  )
}

export default Navbar
