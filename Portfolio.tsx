import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Calendar, Building, HardHat } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "Eco-Tech Office Park",
    category: "Commercial Infrastructure",
    location: "Salt Lake Sector V, Kolkata",
    date: "2025 (Expected)",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    division: "SK Industrial Plaza",
    description:
      "A state-of-the-art, LEED Platinum certified IT park offering 1.2 million sq ft of premium workspace. Designed for next-generation tech companies with biophilic elements and smart building management systems.",
  },
  {
    id: 2,
    title: "Haldia Logistics Node",
    category: "Industrial Construction",
    location: "Haldia, West Bengal",
    date: "2024",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8ed7c663e0?q=80&w=2070&auto=format&fit=crop",
    division: "SK Construction",
    description:
      "A massive logistics and warehousing facility spanning 50 acres. Includes cold storage capabilities, automated sorting systems, and direct rail freight access.",
  },
  {
    id: 3,
    title: "The Zenith Residences",
    category: "Luxury Residential",
    location: "New Town, Rajarhat",
    date: "2023",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1935&auto=format&fit=crop",
    division: "SK Real Estate Developer",
    description:
      "Ultra-luxury residential project featuring 3 towers of 40 stories each. Offers panoramic views, private elevators, and an expansive clubhouse spanning 50,000 sq ft.",
  },
  {
    id: 4,
    title: "Eastern Steel Plant Expansion",
    category: "Heavy Civil Works",
    location: "Durgapur",
    date: "2022",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    division: "SK Enterprise",
    description:
      "Expansion of existing steel manufacturing facilities, including blast furnace foundations, integrated raw material handling, and associated structural works.",
  },
  {
    id: 5,
    title: "Financial Hub Center",
    category: "Corporate Headquarters",
    location: "BBD Bagh, Kolkata",
    date: "2021",
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2070&auto=format&fit=crop",
    division: "SK Industrial Plaza",
    description:
      "A 25-story modern skyscraper built amidst heritage architecture, requiring complex deep foundation engineering and preservation techniques.",
  },
  {
    id: 6,
    title: "Coastal Highway Phase 2",
    category: "Infrastructure",
    location: "Digha - Mandarmani",
    date: "2020",
    image:
      "https://images.unsplash.com/photo-1463131336494-df0a28399587?q=80&w=2070&auto=format&fit=crop",
    division: "SK Construction",
    description:
      "A 45km stretch of elevated coastal highway designed to withstand cyclonic conditions while improving connectivity between major tourist destinations.",
  },
];

export default function Portfolio() {
  return (
    <div className="flex flex-col bg-primary-black min-h-screen pt-12 md:pt-24 pb-24">
      {/* Header */}
      <div className="bg-primary-blue-dark py-20 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Our Portfolio
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed font-light">
            A showcase of our landmark projects across commercial, industrial,
            and luxury residential sectors. Building the future, one milestone
            at a time.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="container mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group bg-primary-blue-dark border border-white/5 overflow-hidden flex flex-col hover:border-primary-gold/30 transition-colors"
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 bg-primary-black px-4 py-2 text-xs text-primary-gold uppercase tracking-wider font-bold">
                  {project.category}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-primary-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 font-light mb-8 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-500 font-medium">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary-gold" />{" "}
                    {project.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary-gold" />{" "}
                    {project.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-primary-gold" />{" "}
                    {project.division}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-primary-gold p-12 text-center rounded-sm clip-diagonal">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-black mb-4">
            Have a project in mind?
          </h2>
          <p className="text-primary-black/80 mb-8 max-w-xl mx-auto font-medium">
            Let's discuss how our expertise can bring your vision into reality.
            We are ready for your next big challenge.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-black text-white font-bold hover:bg-white hover:text-primary-black transition-colors"
          >
            Start a Conversation <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
