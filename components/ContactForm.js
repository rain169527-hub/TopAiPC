'use client'

import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    companySize: '',
    budget: '',
    useCase: '',
    timeline: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      if (response.ok) {
        setSubmitted(true)
      }
    } catch (error) {
      console.error('Submission error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (submitted) {
    return (
      <div className="bg-card border border-gray-800 rounded-xl p-8 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
        <p className="text-gray-400">
          We've received your inquiry and will contact you within 24 hours.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-gray-800 rounded-xl p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="block text-gray-300 mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors"
            placeholder="John Doe"
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-gray-300 mb-2">Company Name *</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors"
            placeholder="Your Company"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-300 mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors"
            placeholder="john@company.com"
          />
        </div>

        {/* Company Size */}
        <div>
          <label className="block text-gray-300 mb-2">Company Size</label>
          <select
            name="companySize"
            value={formData.companySize}
            onChange={handleChange}
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors"
          >
            <option value="">Select size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="500+">500+ employees</option>
          </select>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-gray-300 mb-2">Budget Range</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors"
          >
            <option value="">Select budget</option>
            <option value="15k-30k">$15,000 - $30,000</option>
            <option value="30k-50k">$30,000 - $50,000</option>
            <option value="50k-100k">$50,000 - $100,000</option>
            <option value="100k+">$100,000+</option>
          </select>
        </div>

        {/* Timeline */}
        <div>
          <label className="block text-gray-300 mb-2">Timeline</label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors"
          >
            <option value="">Select timeline</option>
            <option value="immediate">Immediate</option>
            <option value="1-3months">1-3 months</option>
            <option value="3-6months">3-6 months</option>
            <option value="6+months">6+ months</option>
          </select>
        </div>

        {/* AI Use Case */}
        <div className="md:col-span-2">
          <label className="block text-gray-300 mb-2">AI Use Case *</label>
          <input
            type="text"
            name="useCase"
            value={formData.useCase}
            onChange={handleChange}
            required
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors"
            placeholder="e.g., LLM inference, computer vision, training pipelines"
          />
        </div>

        {/* Message */}
        <div className="md:col-span-2">
          <label className="block text-gray-300 mb-2">Additional Details</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full bg-[#0B0F17] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-[#0066FF] focus:outline-none transition-colors resize-none"
            placeholder="Tell us more about your requirements..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 mt-6 disabled:opacity-50"
      >
        {loading ? (
          <span>Submitting...</span>
        ) : (
          <>
            <span>Submit Inquiry</span>
            <Send className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  )
}