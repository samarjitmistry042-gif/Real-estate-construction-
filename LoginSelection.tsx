import React from 'react';
import { Link } from 'react-router-dom';
import { User, Briefcase, ArrowRight } from 'lucide-react';

export default function LoginSelection() {
  return (
    <div className="flex flex-col bg-primary-black min-h-[calc(100vh-theme(spacing.24))] pt-12 md:pt-24 pb-24 items-center justify-center">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-brand font-bold text-white mb-6">Welcome Back</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Please select your portal to continue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            to="/login/client"
            className="bg-primary-blue-dark border border-white/5 p-8 md:p-12 group hover:border-primary-gold/50 transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 bg-primary-black rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <User className="w-10 h-10 text-primary-gold" />
            </div>
            <h3 className="text-2xl font-brand font-bold text-white mb-4 group-hover:text-primary-gold transition-colors">Client Portal</h3>
            <p className="text-gray-400 mb-8 max-w-sm mx-auto">
              Access your personalized dashboard, track project updates, manage documents, and connect with our team.
            </p>
            <div className="flex items-center justify-center text-primary-gold text-sm font-semibold uppercase tracking-wider mt-auto">
              Client Login <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            to="/login/employee"
            className="bg-primary-blue-dark border border-white/5 p-8 md:p-12 group hover:border-primary-gold/50 transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 bg-primary-black rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Briefcase className="w-10 h-10 text-primary-gold" />
            </div>
            <h3 className="text-2xl font-brand font-bold text-white mb-4 group-hover:text-primary-gold transition-colors">Employee Portal</h3>
            <p className="text-gray-400 mb-8 max-w-sm mx-auto">
              Secure access for SK Group employees to manage internal operations, HR tools, and project administration.
            </p>
            <div className="flex items-center justify-center text-primary-gold text-sm font-semibold uppercase tracking-wider mt-auto">
              Employee Login <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
