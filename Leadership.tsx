import React from "react";
import { ArrowRight, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const LEADERS = [
  {
    id: 1,
    name: "Nasir Sheikh",
    title: "Founder & Chief Executive Officer",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
    bio: "With over two decades of experience in real estate and infrastructure development, Nasir founded SK Group with a vision to redefine the skyline of Eastern India. His strategic foresight and unwavering commitment to quality have been the cornerstone of our rapid expansion across commercial, industrial, and residential sectors.",
  },
  {
    id: 2,
    name: "Aisha Rahman",
    title: "Chief Operating Officer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
    bio: "Aisha oversees the daily operations and project management across all three divisions. Her expertise in operational efficiency, lean construction methodologies, and supply chain optimization ensures that our multi-million dollar projects are delivered flawlessly.",
  },
  {
    id: 3,
    name: "Vikram Chatterjee",
    title: "Chief Financial Officer",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop",
    bio: "Vikram brings 15+ years of corporate finance experience to SK Group. He leads our financial strategy, risk management, and capital allocation, ensuring robust financial health and fueling our ambitious acquisition and expansion directives.",
  },
  {
    id: 4,
    name: "Priya Sen",
    title: "Head of Architecture & Design",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
    bio: "Spearheading our design philosophy, Priya ensures every SK property is a masterclass in modern architecture and sustainability. An alumnus of IIT Kharagpur, she pioneers the integration of biophilic design in our commercial spaces.",
  },
];

export default function Leadership() {
  return (
    <div className="flex flex-col bg-primary-black min-h-screen pt-12 md:pt-24 pb-24">
      {/* Header */}
      <div className="bg-primary-blue-dark py-20 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Our Leadership
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Guided by visionaries and industry veterans. Meet the minds driving
            SK Group's legacy of excellence and innovation across Bengal and
            beyond.
          </p>
        </div>
      </div>

      {/* Leadership Grid */}
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="flex flex-col gap-20">
          {LEADERS.map((leader, index) => (
            <div
              key={leader.id}
              className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="w-full md:w-2/5">
                <div className="aspect-[3/4] overflow-hidden relative border border-white/10 group rounded-sm clip-diagonal">
                  <div className="absolute inset-0 bg-primary-gold opacity-0 group-hover:opacity-10 transition-opacity z-10 duration-500"></div>
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
              <div className="w-full md:w-3/5 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">
                  {leader.name}
                </h3>
                <p className="text-primary-gold uppercase tracking-wider font-semibold text-sm mb-6">
                  {leader.title}
                </p>
                <div className="w-12 h-1 bg-white/10 mb-8"></div>
                <p className="text-gray-300 font-light leading-relaxed text-lg mb-8">
                  {leader.bio}
                </p>
                <div className="flex items-center gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-white hover:border-white hover:bg-white/5 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-white hover:border-white hover:bg-white/5 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-primary-blue-dark border border-white/5 p-12 text-center text-white">
          <h2 className="text-3xl font-serif font-bold mb-4">
            Join Our Journey
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            We are always looking for exceptional talent to join our visionary
            team across development, engineering, and management.
          </p>
          <Link
            to="/career"
            className="inline-flex items-center justify-center px-8 py-3 border border-primary-gold text-primary-gold font-bold hover:bg-primary-gold hover:text-primary-black transition-colors uppercase tracking-wider text-sm"
          >
            Explore Careers <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
