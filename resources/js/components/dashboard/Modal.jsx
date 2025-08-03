import React, { useEffect } from 'react';
export default function Modal({
  show,
  onClose,
  maxWidth = '2xl',
  flashMessage = null,
  children,
}) {
  useEffect(() => {
    function onEsc(e) {
      if (e.key === 'Escape') onClose();
    }
    if (show) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
    };
  }, [show, onClose]);


  if (!show) return null;

  const maxWidthClass = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  }[maxWidth] || 'max-w-5xl';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className={`bg-white dark:bg-gray-900 rounded shadow-lg w-full mx-4 ${maxWidthClass} max-h-[90vh] overflow-auto`}>
        <div className="p-4">
          <button
            onClick={onClose}
            className="float-right text-gray-600 hover:text-gray-900 dark:hover:text-white"
            aria-label="Close modal"
          >
            ✕
          </button>


          <div className="clear-both">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
