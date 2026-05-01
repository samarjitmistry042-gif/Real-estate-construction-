import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  HardHat,
  Building2,
  Truck,
  Wrench,
  ShieldCheck,
  Zap,
} from "lucide-react";

const SERVICES = [
  {
    id: "heavy-civil",
    icon: HardHat,
    title: "Heavy Civil Engineering",
    division: "SK Construction",
    description:
      "We execute large-scale infrastructure projects including bridges, highways, and foundations for industrial plants. Our engineering teams utilize advanced methodologies for complex structural challenges.",
    features: [
      "Deep Foundation Systems",
      "Elevated Corridors",
      "Industrial civil structures",
      "Earthworks & Grading",
    ],
  },
  {
    id: "luxury-real-estate",
    icon: Building2,
    title: "Luxury Real Estate",
    division: "SK Real Estate Developer",
    description:
      "Developing premium residential complexes and high-end townships. We combine architectural brilliance with sustainable living to create landmark lifestyle destinations.",
    features: [
      "High-Rise Condominiums",
      "Integrated Townships",
      "Smart Home Integration",
      "Bespoke Amenities Planning",
    ],
  },
  {
    id: "logistics-infrastructure",
    icon: Truck,
    title: "Logistics & Warehousing",
    division: "SK Enterprise",
    description:
      "End-to-end development of modern logistics parks and warehousing facilities. From site selection and zoning to turnkey construction of Grade-A facilities.",
    features: [
      "Grade-A Warehouses",
      "Cold Storage Facilities",
      "Automated Sorting Hubs",
      "Multi-modal Connectivity",
    ],
  },
  {
    id: "commercial-spaces",
    icon: Building2,
    title: "Commercial Workspaces",
    division: "SK Industrial Plaza",
    description:
      "Designing and building next-generation IT parks, corporate headquarters, and commercial retail plazas that foster productivity and collaboration.",
    features: [
      "LEED Certified Buildings",
      "Biophilic Design",
      "Adaptive Reuse",
      "Commercial Plaza Development",
    ],
  },
  {
    id: "industrial-mep",
    icon: Zap,
    title: "Industrial MEP Services",
    division: "SK Enterprise",
    description:
      "Comprehensive Mechanical, Electrical, and Plumbing engineering services tailored for heavy industrial applications and large-scale manufacturing units.",
    features: [
      "HVAC Systems",
      "Industrial Piping",
      "High-Voltage Electrical",
      "Fire Suppression Systems",
    ],
  },
  {
    id: "project-management",
    icon: ShieldCheck,
    title: "Turnkey Project Management",
    division: "SK Group",
    description:
      "Acting as the principal contractor, we provide end-to-end project management consultancy, ensuring delivery within strict time and budget constraints.",
    features: [
      "Procurement Management",
      "Risk Assessment",
      "Quality Control Audits",
      "Timeline Optimization",
    ],
  },
];

export default function Services() {
  return (
    <div className="flex flex-col bg-primary-black min-h-screen pt-12 md:pt-24 pb-24">
      {/* Header */}
      <div className="bg-primary-blue-dark py-20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Comprehensive infrastructure solutions spanning heavy civil
            engineering, luxury developments, and industrial logistics across
            West Bengal.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-primary-blue-dark border border-white/5 p-8 md:p-12 hover:border-primary-gold/30 transition-colors flex flex-col h-full group"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-16 h-16 bg-white/5 rounded-sm flex items-center justify-center clip-diagonal group-hover:bg-primary-gold group-hover:text-primary-black transition-all">
                    <Icon className="w-8 h-8 text-primary-gold group-hover:text-primary-black transition-colors" />
                  </div>
                  <span className="bg-primary-black border border-white/10 px-4 py-1.5 text-xs text-primary-gold font-medium uppercase tracking-wider">
                    {service.division}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4 group-hover:text-primary-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed mb-8 flex-1">
                  {service.description}
                </p>

                <div className="border-t border-white/10 pt-8">
                  <h4 className="text-sm text-white font-bold mb-4 uppercase tracking-wider">
                    Key Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-400"
                      >
                        <div className="w-1.5 h-1.5 bg-primary-gold rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-primary-gold p-12 text-center rounded-sm clip-diagonal">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-black mb-4">
            Discuss Your Requirements
          </h2>
          <p className="text-primary-black/80 mb-8 max-w-xl mx-auto font-medium">
            Looking for specialized execution for your next infrastructure
            project? Get in touch with our expert consultants.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-black text-white font-bold hover:bg-white hover:text-primary-black transition-colors"
          >
            Request a Consultation <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
