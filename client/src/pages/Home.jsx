import React from 'react'
import Banner from '../components/home/Banner'
import Hero from '../components/home/Hero'
import Features from '../components/home/Features'

const Home = () => {
  return (
    <div className='bg-slate-900'>
        <Banner />
        <Hero />
        <Features />
    </div>
  )
}

export default Home