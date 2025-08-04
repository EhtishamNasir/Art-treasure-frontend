import React from 'react';

const AboutPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col items-center">
          <img src="./" alt="About Us" className="rounded-lg shadow-md mb-6"/>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">About Our Company</h1>
          <p className="text-gray-700 leading-relaxed text-center">
            Welcome to our multi-vendor ecommerce platform! We are passionate about connecting buyers and sellers from all around the world, offering a diverse range of products and services. Our mission is to provide a seamless and enjoyable shopping experience for our customers while empowering small businesses and entrepreneurs to reach a wider audience. With a focus on quality, innovation, and customer satisfaction, we strive to create a marketplace where everyone can find what they need and discover new favorites. Whether you're a shopper looking for unique items or a seller eager to showcase your products, we're here to help you succeed. Join us on this journey as we redefine online shopping and foster a community of growth and collaboration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
