import React, { useEffect, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/web/PublicLayout';
import { CheckCircle, ClipboardCopy, ClipboardCheck, Home, CreditCard, Download } from 'lucide-react';

export default function AdmissionThankYou() {
  const { props } = usePage();
  const roll = props.roll;
  const pdfUrl = props.pdfUrl;

  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!roll) {
      window.location.replace('/admission');
    } else {
      setReady(true);
    }
  }, [roll]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roll);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!ready) return null; // ⛔ Don’t render anything if redirecting

  return (
    <PublicLayout title="Thank You">
      <Head title="Admission Submitted" />

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#FFDEE9] via-[#B5FFFC] to-[#FAF0F0] p-4">
        <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl w-full max-w-2xl p-10 md:p-14 text-center border border-gray-200">
          <CheckCircle size={72} strokeWidth={1.5} className="mx-auto text-[#10B981] mb-6 animate-bounce" />
          <h1 className="text-4xl font-extrabold text-[#FF2323] mb-4 tracking-tight">Thank You!</h1>
          <p className="text-xl text-gray-700 mb-6">
            Your admission application has been <span className="font-semibold text-[#10B981]">successfully submitted</span>.
          </p>

          {roll && (
            <>
              <div className="bg-gray-50 border border-dashed border-[#FF2323]/40 rounded-xl inline-block px-6 py-4 mb-3">
                <p className="text-sm text-gray-500 mb-1">Your Admission Roll</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl font-mono font-bold text-[#FF2323]">{roll}</span>
                  <button
                    onClick={handleCopy}
                    title="Copy Admission Roll"
                    className="text-[#FF2323] hover:text-red-600 transition-all"
                  >
                    {copied ? (
                      <ClipboardCheck className="w-5 h-5 animate-fade-in" />
                    ) : (
                      <ClipboardCopy className="w-5 h-5 animate-fade-in" />
                    )}
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-600 italic mb-4">
                Please store this roll carefully—you’ll need it for all future communication.
              </p>
            </>
          )}

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-4">
            {pdfUrl && (
              <a
              href={pdfUrl}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF2323] text-white font-semibold shadow-lg hover:bg-[#e32121] transition-all duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF2323]"
              download
            >
                <Download className="w-5 h-5" />
                Download Application
            </a>
            )}

            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#FF2323] border border-[#FF2323] font-semibold shadow-lg hover:bg-[#FF2323]/10 transition-all duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF2323]"
            >
              <Home className="w-5 h-5" /> Back to Home
            </a>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            We will contact you soon with further instructions. Have a great day!
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}
