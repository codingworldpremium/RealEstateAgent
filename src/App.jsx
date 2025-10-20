import React, { useState, useEffect } from 'react';
import { Home, Key, MapPin, Building, DollarSign, Menu, X, Star, Phone, Mail, MessageCircle, Facebook, Instagram, Linkedin, Award, Users, TrendingUp } from 'lucide-react';

export default function RealEstate() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});
  const [activeProperty, setActiveProperty] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const whatsappNumber = "1234567890";
  const whatsappMessage = "Hi! I'm interested in your real estate services.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const properties = [
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
      title: "Luxury Villa",
      location: "Beverly Hills, CA",
      price: "$4,500,000",
      beds: 5,
      baths: 4
    },
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
      title: "Modern Penthouse",
      location: "Downtown LA",
      price: "$2,800,000",
      beds: 3,
      baths: 3
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop",
      title: "Beach House",
      location: "Malibu, CA",
      price: "$6,200,000",
      beds: 6,
      baths: 5
    }
  ];

  const services = [
    {
      icon: <Home className="w-12 h-12" />,
      title: "Buy Property",
      description: "Find your dream home from our exclusive listings"
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: "Sell Property",
      description: "Get the best price for your property"
    },
    {
      icon: <Key className="w-12 h-12" />,
      title: "Rent Property",
      description: "Discover perfect rental opportunities"
    },
    {
      icon: <Building className="w-12 h-12" />,
      title: "Investment",
      description: "Smart property investment guidance"
    }
  ];

  const stats = [
    { number: "850+", label: "Properties Sold", icon: <Home className="w-6 h-6" /> },
    { number: "$2.5B+", label: "Total Sales", icon: <DollarSign className="w-6 h-6" /> },
    { number: "98%", label: "Client Satisfaction", icon: <Award className="w-6 h-6" /> },
    { number: "15", label: "Years Experience", icon: <TrendingUp className="w-6 h-6" /> }
  ];

  const testimonials = [
    {
      name: "Emily Watson",
      text: "Best real estate agent I've ever worked with. Made buying our first home stress-free!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
      name: "James Miller",
      text: "Sold my house in 2 weeks above asking price. Highly professional and dedicated!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
      name: "Sarah Johnson",
      text: "Found us the perfect investment property. Incredible market knowledge!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white fixed w-full z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Home className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900">PremierHomes</div>
                <div className="text-xs text-gray-500">Luxury Real Estate</div>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-amber-600 font-medium transition">Home</a>
              <a href="#properties" className="text-gray-700 hover:text-amber-600 font-medium transition">Properties</a>
              <a href="#services" className="text-gray-700 hover:text-amber-600 font-medium transition">Services</a>
              <a href="#testimonials" className="text-gray-700 hover:text-amber-600 font-medium transition">Testimonials</a>
            </div>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
              <MessageCircle className="w-5 h-5" />
              <span>Contact Me</span>
            </a>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-4">
              <a href="#home" className="block text-gray-700">Home</a>
              <a href="#properties" className="block text-gray-700">Properties</a>
              <a href="#services" className="block text-gray-700">Services</a>
              <a href="#testimonials" className="block text-gray-700">Testimonials</a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-amber-500 to-orange-600 text-white text-center px-6 py-3 rounded-lg font-semibold">
                Contact Me
              </a>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold">
                🏆 Award-Winning Real Estate Agent
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Find Your Dream Home{' '}
                <span className="text-amber-600">Today</span>
              </h1>
              <p className="text-xl text-gray-600">
                With 15 years of experience and over $2.5B in sales, I'll help you buy, sell, or invest in luxury properties with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition flex items-center justify-center">
                  Schedule Viewing
                  <Key className="ml-2 w-5 h-5" />
                </a>
                <button className="border-2 border-amber-600 text-amber-600 px-8 py-4 rounded-lg font-semibold hover:bg-amber-50 transition">
                  Browse Listings
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&h=800&fit=crop"
                alt="Luxury Home"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600">Featured Property</div>
                    <div className="text-xl font-bold text-gray-900">$4.5M Luxury Villa</div>
                  </div>
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="flex justify-center mb-3 text-amber-600">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="section-properties" className={`py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 transition-all duration-1000 ${isVisible['section-properties'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600">Exclusive luxury homes handpicked for you</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {properties.map((property, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
                <div className="relative overflow-hidden">
                  <img src={property.image} alt={property.title} className="w-full h-64 object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full font-bold text-amber-600">
                    {property.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{property.title}</h3>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center space-x-6 text-gray-600 border-t pt-4">
                    <div className="flex items-center">
                      <Home className="w-5 h-5 mr-2" />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center">
                      <Key className="w-5 h-5 mr-2" />
                      <span>{property.baths} Baths</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="section-services" className={`py-20 px-4 sm:px-6 lg:px-8 bg-white transition-all duration-1000 ${isVisible['section-services'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">My Services</h2>
            <p className="text-xl text-gray-600">Comprehensive real estate solutions for every need</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl hover:shadow-xl transition">
                <div className="flex justify-center mb-4 text-amber-600">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="section-testimonials" className={`py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 transition-all duration-1000 ${isVisible['section-testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Happy Clients</h2>
            <p className="text-xl text-gray-600">Real stories from satisfied homeowners</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Find Your Dream Home?</h2>
          <p className="text-xl mb-8 opacity-90">Let's discuss your real estate goals today</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-amber-600 px-10 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition">
            Contact Me on WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Home className="w-7 h-7" />
                </div>
                <span className="text-xl font-bold">PremierHomes</span>
              </div>
              <p className="text-gray-400 mb-6">Your trusted partner in luxury real estate</p>
              <div className="flex space-x-4">
                {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#properties" className="hover:text-white transition">Properties</a></li>
                <li><a href="#services" className="hover:text-white transition">Services</a></li>
                <li><a href="#testimonials" className="hover:text-white transition">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Contact</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-amber-400" />
                  <span>info@premierhomes.com</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-amber-400" />
                  <span>+1 (555) 777-8888</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 PremierHomes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
} 