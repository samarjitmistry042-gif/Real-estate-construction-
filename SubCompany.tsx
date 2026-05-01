import React, { useState } from "react";
import { useParams, Link, Navigate, useLocation } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Building,
  HardHat,
  Briefcase,
  Key,
  Home,
  User,
  Coffee,
} from "lucide-react";
import { COMPANIES } from "../lib/constants";

function getIconForCompany(id: string) {
  switch (id) {
    case "sk-industrial-plaza":
      return <Building className="w-12 h-12" />;
    case "sk-construction":
      return <HardHat className="w-12 h-12" />;
    case "sk-enterprise":
      return <Briefcase className="w-12 h-12" />;
    case "sk-real-estate-developer":
      return <Key className="w-12 h-12" />;
    case "sk-international-hotel-and-resort":
      return <Coffee className="w-12 h-12" />;
    default:
      return <Building className="w-12 h-12" />;
  }
}

export default function SubCompany() {
  const { companyId } = useParams();
  const location = useLocation();
  const company = COMPANIES.find((c) => c.id === companyId);

  React.useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, [location]);

  if (!company) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex flex-col bg-primary-black">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center -mt-24 pt-24 overflow-hidden bg-primary-blue-dark">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-40 mix-blend-luminosity"
          style={{ backgroundImage: `url(${company.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-black via-primary-black/80 to-transparent z-10" />

        <div className="container relative z-20 px-6 md:px-12 flex flex-col items-center text-center">
          <div className="text-primary-gold mb-6">
            {getIconForCompany(company.id)}
          </div>
          <h1 className="text-4xl md:text-6xl font-brand font-bold text-white mb-4">
            {company.name}
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
            {company.shortDescription}
          </p>
        </div>
      </section>

      {/* Sub-page Navigation Bar */}
      <div className="bg-primary-black border-y border-white/10 sticky top-[72px] z-40 shadow-xl">
        <div className="container mx-auto px-6 md:px-12 overflow-x-auto">
          <div className="flex items-center gap-6 whitespace-nowrap py-4 text-sm font-medium text-gray-400">
            {/* Top Priority (Left Side) */}
            <Link
              to="/"
              className="hover:text-primary-gold flex items-center gap-1.5 transition-colors"
            >
              <Home className="w-4 h-4" /> Home
            </Link>
            <div className="w-px h-4 bg-white/20 mx-1"></div>
            <a
              href="#about"
              className="hover:text-primary-gold transition-colors"
            >
              About
            </a>
            <a
              href="#vision"
              className="hover:text-primary-gold transition-colors"
            >
              Vision
            </a>
            <a
              href="#career"
              className="hover:text-primary-gold transition-colors"
            >
              Career
            </a>
            <a
              href="#login"
              className="hover:text-primary-gold flex items-center gap-1.5 transition-colors"
            >
              <User className="w-4 h-4" /> Login
            </a>

            <div className="flex-1"></div>

            {/* Content Priority (Right Side) */}
            <a
              href="#business"
              className="hover:text-primary-gold transition-colors"
            >
              Business & Services
            </a>
            <a
              href="#projects"
              className="hover:text-primary-gold transition-colors"
            >
              Projects
            </a>
            <Link
              to={`/company/${company.id}/project-request`}
              className="ml-4 px-4 py-2 border border-primary-gold text-primary-gold hover:bg-primary-gold hover:text-primary-black transition-colors rounded-sm text-xs uppercase tracking-wider font-bold"
            >
              Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-20 flex-grow">
        <div className="container mx-auto px-6 md:px-12">
          {/* About Section */}
          <div id="about" className="mb-20 scroll-mt-32">
            <h2 className="text-sm text-primary-gold uppercase tracking-widest font-semibold mb-3">
              About Division
            </h2>
            <h3 className="text-3xl font-brand font-bold text-white mb-6">
              Who We Are
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-4xl">
              {company.description}
            </p>
          </div>

          {/* Vision Section */}
          <div id="vision" className="mb-20 scroll-mt-32">
            <div className="bg-primary-blue-dark/50 border border-white/5 p-8 lg:p-12 clip-diagonal flex flex-col justify-center">
              <h3 className="text-2xl font-brand font-bold text-white mb-4">
                Future Vision & Motive
              </h3>
              <div className="w-12 h-1 bg-primary-gold mb-6" />
              <p className="text-gray-300 text-lg italic font-light leading-relaxed mb-8">
                "{company.vision}"
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to={`/company/${company.id}/project-request`}
                  className="px-6 py-3 bg-primary-gold text-primary-black font-semibold text-center hover:bg-primary-gold-light transition-colors inline-block w-fit"
                >
                  Start Your Project Build
                </Link>
                <Link
                  to={`/company/${company.id}/project-request`}
                  className="px-6 py-3 border border-white/20 text-white text-center hover:bg-white/5 transition-colors inline-block w-fit"
                >
                  Personal & Company Commercial Projects Inquiry
                </Link>
              </div>
            </div>
          </div>

          {/* Career Section */}
          <div id="career" className="mb-20 scroll-mt-32">
            <div className="bg-primary-blue-dark border border-white/10 p-8 md:p-12 text-center rounded-sm">
              <h3 className="text-2xl md:text-3xl font-brand font-bold text-white mb-4">
                Join {company.name}
              </h3>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto font-light">
                We are actively looking for freshers and experienced
                professionals to build our company's future. Discover respected
                career paths with us.
              </p>
              <Link
                to={`/company/${company.id}/apply`}
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary-black font-semibold hover:bg-gray-200 transition-colors"
              >
                Apply for Jobs & View Open Positions
              </Link>
            </div>
          </div>

          {/* Login Section */}
          <div id="login" className="mb-24 scroll-mt-32">
            <div className="bg-primary-blue-dark/40 border border-white/5 p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-brand font-bold text-white mb-4">
                  Employee & Client Portal
                </h3>
                <p className="text-gray-300 font-light leading-relaxed max-w-xl">
                  Access your personalized dashboard, project updates, and
                  secure documents through our centralized portal.
                </p>
              </div>
              <Link
                to="/login"
                className="px-8 py-4 bg-primary-gold text-primary-black font-semibold text-center hover:bg-primary-gold-light transition-colors whitespace-nowrap flex items-center gap-2"
              >
                <User className="w-5 h-5" /> Login Portal
              </Link>
            </div>
          </div>

          {/* Business Section (Bottom) */}
          <div
            id="business"
            className="scroll-mt-32 pt-20 border-t border-white/10"
          >
            <div className="mb-16">
              <h2 className="text-sm text-primary-gold uppercase tracking-widest font-semibold mb-3">
                Our Operations
              </h2>
              <h3 className="text-3xl font-brand font-bold text-white mb-6">
                Business & Services
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {company.services.map((service, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-gray-300 bg-primary-blue-dark/30 p-4 border border-white/5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary-gold shrink-0 mt-0.5" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="projects">
              <h3 className="text-2xl font-brand font-bold text-white mb-8 mt-16 scroll-mt-32">
                Noteworthy Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {company.projects.map((project: any, idx: number) => {
                  const content = (
                    <>
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-black/90 via-primary-black/20 to-transparent flex flex-col justify-end p-8">
                        <h4 className="text-xl font-brand font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
                          {project.name}
                        </h4>
                        <div className="flex items-center text-primary-gold text-sm font-semibold uppercase tracking-wider mt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all delay-75">
                          Explore Details <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </>
                  );

                  if (project.link) {
                    return (
                      <Link
                        key={idx}
                        to={project.link}
                        className="group relative overflow-hidden bg-primary-blue-dark block cursor-pointer"
                      >
                        {content}
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={idx}
                      className="group relative overflow-hidden bg-primary-blue-dark cursor-default"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
