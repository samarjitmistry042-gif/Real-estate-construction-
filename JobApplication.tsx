import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Send, CheckCircle2, ChevronLeft, Upload, Building2 } from 'lucide-react';
import { COMPANIES } from '../lib/constants';
import { cn } from '../lib/utils';

export default function JobApplication() {
  const { companyId } = useParams();
  const company = COMPANIES.find(c => c.id === companyId);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [fileName, setFileName] = useState<string>('');
  const [fileError, setFileError] = useState<string>('');

  if (!company) {
    return <Navigate to="/" replace />;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const validTypes = [
        'application/pdf', 
        'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
        setFileError('Please upload a valid PDF, DOC, or DOCX file.');
        setFileName('');
        return;
      }
      
      // Max 5MB (5 * 1024 * 1024 bytes)
      if (file.size > 5 * 1024 * 1024) {
        setFileError('File size exceeds the 5MB limit.');
        setFileName('');
        return;
      }
      
      setFileName(file.name);
    } else {
      setFileName('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName) {
      setFileError('Please upload your resume.');
      return;
    }
    setStatus('submitting');
    // Simulated form submission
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
          <h1 className="text-4xl font-brand font-bold text-white mb-6">Application Submitted</h1>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            Thank you for applying to join {company.name}. Our HR department will carefully review your details and resume. We will be in touch shortly.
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
          <h1 className="text-4xl md:text-5xl font-brand font-bold text-white mb-4">Career at {company.name}</h1>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            Apply for respected positions within our company. Whether you are a fresher looking to build your career or an experienced professional, fill out the detailed form below.
          </p>
        </div>

        <div className="bg-primary-blue-dark border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Building2 className="w-32 h-32" />
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-8">
            {/* Personal Details */}
            <div>
              <h3 className="text-xl font-brand font-bold text-primary-gold mb-6 border-b border-white/10 pb-4">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Full Name <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="text"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Email Address <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="email"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Phone Number <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="tel"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Current Location <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="text"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="City, State"
                  />
                </div>
              </div>
            </div>

            {/* Professional Details */}
            <div>
              <h3 className="text-xl font-brand font-bold text-primary-gold mb-6 border-b border-white/10 pb-4">Professional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Experience Level <span className="text-primary-gold">*</span></label>
                  <select
                    required
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors appearance-none"
                  >
                    <option value="">Select Experience</option>
                    <option value="Fresher">Fresher (0 years) - Ready to learn</option>
                    <option value="1-3">1 - 3 Years</option>
                    <option value="3-5">3 - 5 Years</option>
                    <option value="5-10">5 - 10 Years</option>
                    <option value="10+">10+ Years - Leadership</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Desired Position / Role <span className="text-primary-gold">*</span></label>
                  <select
                    required
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors appearance-none"
                  >
                    <option value="">Select Position</option>
                    <option value="Civil Engineer">Civil Engineer</option>
                    <option value="Structural Engineer">Structural Engineer</option>
                    <option value="Architect">Architect / Designer</option>
                    <option value="Project Manager">Project Manager</option>
                    <option value="Site Supervisor">Site Supervisor</option>
                    <option value="Business Operations">Business Operations / Management</option>
                    <option value="Sales & Marketing">Sales & Marketing Representative</option>
                    <option value="Internship">Internship / Apprenticeship</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm text-gray-300 font-medium">Educational Background <span className="text-primary-gold">*</span></label>
                  <input
                    required
                    type="text"
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="Highest Degree, Major, Institution"
                  />
                </div>
              </div>
            </div>

            {/* Document & Message */}
            <div>
              <h3 className="text-xl font-brand font-bold text-primary-gold mb-6 border-b border-white/10 pb-4">Documents & Notes</h3>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Resume / CV <span className="text-primary-gold">*</span></label>
                  <div className="relative">
                    <input
                      required
                      type="file"
                      accept=".pdf,.doc,.docx"
                      id="resume-upload"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <label
                      htmlFor="resume-upload"
                      className={cn(
                        "flex flex-col items-center justify-center p-8 border-2 border-dashed transition-colors cursor-pointer",
                        fileName ? "border-primary-gold bg-primary-gold/5" : fileError ? "border-red-500 bg-red-500/5 hover:border-red-400" : "border-white/20 bg-primary-black hover:border-primary-gold/50"
                      )}
                    >
                      <Upload className={cn("w-10 h-10 mb-4", fileName ? "text-primary-gold" : fileError ? "text-red-500" : "text-gray-400")} />
                      {fileName ? (
                        <span className="text-white font-medium text-lg text-center break-all">{fileName}</span>
                      ) : (
                        <>
                          <span className="text-white font-medium mb-2 text-lg text-center">Click to upload your resume</span>
                          <span className="text-sm text-gray-500 text-center">PDF, DOC, or DOCX (Max 5MB)</span>
                        </>
                      )}
                    </label>
                    {fileError && <p className="text-red-500 text-sm mt-2">{fileError}</p>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-300 font-medium">Cover Letter / Additional Information</label>
                  <textarea
                    rows={6}
                    className="bg-primary-black border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-primary-gold transition-colors resize-none"
                    placeholder="Tell us about your career goals and why you want to join our company..."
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
                {status === 'submitting' ? 'Submitting Application...' : 'Send Application'}
                {status !== 'submitting' && <Send className="w-5 h-5" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
