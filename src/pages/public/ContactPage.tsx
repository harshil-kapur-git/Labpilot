import React, { useState } from 'react';
import { SEOHead } from '../../components/SEOHead';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <SEOHead
        title="Contact — LabPilot"
        description="Get in touch with the LabPilot team for feedback, curriculum suggestions, or institutional inquiries."
        canonicalPath="/contact"
      />
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-14">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Contact</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-8">
          Have feedback on a question, found a bug, or want to suggest a curriculum module?
        </p>

        {submitted ? (
          <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm">
            Thank you for your message. This demo stores no external form submissions; for production deployments, connect your preferred form endpoint.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                required
                className="w-full px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                rows={4}
                required
                className="w-full px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </>
  );
};
