import React from 'react'
import Hero from '../components/home/Hero';
import Header from '../components/home/Header';
import Features from '../components/home/Features';
import FAQ from '../components/home/FAQ';
import Opinion from '../components/home/Opinion';
import Footer from '../components/home/Footer';
import Properties from '../components/home/Properties';
import Contact from '../components/home/Contact';

const Home = () => {
  return (
  <>
  <Header/>
  <Hero/>
  <Features/>
  <FAQ/>
  <Opinion/>
  <Properties/>
  <Contact/>
  <Footer/>
  </>
  )
}

export default Home