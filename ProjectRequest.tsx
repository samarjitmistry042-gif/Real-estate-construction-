import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Send, CheckCircle2, ChevronLeft, Building2 } from 'lucide-react';
import { COMPANIES } from '../lib/constants';
import { cn } from '../lib/utils';

export default function ProjectRequest() {
  const { companyId } = useParams();
  const company = COMPANIES.find(c => c.id === companyId);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  if (!company) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col bg-primary-black min-h-screen pt-24 pb-24 items-center justify-center">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-4xl font-brand font-bold text-white mb-6">Project Request Received</h1>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            Thank you for reaching out to {company.name}. Our commercial project development team will review your requirements and a representative will contact you via WhatsApp and email to schedule a detailed consultation.
          </p>
          <Link
            to={`/company/${company.id}`}
            className="px-8 py-4 bg-primary-gold text-primary-black font-bold hover:bg-primary-gold-light transition-colors inline-block"
          >
            Back to {company.name}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-primary-black min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <Link to={`/company/${company.id}`} className="inline-flex items-center text-primary-gold hover:text-white transition-colors mb-8 text-sm font-semibold uppercase tracking-wider">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to {company.name}
        </Link>
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-brand font-bold text-white mb-4">Request a Project Build with {company.name}</h1>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            Whether it's a personal commercial project, a company corporate tower, or any major development, provide us with the details so we can start building excellence together.
          </p>
        </div>

        <div className="bg-primary-blue-dark border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Building2 className="w-32 h-32" />
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-8">
            {/* Client Details */}
            <div>
              <h3 className="text-xl font-brand font-bold text-primary-gold mb-6 border-b border-white/10 pb-4">Client Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Full Name / Key Contact <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="text"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="Enter full name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Entity / Company Name</label>
                  <input
                    type="text"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="Leave blank for personal projects"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Email Address <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="email"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="office@yourcompany.com"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Phone Number (WhatsApp) <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="tel"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div>
              <h3 className="text-xl font-brand font-bold text-primary-gold mb-6 border-b border-white/10 pb-4">Project Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Project Type <span className="text-primary-gold">*</span></label>
                  <select
                    required
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors appearance-none"
                  >
                    <option value="">Select Project Type</option>
                    <option value="Commercial Plaza">Commercial Plaza / Office Building</option>
                    <option value="Industrial Park">Industrial Park / Factory Setup</option>
                    <option value="Corporate Tower">Corporate Tower</option>
                    <option value="Residential Complex">Premium Residential Complex</option>
                    <option value="Logistics Hub">Warehouse / Logistics Hub</option>
                    <option value="Other">Other Infrastructure Project</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Estimated Budget <span className="text-primary-gold">*</span></label>
                  <select
                    required
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors appearance-none"
                  >
                    <option value="">Select Budget Range</option>
                    <option value="< 5 Cr">Under ₹5 Crore</option>
                    <option value="5-20 Cr">₹5 Crore - ₹20 Crore</option>
                    <option value="20-50 Cr">₹20 Crore - ₹50 Crore</option>
                    <option value="50-100 Cr">₹50 Crore - ₹100 Crore</option>
                    <option value="> 100 Cr">Above ₹100 Crore</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm text-gray-300 font-medium">Project Location / Address <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="text"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="Provide the exact location or city area"
                  />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm text-gray-300 font-medium">Detailed Description & Requirements <span className="text-primary-gold">*</span></label>
                  <textarea
                    required
                    rows={6}
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors resize-none"
                    placeholder="Describe your vision, required timeline, and specific needs for this project..."
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-white/10 flex justify-end">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className={cn(
                  "px-10 py-4 font-bold text-lg flex items-center justify-center gap-3 transition-colors",
                  status === 'submitting'
                    ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                    : "bg-primary-gold text-primary-black hover:bg-primary-gold-light"
                )}
              >
                {status === 'submitting' ? 'Submitting Request...' : 'Send Project Request'}
                {status !== 'submitting' && <Send className="w-5 h-5" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
