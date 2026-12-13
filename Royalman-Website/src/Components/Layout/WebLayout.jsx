import React, { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Static/Header'
import Footer from '../Static/footer'
import ChatButton from '../Chat/ChatButton'
import ScrollToTop from '../../Utils/ScrollToTop'



const WebLayout = () => {
  return (
    <>
    <ScrollToTop/>
    <Header/>
        <main><Suspense fallback={<div className="min-h-screen" />}><Outlet/></Suspense></main>
        <Footer/>
        <ChatButton/>
    </>
  )
}

export default WebLayout