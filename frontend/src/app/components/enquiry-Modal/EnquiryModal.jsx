


'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Baseurl } from '@/utils/constants';

export default function EnquiryModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    message: '',
  });

  const [submitMessage, setSubmitMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, isSubmitting]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitMessage('');
    setIsSuccess(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    if (isSubmitting) return;
  
    setIsSubmitting(true);
    setSubmitMessage('');
    setIsSuccess(false);
  
    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        'http://localhost:5991/api/v1';  

      const response = await fetch(
        `${Baseurl.replace(/\/$/, '')}/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.contactNumber.trim(),
            subject: 'Safari Enquiry',
            message: formData.message.trim(),
            hp: '',
          }),
        }
      );
  
      const data = await response.json().catch(() => ({}));
  
      if (!response.ok) {
        const validationErrors = data.errors
          ? Object.values(data.errors).join('. ')
          : '';
  
        throw new Error(
          validationErrors ||
            data.message ||
            'Unable to submit your enquiry. Please try again.'
        );
      }
  
      setIsSuccess(true);
      setSubmitMessage(
        'Thank you for contacting us! Your enquiry has been submitted successfully.'
      );
  
      setFormData({
        name: '',
        email: '',
        contactNumber: '',
        message: '',
      });
    } catch (error) {
      console.error('Enquiry submission error:', error);
  
      setIsSuccess(false);
      setSubmitMessage(
        error.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center
                 overflow-y-auto bg-black/60 p-4 sm:p-6"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !isSubmitting
        ) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        className="relative my-auto w-full max-w-[700px] 
                   rounded-[3px] shadow-2xl"
        style={{
          backgroundImage:
            " url('/denwa-popup.jpg')",
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close enquiry form"
          className="absolute -right-3 -top-3 z-50 flex h-9 w-9
           items-center justify-center rounded-full bg-white
           text-black shadow-md transition hover:bg-stone-200
           disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X size={22} />
        </button>

        <div className="px-5 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-8">
         
<div
  id="enquiry-modal-title"
  className=" font-['Raleway',sans-serif] mb-8 pr-5 text-center text-xl font-normal leading-snug text-white normal-case sm:text-[25px]"
>
  Planning for a safari, why not do it in style..!!
</div>


          <form onSubmit={handleSubmit} className="space-y-10">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              aria-label="Name"
              autoComplete="name"
              minLength={5}
              maxLength={150}
              required
              disabled={isSubmitting}
              className="h-[42px] w-full rounded-[5px]
              border border-white
              !bg-[#0000007a]
              px-[18px] text-base !text-white
              shadow-none outline-none
              placeholder:!text-white
              focus:!bg-[#0000007a]
              focus:border-blue-400 focus:border-dotted"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              aria-label="Email"
              autoComplete="email"
              maxLength={254}
              required
              disabled={isSubmitting}
              className="h-[42px] w-full rounded-[5px]
              border border-white
              !bg-[#0000007a]
              px-[18px] text-base !text-white
              shadow-none outline-none
              placeholder:!text-white
              focus:!bg-[#0000007a]
              focus:border-blue-400 focus:border-dotted"
            />

            <input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Contact Number"
              aria-label="Contact Number"
              autoComplete="tel"
              inputMode="tel"
              pattern="[+]?[0-9 ()-]{7,20}"
              required
              disabled={isSubmitting}
              className="h-[42px] w-full rounded-[5px]
              border border-white
              !bg-[#0000007a]
              px-[18px] text-base !text-white
              shadow-none outline-none
              placeholder:!text-white
              focus:!bg-[#0000007a]
              focus:border-blue-400 focus:border-dotted"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              aria-label="Message"
              rows={3}
              minLength={10}
              required
              disabled={isSubmitting}
              className="h-[70px] w-full rounded-[5px]
             border border-white
              !bg-[#0000007a]
              px-[18px] pt-3 text-base !text-white
              shadow-none outline-none
              placeholder:!text-white
              focus:!bg-[#0000007a]
              focus:border-blue-400 focus:border-dotted"
            />

            <div className="flex justify-center pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-w-[140px] rounded-full border-2
                           border-[#EFD568] bg-[#A78700] px-6 py-2
                           text-sm font-medium tracking-wider text-white
                           transition hover:bg-[#927400]
                           disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'SENDING...' : 'SUBMIT'}
              </button>
            </div>

            {submitMessage && (
              <p
                role="status"
                aria-live="polite"
                className={`text-center text-sm ${
                  isSuccess ? 'text-green-200' : 'text-red-200'
                }`}
              >
                {submitMessage}
              </p>
            )}

            {isSuccess && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white px-5 py-2
                             text-sm text-white transition hover:bg-white/10"
                >
                  CLOSE
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}