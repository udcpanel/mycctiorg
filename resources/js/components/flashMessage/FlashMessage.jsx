import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function FlashMessage() {
  const { flash } = usePage().props;
  const [message, setMessage] = useState(null);
  const [type, setType] = useState(null);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (typeof flash.success === 'string' && flash.success.trim()) {
      setMessage(flash.success.trim());
      setType('success');
      setVisible(true);
      setClosing(false);
    } else if (typeof flash.error === 'string' && flash.error.trim()) {
      setMessage(flash.error.trim());
      setType('error');
      setVisible(true);
      setClosing(false);
    }
  }, [flash]);

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => handleClose(), 3000);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => setVisible(false), 300); // match your animation time
  };

  if (!visible || !message) return null;

  const isSuccess = type === 'success';
  const isError = type === 'error';

  return (
    <div
      className={`fixed top-6 right-6 z-50 max-w-sm w-full
        ${isSuccess ? 'bg-green-50 border-green-500 text-green-800' : ''}
        ${isError ? 'bg-red-50 border-red-500 text-red-800' : ''}
        border-l-4 rounded-xl shadow-lg transition-opacity duration-500 ease-out
        ${closing ? 'animate-drop-out' : 'animate-drop-in'}`}
    >
      <div className="p-2 flex items-start gap-4">
        <div className={`p-2 rounded-full mt-1 ${isSuccess ? 'bg-green-100' : 'bg-red-100'}`}>
          {isSuccess ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          )}
        </div>
        <div className="flex-1">
          <div className="font-semibold text-lg">{type === 'success' ? 'Success' : 'Error'}</div>
          <div className="text-sm">{message}</div>
        </div>
        <button
          onClick={handleClose}
          className={`text-xl leading-none ${
            isSuccess ? 'text-green-600 hover:text-green-800' : 'text-red-600 hover:text-red-800'
          }`}
        >
          &times;
        </button>
      </div>
    </div>
  );
}
