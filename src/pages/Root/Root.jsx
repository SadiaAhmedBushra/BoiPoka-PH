import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../../components/Header/Navbar'
import Footer from '../../components/Footer/Footer'

function Root() {

  return (
    <div className='max-w-10/12 mx-auto'>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  )
}

export default Root
