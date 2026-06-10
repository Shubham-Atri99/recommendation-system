"use client";

import { useState } from "react";

const QUALIFICATIONS = [
  "High School / 10+2",
  "Diploma",
  "Bachelor's Degree",
  "Master's Degree",
  "MBA",
  "PhD",
  "Other",
];

const EXPERIENCE_RANGES = [
  { label: "Less than 1 year", value: "0" },
  { label: "1–3 years", value: "2" },
  { label: "3–5 years", value: "4" },
  { label: "5–10 years", value: "7" },
  { label: "10+ years", value: "12" },
];

export default function UserForm({ onRecommendation }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    qualification: "",
    experience: "",
    profession: "",
    goal: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (!form.qualification) errs.qualification = "Select your qualification.";
    if (!form.experience) errs.experience = "Select your experience range.";
    if (!form.profession.trim()) errs.profession = "Current profession is required.";
    if (!form.goal.trim()) errs.goal = "Career goal is required.";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      onRecommendation(form, data.recommendation);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
      <h2 className="text-xl font-semibold mb-1">Your Profile</h2>
      <p className="text-white/40 text-sm mb-6">Fill in your details for a personalised recommendation.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Row: Full Name + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="Full Name"
            name="fullName"
            placeholder="Aryan Sharma"
            value={form.fullName}
            onChange={handleChange}
            error={errors.fullName}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="aryan@example.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            label="Highest Qualification"
            name="qualification"
            options={QUALIFICATIONS.map((q) => ({ label: q, value: q }))}
            value={form.qualification}
            onChange={handleChange}
            error={errors.qualification}
            placeholder="Select qualification"
          />
          <SelectField
            label="Years of Work Experience"
            name="experience"
            options={EXPERIENCE_RANGES}
            value={form.experience}
            onChange={handleChange}
            error={errors.experience}
            placeholder="Select range"
          />
        </div>

      
        <Field
          label="Current Profession"
          name="profession"
          placeholder="e.g. Software Engineer, Marketing Manager…"
          value={form.profession}
          onChange={handleChange}
          error={errors.profession}
        />

       
        <TextareaField
          label="Career Goal"
          name="goal"
          placeholder="e.g. I want to transition into AI research and eventually lead a lab…"
          value={form.goal}
          onChange={handleChange}
          error={errors.goal}
        />

        {errors.submit && (
          <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
            {errors.submit}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating your pathway…
            </>
          ) : (
            <>
              Get My Recommendation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
}



function Field({ label, name, type = "text", placeholder, value, onChange, error }) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/70 mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-white/5 border ${
          error ? "border-red-500/50" : "border-white/10"
        } rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-colors`}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, options, value, onChange, error, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/70 mb-1.5">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full bg-[#1a1d27] border ${
          error ? "border-red-500/50" : "border-white/10"
        } rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-colors appearance-none cursor-pointer`}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

function TextareaField({ label, name, placeholder, value, onChange, error }) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/70 mb-1.5">{label}</label>
      <textarea
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={3}
        className={`w-full bg-white/5 border ${
          error ? "border-red-500/50" : "border-white/10"
        } rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-colors resize-none`}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}