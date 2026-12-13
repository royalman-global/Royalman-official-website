import React, { lazy } from 'react'
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import WebLayout from './Components/Layout/WebLayout'
const TermsAndConditionPage = lazy(() => import('./Pages/TermsAndConditionPage'))
const AboutUsPage = lazy(() => import('./Pages/AboutUsPage'))
const BlogPage = lazy(() => import('./Pages/BlogPage'))
const BlogDetails = lazy(() => import('./Components/BlogPage/BlogDetails'))
const PrivacyPolicies = lazy(() => import('./Pages/PrivacyPolicies'))
const ConfirmationPage = lazy(() => import('./Pages/ConfirmationPage'))
const ProductsPage = lazy(() => import('./Pages/ProductsPage'))
const ProductPage = lazy(() => import('./Pages/ProductPage'))
const ServicesPage = lazy(() => import('./Pages/ServicesPage'))
const NotFoundPage = lazy(() => import('./Pages/NotFoundPage'))



const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<WebLayout/>}>
        <Route index element={<HomePage/>}/>
        <Route path='/termsofservice' element={<TermsAndConditionPage/>}/>
        <Route path='/about' element={<AboutUsPage/>}/>
        <Route path='/services' element={<ServicesPage/>}/>
        <Route path='/products' element={<ProductsPage/>}/>
        <Route path='/products/:slug' element={<ProductPage/>}/>
        <Route path='/blog' element={<BlogPage/>}/>
        <Route path='/blog/:slug' element={<BlogDetails/>}/>
        <Route path='/privacypolicy' element={<PrivacyPolicies/>}/>
        <Route path='/consultationconfirmed' element={<ConfirmationPage/>}/>
        <Route path='*' element={<NotFoundPage/>}/>
      </Route>
    )
)

const App = () => {
  return <RouterProvider router={router}/>
}

export default App