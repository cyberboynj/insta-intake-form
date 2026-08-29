"use client";
import React from "react";
import { useForm, ValidationError } from "@formspree/react";

export default function LeadForm() {
  const [state, handleSubmit] = useForm("mvkoojde");

  if (state.succeeded) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold text-slate-900">Thank You!</h2>
          <p className="mt-2 text-slate-600">
            Your inquiry has been received. We review applications daily and will get back to you shortly.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 flex justify-center items-center">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <div className="border-b border-slate-200 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Work With Us</h1>
          <p className="text-slate-600 text-sm mt-1">
            Software Solutions Inquiry Form
          </p>
        </div>

        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(e);
          }}
          className="space-y-5"
        >
          {/* Contact Details */}
          <div>
            <label className="block text-sm font-bold text-slate-800">Full Name *</label>
            <input 
              required 
              type="text" 
              name="name" 
              className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-800">Email Address *</label>
              <input 
                required 
                type="email" 
                name="email" 
                className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none" 
              />
              <ValidationError prefix="Email" field="email" errors={state.errors} />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-800">Instagram Handle / Web</label>
              <input 
                type="text" 
                name="handle" 
                placeholder="@yourbrand" 
                className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800">Company / Organization</label>
            <input 
              type="text" 
              name="company" 
              className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>

          {/* Project Fit & Scoring Questions */}
          <div>
            <label className="block text-sm font-bold text-slate-800">What are you looking to build/solve? *</label>
            <select 
              required 
              name="project_type" 
              className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="" className="text-slate-500">Select an option</option>
              <option value="Custom App" className="text-slate-900">Full Custom Software / Web App</option>
              <option value="Mobile App" className="text-slate-900">Mobile App Development</option>
              <option value="Fix/Enhancement" className="text-slate-900">Existing Product Enhancement / Bug Fixes</option>
              <option value="Consulting" className="text-slate-900">Technical Consulting / Strategy</option>
              <option value="Other" className="text-slate-900">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800">Project Details *</label>
            <textarea 
              required 
              name="description" 
              rows={3} 
              placeholder="Briefly describe the goal or problem..." 
              className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800">Estimated Timeline *</label>
            <select 
              required 
              name="timeline" 
              className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="" className="text-slate-500">Select timeline</option>
              <option value="Urgent (1-2 wks)" className="text-slate-900">ASAP / Urgently (1–2 weeks)</option>
              <option value="1 Month" className="text-slate-900">Within 1 month</option>
              <option value="1-3 Months" className="text-slate-900">1–3 months</option>
              <option value="Exploring" className="text-slate-900">Just exploring options / No rush</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800">Allocated Budget *</label>
            <select 
              required 
              name="budget" 
              className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="" className="text-slate-500">Select budget range</option>
              <option value="Under $2.5k" className="text-slate-900">Under $2,500</option>
              <option value="$2.5k-$5k" className="text-slate-900">$2,500 – $5,000</option>
              <option value="$5k-$10k" className="text-slate-900">$5,000 – $10,000</option>
              <option value="$10k-$25k" className="text-slate-900">$10,000 – $25,000</option>
              <option value="$25k+" className="text-slate-900">$25,000+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800">Are you the primary decision-maker? *</label>
            <select 
              required 
              name="decision_maker" 
              className="mt-1 w-full p-3 border border-slate-300 rounded-xl bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="" className="text-slate-500">Select option</option>
              <option value="Yes" className="text-slate-900">Yes, I make the final call</option>
              <option value="Co-decider" className="text-slate-900">I am co-deciding with a team/partner</option>
              <option value="Gathering Info" className="text-slate-900">No, I am gathering info for someone else</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={state.submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition duration-200 disabled:opacity-50"
          >
            {state.submitting ? "Submitting..." : "Submit Inquiry"}
          </button>
        </form>
      </div>
    </main>
  );
}