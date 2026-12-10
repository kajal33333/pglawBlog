

'use client';

import React, { useState } from 'react';
import { Baseurl } from '@/utils/constants';
export default function Newsletter() {
  const [newsletter, setNewsletter] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subscribe: false,
    consent: false,
  });

  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);

  const handleNewsletterChange = (e) => {
    const { name, value, type, checked } = e.target;

    setNewsletter((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));

    setNewsletterMessage('');
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setNewsletterMessage('');

    if (!newsletter.consent) {
      setNewsletterMessage(
        'Please consent to the collection and storage of your data.'
      );
      return;
    }

    setNewsletterSubmitting(true);

    try {
     

      const response = await fetch(`${Baseurl}/newsletter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: newsletter.firstName.trim(),
          lastName: newsletter.lastName.trim(),
          email: newsletter.email.trim(),
          subscribe: newsletter.subscribe,
          consent: newsletter.consent,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to submit the newsletter form.'
        );
      }

      if (
        result.id &&
        result.message?.toLowerCase().includes('saved, but')
      ) {
        setNewsletterMessage(result.message);
        return;
      }

      setNewsletterMessage(
        result.message ||
          'Thank you! Your newsletter form has been submitted successfully.'
      );

      setNewsletter({
        firstName: '',
        lastName: '',
        email: '',
        subscribe: false,
        consent: false,
      });
    } catch (error) {
      console.error('NEWSLETTER SUBMISSION ERROR:', error);

      setNewsletterMessage(
        error.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  const inputClass =
    "h-[52px] w-full min-w-0 border-0 border-b border-[#cfcfcf] rounded-none bg-transparent p-0 text-base font-normal font-['Open_Sans'] text-[#475569] shadow-none outline-none placeholder:text-[#777] focus:border-[#A78700] focus:ring-0";

  const checkboxClass =
    "mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer appearance-none rounded-[4px] border-2 border-[#d0d0d0] bg-[#fafafa] checked:border-[#A78700] checked:bg-[#A78700] checked:before:flex checked:before:items-center checked:before:justify-center checked:before:content-['✓'] checked:before:text-xs checked:before:font-bold checked:before:text-white";

  const labelTextClass =
    'min-w-0 break-words text-[14px] leading-[1.6] font-normal text-[#444] sm:text-[15px]';

  return (
    <section
      className="form_sec w-full bg-[#F1EDE6] py-8 sm:py-10 lg:py-12 footer-form"
      aria-labelledby="newsletter-heading"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* HEADING AND DESCRIPTION */}
        <div className="mb-5 grid grid-cols-1 items-center gap-3 md:grid-cols-[0.8fr_1.2fr] md:gap-6 lg:mb-6">
  <h2
    id="newsletter-heading"
    className="text-[26px] leading-[1.2] font-normal text-black sm:text-[30px] lg:text-[36px]"
  >
    Stay up to date
  </h2>

  <p className="w-full text-sm leading-6 font-normal text-stone-900 sm:text-base">
    Receive the latest news and updates from our lodges to learn more about each property, our conservation efforts and more.
  </p>
</div>

        {/* NEWSLETTER FORM */}
        <form
          onSubmit={handleNewsletterSubmit}
          className="w-full rounded-xl bg-[#F8F5EF] p-4 sm:p-6 lg:p-8"
        >
          {/* INPUT FIELDS */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 sm:gap-y-4">
            {/* FIRST NAME */}
            <div className="min-w-0">
              <label htmlFor="newsletter-firstName" className="sr-only">
                First name
              </label>

              <input
                id="newsletter-firstName"
                type="text"
                name="firstName"
                value={newsletter.firstName}
                onChange={handleNewsletterChange}
                placeholder="First name"
                autoComplete="given-name"
                maxLength={100}
                required
                className={inputClass}
              />
            </div>

            {/* LAST NAME */}
            <div className="min-w-0">
              <label htmlFor="newsletter-lastName" className="sr-only">
                Last name
              </label>

              <input
                id="newsletter-lastName"
                type="text"
                name="lastName"
                value={newsletter.lastName}
                onChange={handleNewsletterChange}
                placeholder="Last name"
                autoComplete="family-name"
                maxLength={100}
                required
                className={inputClass}
              />
            </div>

            {/* EMAIL */}
            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>

              <input
                id="newsletter-email"
                type="email"
                name="email"
                value={newsletter.email}
                onChange={handleNewsletterChange}
                placeholder="Email address"
                autoComplete="email"
                maxLength={254}
                required
                className={inputClass}
              />
            </div>
          </div>

          {/* NEWSLETTER SUBSCRIPTION */}
          <label className="mt-5 flex w-full cursor-pointer items-start gap-3 sm:mt-6">
            <input
              type="checkbox"
              name="subscribe"
              checked={newsletter.subscribe}
              onChange={handleNewsletterChange}
              className={checkboxClass}
            />

            <span className={labelTextClass}>
              Sign up to receive newsletters and blog posts from Pugdundee.
            </span>
          </label>

          {/* CONSENT */}
          <label className="mt-4 flex w-full cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              checked={newsletter.consent}
              onChange={handleNewsletterChange}
              required
              className={checkboxClass}
            />

            <span className={labelTextClass}>
              I consent to having this website store my submitted information
              so they can respond to my inquiry. *
            </span>
          </label>

          {/* SUBMIT BUTTON AND MESSAGE */}
          <div className="mt-6 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-start">
            <button
              type="submit"
              disabled={newsletterSubmitting}
              className="mt-1 w-full shrink-0 rounded-md bg-[#A78700] px-8 py-3 text-sm font-semibold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-[#947700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78700] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-10 sm:text-base"
            >
              {newsletterSubmitting ? 'Submitting...' : 'Submit'}
            </button>

            {newsletterMessage && (
              <p
                role="status"
                aria-live="polite"
                className="min-w-0 break-words pt-1 text-center text-sm leading-6 font-medium text-stone-700 sm:flex-1 sm:text-left"
              >
                {newsletterMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
