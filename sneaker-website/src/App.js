import React, { useState } from 'react';

function App() {
  const [selectedSize, setSelectedSize] = useState('9');
  
  const sizes = ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">SNEAKER STUDIO</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-gray-900 transition-colors">Home</a>
              <a href="#collection" className="text-gray-700 hover:text-gray-900 transition-colors">Collection</a>
              <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">About</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors">Contact</a>
            </div>
            <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors">
              Cart (0)
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="order-2 lg:order-1">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 lg:p-12 transform hover:scale-105 transition-transform duration-500">
              <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                NEW
              </div>
              <img 
                src="/sneaker.jpg" 
                alt="Premium White Nike Sneakers" 
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Premium Collection</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Classic White<br />Performance Sneakers
              </h2>
            </div>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Experience ultimate comfort and style with our premium white sneakers. 
              Crafted with precision and designed for those who demand excellence in every step.
            </p>

            <div className="flex items-baseline space-x-4">
              <span className="text-4xl font-bold text-gray-900">$129.99</span>
              <span className="text-2xl text-gray-400 line-through">$179.99</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                Save 28%
              </span>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Select Size (US)
              </label>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-2 rounded-lg border-2 font-semibold transition-all ${
                      selectedSize === size
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex-1 bg-gray-900 text-white py-4 px-8 rounded-full font-semibold text-lg hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl">
                Add to Cart
              </button>
              <button className="flex-1 bg-white text-gray-900 py-4 px-8 rounded-full font-semibold text-lg border-2 border-gray-900 hover:bg-gray-50 transition-colors">
                Buy Now
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">✓</p>
                <p className="text-sm text-gray-600 mt-1">Free Shipping</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">↻</p>
                <p className="text-sm text-gray-600 mt-1">30-Day Returns</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">★</p>
                <p className="text-sm text-gray-600 mt-1">Premium Quality</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="collection" className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Sneakers</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Engineered for performance, designed for style. Every detail matters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl text-white">⚡</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Superior Comfort</h4>
              <p className="text-gray-600">
                Advanced cushioning technology provides all-day comfort for any activity.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl text-white">◆</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Premium Materials</h4>
              <p className="text-gray-600">
                Crafted from high-quality leather and breathable materials for durability.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl text-white">✦</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Timeless Design</h4>
              <p className="text-gray-600">
                Classic aesthetics that never go out of style, perfect for any occasion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="bg-gradient-to-r from-gray-900 to-gray-800 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Step Into Excellence
          </h3>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of satisfied customers who trust our quality and style.
          </p>
          <button className="bg-white text-gray-900 py-4 px-12 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
            Shop Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h5 className="text-xl font-bold mb-4">SNEAKER STUDIO</h5>
              <p className="text-gray-400">Premium footwear for the modern lifestyle.</p>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Shop</h6>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Support</h6>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Follow Us</h6>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Sneaker Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
