'use client'

import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock, ChevronRight, Stethoscope, Activity, Eye, PillBottle, Hospital, Pill, Ambulance, Users, Target, Heart, Star, Award, Shield } from 'lucide-react';

// NavBar Component - Outside main component
const NavBar = ({ currentPage, setCurrentPage, navigation, mobileMenuOpen, setMobileMenuOpen }) => (
  <nav className="fixed w-full bg-white/95 backdrop-blur-md shadow-lg z-50 transition-all">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-20">
        <div className="flex items-center">
          <div className="shrink-0 flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-14 h-14 bg-linear-to-br from-green-400 via-green-500 to-green-700 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all">
              <Hospital className="w-8 h-8 text-white" />
            </div>
            <div className="ml-3">
              <h1 className="text-2xl font-bold bg-linear-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Bombolulu</h1>
              <p className="text-xs text-gray-600 italic">The place for health solutions</p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`text-base font-semibold transition-all relative  ${currentPage === item.id
                ? 'text-green-600'
                : 'text-gray-700 hover:text-green-600'
                }`}
            >
              {item.name}
              {currentPage === item.id && (
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-linear-to-r from-green-400 to-green-600 rounded-full"></span>
              )}
            </button>
          ))}
          <button className="bg-linear-to-r from-green-500 to-green-700 text-white px-8 py-3 rounded-full hover:shadow-xl transition-all transform hover:scale-105 font-semibold">
            Open Now
          </button>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-700">
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>
    </div>

    {mobileMenuOpen && (
      <div className="md:hidden bg-white border-t shadow-lg">
        <div className="px-2 pt-2 pb-3 space-y-1">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-3 rounded-lg text-base font-semibold ${currentPage === item.id
                ? 'bg-linear-to-r from-green-50 to-green-100 text-green-700'
                : 'text-gray-700 hover:bg-gray-50'
                }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    )}
  </nav>
);

// HomePage Component
const HomePage = ({ setCurrentPage, services, values }) => (
  <div className="pt-20">
    {/* Hero Section */}
    <div className="relative bg-linear-to-br from-green-50 via-white to-green-100 overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 left-10 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-left">
            <div className="inline-block">
              <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full">
                🏥 Healthcare Excellence
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
              <span className="bg-linear-to-r from-green-600 via-green-700 to-green-800 bg-clip-text text-transparent">
                Bombolulu
              </span>
              <br />
              <span className="text-gray-800">Diagnostic Medical Centre</span>
            </h1>
            <p className="text-2xl text-gray-700 font-medium">
              The place for <span className="text-green-600 font-bold">health solutions</span>
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Providing efficient, accessible, quality and affordable healthcare services to the Kaloeni community
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage('services')}
                className="bg-linear-to-r from-green-500 to-green-700 text-white px-10 py-4 rounded-full hover:shadow-2xl transition-all transform hover:scale-105 font-semibold text-lg flex items-center gap-2"
              >
                Explore Services <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentPage('contact')}
                className="bg-white text-green-700 px-10 py-4 rounded-full hover:shadow-xl transition-all transform hover:scale-105 border-2 border-green-600 font-semibold text-lg"
              >
                Contact Us
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">24/7</div>
                <div className="text-sm text-gray-600 mt-1">Always Open</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">8+</div>
                <div className="text-sm text-gray-600 mt-1">Services</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">3B</div>
                <div className="text-sm text-gray-600 mt-1">Level Hospital</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in-right">
            <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
              <img
                src="/hero.jpg"
                alt="Medical professionals"
                className="w-full h-full object-cover shadow-2xl"
              />

              <div className="absolute bottom-8  right-8 text-white">
                <h3 className="text-3xl font-bold mb-2">Quality Healthcare</h3>
                <p className="text-green-100">Trusted by the Kaloeni community</p>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 animate-float">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">Expert</div>
                  <div className="text-sm text-gray-600">Doctors</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 animate-float animation-delay-2000">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">Modern</div>
                  <div className="text-sm text-gray-600">Equipment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
        </svg>
      </div>
    </div>

    {/* Quick Info Cards */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { icon: Clock, title: "Open 24/7", desc: "Monday to Sunday, always here", color: "from-blue-500 to-blue-700" },
          { icon: Hospital, title: "Level 3B Hospital", desc: "Out & Inpatient services", color: "from-green-500 to-green-700" },
          { icon: Users, title: "Qualified Staff", desc: "Experienced professionals", color: "from-purple-500 to-purple-700" }
        ].map((item, idx) => (
          <div key={idx} className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-3 overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-2 bg-linear-to-r ${item.color}`}></div>
            <div className="p-8">
              <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-lg">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Services Showcase */}
    <div className="bg-gradient-to-b from-white via-green-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full">
            Our Services
          </span>
          <h2 className="text-5xl font-bold text-gray-900 mt-6 mb-4">
            Comprehensive <span className="text-green-600">Healthcare Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From consultation to emergency care, complete medical services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 "
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setCurrentPage('services')}
            className="inline-flex items-center text-green-600 font-bold text-lg hover:text-green-700 group"
          >
            View All Services
            <ChevronRight className="w-6 h-6 ml-1 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>

    {/* Values Section */}
    <div className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-700 to-green-900"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">Our Core Values</h2>
          <p className="text-xl text-green-100">The principles that guide everything we do</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-white border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                {value.icon}
              </div>
              <h3 className="text-3xl font-bold mb-4">{value.title}</h3>
              <p className="text-green-100 text-lg">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* CTA Section */}
    <div className="bg-gradient-to-r from-green-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="p-12 flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
              <p className="text-green-100 text-lg mb-8">
                Book an appointment today and experience quality healthcare
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="bg-white text-green-700 px-8 py-4 rounded-full hover:shadow-xl transition-all transform hover:scale-105 font-semibold"
                >
                  Book Now
                </button>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-400 transition-all font-semibold flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call Us
                </button>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1536064479547-7ee40b74b807?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
                alt="Medical team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ServicesPage Component
const ServicesPage = ({ services }) => (
  <div className="pt-20 bg-gradient-to-b from-white to-green-50">
    <div className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-900 text-white py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h1 className="text-6xl font-bold mb-6">Our Services</h1>
        <p className="text-2xl text-green-100 max-w-3xl">
          Comprehensive healthcare services designed to meet all your medical needs
        </p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="space-y-16">
        {services.map((service, idx) => (
          <div key={idx} className={`group flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all`}>
            <div className="md:w-1/2 relative overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover min-h-[400px] group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute bottom-8 left-8 text-white">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-4">
                  {React.cloneElement(service.icon, { className: "w-8 h-8" })}
                </div>
              </div>
            </div>
            <div className="md:w-1/2 p-10 flex flex-col justify-center">
              <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full inline-block w-fit mb-4">
                {service.title}
              </span>
              <h3 className="text-4xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-xl text-gray-600 mb-8">{service.description}</p>
              <div className="space-y-4">
                {service.details.map((detail, detailIdx) => (
                  <div key={detailIdx} className="flex items-start group/item">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1 group-hover/item:bg-green-600 transition-colors">
                      <ChevronRight className="w-4 h-4 text-green-600 group-hover/item:text-white transition-colors" />
                    </div>
                    <span className="text-gray-700 ml-3 text-lg">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// AboutPage Component
const AboutPage = ({ values, PARTNERS }) => (
  <div className="pt-20">
    <div className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-900 text-white py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80"
          alt="Hospital"
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h1 className="text-6xl font-bold mb-6">About BDMC</h1>
        <p className="text-2xl text-green-100 max-w-3xl">
          Your trusted healthcare partner in Kaloeni
        </p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full inline-block mb-6">
            Our Story
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">How We Started</h2>
          <div className="space-y-4 text-lg text-gray-700">
            <p>
              Bombolulu Diagnostic Medical Centre is a brainchild of <span className="font-semibold text-green-700">Dr. Carlos Angore</span> who saw the need to offer healthcare services to the Kaloeni residents and its environs.
            </p>
            <p>
              BDMC began its journey with the aim of providing efficient, accessible, quality and affordable healthcare services across Kaloeni.
            </p>
            <p>
              Since our inception, BDMC has grown from a small outpatient clinic to a <span className="font-semibold text-green-700">level 3B Out & Inpatient Hospital</span>.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&q=80"
              alt="Hospital building"
              className="w-full h-[500px] object-cover"
            />

          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-20">
        <div className="relative bg-gradient-to-br from-green-600 to-green-800 rounded-3xl overflow-hidden shadow-xl group">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
              alt="Mission"
              className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
            />
          </div>
          <div className="relative p-10 text-white">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-xl text-green-100 leading-relaxed">
              Provide quality patient care and education that enhances the health and wellbeing of the community around us.
            </p>
          </div>
        </div>

        <div className="relative bg-gradient-to-br from-green-500 to-green-700 rounded-3xl overflow-hidden shadow-xl group">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=800&q=80"
              alt="Vision"
              className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
            />
          </div>
          <div className="relative p-10 text-white">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-6">
              <Eye className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-xl text-green-100 leading-relaxed">
              To offer quality and affordable services and a preferred choice of healthcare services provider.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-20">
        <div className="text-center mb-12">
          <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full inline-block mb-4">
            What We Stand For
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          <p className="text-xl text-gray-600">The principles that guide our every action</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, idx) => (
            <div key={idx} className="bg-white rounded-3xl shadow-xl p-8 text-center transform hover:scale-105 transition-all hover:shadow-2xl">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600 text-lg">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl shadow-xl p-12">
        <div className="text-center mb-12">
          <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full inline-block mb-4">
            Our Partners
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted Partnerships</h2>
          <p className="text-xl text-gray-600">Working together for better healthcare</p>
        </div>


        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {PARTNERS.map((partner, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all border-2 border-green-100"
            >
              <div className="w-45 h-45 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                <img
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <p className="text-lg font-semibold text-gray-900">{partner.name}</p>
            </div>
          ))}
        </div>

        <div className="text-center bg-green-100 rounded-2xl p-6">
          <p className="text-lg text-gray-800">
            <span className="font-semibold text-green-700">💼 Corporate Services:</span> We also open credit accounts for Non-insured corporates
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ContactPage Component
const ContactPage = () => (
  <div className="pt-20 bg-gradient-to-b from-white to-green-50">
    <div className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-900 text-white py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200&q=80"
          alt="Contact"
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h1 className="text-6xl font-bold mb-6">Get In Touch</h1>
        <p className="text-2xl text-green-100 max-w-3xl">
          We&apos;re here to help 24/7. Reach out to us anytime.
        </p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>

            <div className="space-y-6">
              <div className="flex items-start group">
                <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div className="ml-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Our Location</h3>
                  <p className="text-gray-700">Bombolulu Diagnostic Medical Centre</p>
                  <p className="text-gray-700">Kaloeni, Kilifi Sub-County</p>
                  <p className="text-gray-700">P.O. Box 3383-80100 Mombasa</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div className="ml-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Phone Numbers</h3>
                  <p className="text-gray-700 text-xl font-semibold">0725530507</p>
                  <p className="text-gray-700 text-xl font-semibold">0713057606</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <div className="ml-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Email Address</h3>
                  <p className="text-gray-700">info@bdmc.co.ke</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <div className="ml-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Operating Hours</h3>
                  <p className="text-green-600 font-bold text-xl">Open 24 Hours</p>
                  <p className="text-gray-700">Monday to Sunday</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-red-500 to-red-700 rounded-3xl overflow-hidden shadow-xl group">
            <div className="absolute inset-0">
              <img
                src="https://plus.unsplash.com/premium_photo-1723708841860-5b00cc402a62?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
                alt="Emergency"
                className="w-full h-full object-cover opacity-20"
              />
            </div>
            <div className="relative p-8 text-white">
              <div className="flex items-center mb-4">
                <Ambulance className="w-12 h-12 mr-3 animate-pulse" />
                <h3 className="text-3xl font-bold">Emergency Services</h3>
              </div>
              <p className="text-red-100 mb-6 text-lg">
                We provide 24/7 emergency services. In case of emergency, call us immediately.
              </p>
              <div className="flex items-center bg-white/20 backdrop-blur-lg rounded-2xl p-4">
                <Phone className="w-8 h-8 mr-4" />
                <div>
                  <div className="text-sm text-red-100">Emergency Hotline</div>
                  <div className="text-3xl font-bold">0725530507</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m11!1m3!1d4597.8177556341425!2d39.62846591023641!3d-3.815050744033271!2m2!1f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x183f8ce9a2f1c549%3A0xd18d2006fbc4faff!2sBombolulu%20Diagnostic%20Medical%20Centre!5e1!3m2!1sen!2ske!4v1766489226374!5m2!1sen!2ske"
              className="w-full h-64 md:h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10">
          <div className="mb-8">
            <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full inline-block mb-4">
              Send Message
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Get in Touch</h2>
            <p className="text-gray-600 text-lg">Fill out the form and we&apos;ll get back to you shortly</p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Full Name *</label>
              <input
                type="text"
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg"
                placeholder="John Doe"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Email *</label>
                <input
                  type="email"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Phone *</label>
                <input
                  type="tel"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg"
                  placeholder="0700000000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Service Interested In</label>
              <select className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg">
                <option>Select a service</option>
                <option>Doctors Consultation</option>
                <option>Laboratory Services</option>
                <option>Radiology</option>
                <option>Optical Services</option>
                <option>Dental Care</option>
                <option>Pharmacy</option>
                <option>Emergency Services</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Message *</label>
              <textarea
                rows={5}
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg resize-none"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white py-5 rounded-xl hover:shadow-2xl transition-all transform hover:scale-105 font-bold text-lg flex items-center justify-center gap-2"
            >
              Send Message
              <ChevronRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

// Footer Component
const Footer = ({ navigation, setCurrentPage }) => (
  <footer className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-950 text-white overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-400 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-600 rounded-full filter blur-3xl"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div>
          <div className="flex items-center mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mr-4">
              <Hospital className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Bombolulu</h3>
              <p className="text-xs text-green-300">Health Solutions</p>
            </div>
          </div>
          <p className="text-green-200 leading-relaxed">
            Providing quality, accessible, and affordable healthcare to the Kaloeni community.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {navigation.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className="text-green-200 hover:text-white transition-colors flex items-center group"
                >
                  <ChevronRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6">Our Services</h4>
          <ul className="space-y-3">
            <li className="text-green-200 flex items-start">
              <span className="mr-2">•</span> Doctors Consultation
            </li>
            <li className="text-green-200 flex items-start">
              <span className="mr-2">•</span> Laboratory Services
            </li>
            <li className="text-green-200 flex items-start">
              <span className="mr-2">•</span> Radiology
            </li>
            <li className="text-green-200 flex items-start">
              <span className="mr-2">•</span> Dental & Optical Care
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-center text-green-200">
              <Phone className="w-5 h-5 mr-3 flex-shrink-0" />
              <div>
                <div>0725530507</div>
                <div>0713057606</div>
              </div>
            </li>
            <li className="flex items-start text-green-200">
              <MapPin className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
              <span>Kaloeni, Kilifi Sub-County</span>
            </li>
            <li className="flex items-center text-green-200">
              <Clock className="w-5 h-5 mr-3 flex-shrink-0" />
              <span className="font-semibold">Open 24/7</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-green-700 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-green-300 text-center md:text-left mb-4 md:mb-0">
          &copy; 2025 Bombolulu Diagnostic Medical Centre. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-green-300">
          <span>The place for health solutions</span>
        </div>
      </div>
    </div>
  </footer>
);

// Main Component
const BDMCWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

 

  const services = [
    {
      icon: <Stethoscope className="w-12 h-12" />,
      title: "Doctors Consultation",
      description: "Qualified doctors and specialists who understand doctor-patient relationships",
      image: "https://plus.unsplash.com/premium_photo-1661723117437-12df365de677?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
      details: [
        "Preventive care and disease detection",
        "Health awareness programs",
        "Quick turnaround time",
        "Additional consultation rooms available",
        "Customer care desk for inquiries"
      ]
    },
    {
      icon: <Activity className="w-12 h-12" />,
      title: "Laboratory Services",
      description: "State-of-art equipment for quick and accurate results",
      image: "https://images.unsplash.com/photo-1602052577122-f73b9710adba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
      details: [
        "Biochemistry test",
        "Hematology",
        "Collaboration with Pathcare Laboratory Mombasa",
        "Quick turnaround time"
      ]
    },
    {
      icon: <Hospital className="w-12 h-12" />,
      title: "Radiology Services",
      description: "Comprehensive imaging services for accurate diagnosis",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80",
      details: [
        "General X-ray",
        "Ultrasound",
        "ECG",
        "Expanding services portfolio"
      ]
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "Optical Services",
      description: "Modern optometry services with latest medical equipment",
      image: "/optical2.jpg",
      details: [
        "Computerized eye check up",
        "Optical surgeries",
        "Color vision test",
        "Designer frames",
        "Imported frames and lenses"
      ]
    },
    {
      icon: <PillBottle className="w-12 h-12" />,
      title: "Dental Care",
      description: "Affordable dental services with modern machinery",
      image: "https://images.unsplash.com/photo-1565090568947-7293970ba471?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
      details: [
        "Consultation",
        "Filling",
        "Tooth extraction",
        "Cleaning",
        "Root canal treatment",
        "Full mouth scaling",
        "Polishing"
      ]
    },
    {
      icon: <Pill className="w-12 h-12" />,
      title: "Pharmacy",
      description: "Well-stocked pharmacy with affordable medication",
      image: "/pha.jpg",
      details: [
        "Wide range of drugs",
        "Different brands available",
        "Affordable prices",
        "Professional dispensing"
      ]
    },
    {
      icon: <Hospital className="w-12 h-12" />,
      title: "Inpatient Services",
      description: "Comprehensive inpatient care facilities",
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
      details: [
        "Maternity & Theatre",
        "General wards",
        "Female wards",
        "Male wards",
        "Pediatric wards"
      ]
    },
    {
      icon: <Ambulance className="w-12 h-12" />,
      title: "Ambulance Services",
      description: "Emergency medical transport in partnership with EMS Red Cross",
      image: "https://plus.unsplash.com/premium_photo-1723708841860-5b00cc402a62?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
      details: [
        "24/7 availability",
        "Professional paramedics",
        "Modern equipment"
      ]
    }
  ];

  const values = [
    { icon: <Heart className="w-10 h-10" />, title: "Compassion", description: "We care deeply about our patients' wellbeing" },
    { icon: <Shield className="w-10 h-10" />, title: "Integrity", description: "Honesty and transparency in all we do" },
    { icon: <Users className="w-10 h-10" />, title: "Teamwork", description: "Collaboration for better patient outcomes" }
  ];
   const PARTNERS = [
    {
      name: "Medical Administrator Kenya Limited",
      image: "/maki.png",
    },
    {
      name: "m-tiba (Powered by CarePay)",
      image: "/mtiba.jpg",
    },
    {
      name: "SHA (Universal healthcare)",
      image: "/sha.png",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <NavBar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        navigation={navigation}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} services={services} values={values} />}
      {currentPage === 'services' && <ServicesPage services={services} />}
      {currentPage === 'about' && <AboutPage values={values} PARTNERS={PARTNERS} />}
      {currentPage === 'contact' && <ContactPage />}
      <Footer navigation={navigation} setCurrentPage={setCurrentPage} />

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fade-in-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fade-in-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-fade-in-left {
          animation: fade-in-left 1s ease-out;
        }
        .animate-fade-in-right {
          animation: fade-in-right 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default BDMCWebsite;