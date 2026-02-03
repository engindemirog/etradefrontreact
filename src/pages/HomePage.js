import React from 'react';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import FeaturedProducts from '../components/home/FeaturedProducts';
import PromoBanner from '../components/home/PromoBanner';
import Testimonials from '../components/home/Testimonials';
import Brands from '../components/home/Brands';
import InstagramFeed from '../components/home/InstagramFeed';
import './HomePage.css';

const HomePage = () => {
  return (
    <main className="home-page">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <PromoBanner />
      <Testimonials />
      <Brands />
      <InstagramFeed />
    </main>
  );
};

export default HomePage;
