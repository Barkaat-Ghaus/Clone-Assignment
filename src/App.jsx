import React, { useState } from 'react'
import Home from './Home/Home'
import Features from './Features/Features'
import StudentApp from './StudentApp/StudentApp'
import ParentApp from './ParentApp/ParentApp'
import TeacherApp from './TeacherApp/TeacherApp'
import FAQ from './FAQ/FAQ'
import Blog from './Blog/Blog'
import Footer from './Footer/Footer'


function App() {


  return (
    <div className='flex flex-col' >
    <Home/>
    <Features/>
    <StudentApp/>
    <ParentApp/>
    <TeacherApp/>
    <FAQ/>
    <Blog/>
    <Footer/>
    </div >
  )
}

export default App
