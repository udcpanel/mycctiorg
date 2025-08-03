import React, { useEffect, useState, useRef } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/web/PublicLayout';
import Step1PersonalInfo from './AdmissionSteps/Step1PersonalInfo';
import Step2SelectCourse from './AdmissionSteps/Step2SelectCourse';
import Step3AddressInfo from './AdmissionSteps/Step3AddressInfo';
import Step4EducationID from './AdmissionSteps/Step4EducationID';
import Step5ReferralPhoto from './AdmissionSteps/Step5ReferralPhoto';
import Step6ReviewPayment from './AdmissionSteps/Step6Review';
import StepProgressBar from '@/components/web/StepProgressBar';
import { AnimatePresence, motion } from 'framer-motion';
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { FaArrowLeft, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

const steps = [
  'Personal Info',
  'Select Course',
  'Contact & Address',
  'Other Details',
  'Referral',
  'Review',
];

export default function Admission({ errors = {}, flash = {}, applicationNumber, old = {} }) {
  const { courses = [], batches = [] } = usePage().props;
  const [step, setStep] = useState(0);
  const totalSteps = steps.length;
  const [crop, setCrop] = useState(null);
  const [completedCrop, setCompletedCrop] = useState(null);
  const [showCropModal, setShowCropModal] = useState(false);
  const imgRef = useRef(null);
  const previewCanvasRef = useRef(null);

  const {
    data: form,
    setData,
    post,
    processing,
    errors: serverErrors,
    reset,
  } = useForm('admission_form', {
    application_number: applicationNumber || '',
    name: old.name || '',
    father_name: old.father_name || '',
    mother_name: old.mother_name || '',
    date_of_birth: old.date_of_birth || '',
    age: '',
    gender: old.gender || '',
    nationality: old.nationality || 'Bangladeshi',
    photo: null,
    course: old.course || '',
    course_title: old.course_title || '',
    course_id: old.course_id || '',
    course_fee: old.course_fee || '',
    batch: old.batch || '',
    preferred_batch_time: old.preferred_batch_time || '',
    present_address: old.present_address || '',
    permanent_address: old.permanent_address || '',
    same_address: old.same_address === '1' || old.same_address === true || false,
    contact_number: old.contact_number || '',
    email: old.email || '',
    educational_qualification: old.educational_qualification || '',
    occupation: old.occupation || '',
    religion: old.religion || '',
    nid_type: old.nid_type || '',
    nid_or_birth_or_passport: old.nid_or_birth_or_passport || '',
    referred_by: old.referred_by || '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [photoPreview, setPhotoPreview] = useState(null);
  const [referrerDetails, setReferrerDetails] = useState(null);
  const [flashError, setFlashError] = useState(flash.error || null);
  const combinedErrors = { ...formErrors, ...serverErrors };

  useEffect(() => {
    const savedStep = localStorage.getItem('admission_step');
    if (savedStep !== null) setStep(Number(savedStep));
  }, []);

  useEffect(() => {
    localStorage.setItem('admission_step', step);
  }, [step]);

  useEffect(() => {
    if (flashError) {
      const timer = setTimeout(() => setFlashError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [flashError]);

  useEffect(() => {
    if (form.same_address) {
      setData('permanent_address', form.present_address);
    }
  }, [form.same_address, form.present_address]);

  useEffect(() => {
    if (form.date_of_birth) {
      const birthDate = new Date(form.date_of_birth);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setData('age', age);
    } else {
      setData('age', '');
    }
  }, [form.date_of_birth]);

  useEffect(() => {
    const id = form.referred_by.trim();
    if (id.length === 6) {
      fetch(`/api/referrer/${id}`)
        .then(async (res) => {
          if (!res.ok) throw new Error('Not found');
          return res.json();
        })
        .then((data) => setReferrerDetails(data))
        .catch(() => setReferrerDetails(null));
    } else {
      setReferrerDetails(null);
    }
  }, [form.referred_by]);

  const onImageLoad = (img) => {
    imgRef.current = img;
    const minSize = Math.min(img.width, img.height);
    setCrop({
      unit: 'px',
      width: minSize,
      height: minSize,
      x: (img.width - minSize) / 2,
      y: (img.height - minSize) / 2,
      aspect: 1,
    });
  };

  const applyCropAndResize = () => {
    if (!completedCrop || !imgRef.current || !previewCanvasRef.current) {
      return;
    }

    const canvas = previewCanvasRef.current;
    const image = imgRef.current;
    const crop = completedCrop;

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    const ctx = canvas.getContext('2d');
    const pixelRatio = window.devicePixelRatio;

    canvas.width = 300 * pixelRatio;
    canvas.height = 300 * pixelRatio;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      300,
      300
    );

    canvas.toBlob((blob) => {
      if (!blob) return;
      
      const fileName = `cropped-${Date.now()}.jpg`;
      const file = new File([blob], fileName, { type: 'image/jpeg' });
      
      setData('photo', file);
      
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoPreview(reader.result);
        setShowCropModal(false);
      };
      reader.readAsDataURL(blob);
    }, 'image/jpeg', 0.9);
  };

  const sanitizeInput = (value, fieldName) => {
    const englishOnlyFields = ['name', 'father_name', 'mother_name', 'nationality', 'occupation'];
    
    if (englishOnlyFields.includes(fieldName)) {
      const cleanedValue = value.replace(/[^a-zA-Z\s\-']/g, '');
      
      const banglaRegex = /[\u0980-\u09FF]/;
      if (banglaRegex.test(value)) {
        setFormErrors({
          ...formErrors,
          [fieldName]: "Bangla characters are not allowed in this field"
        });
        return cleanedValue;
      }
      
      return cleanedValue;
    }
    
    if (fieldName === 'email') {
      return value;
    }
    
    return value.replace(/[<>\\\/{}\[\]~`!@#$%^&*()_+=|;:"'?,]/g, '');
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    const charLimits = {
      name: 40,
      father_name: 40,
      mother_name: 40,
      present_address: 100,
      permanent_address: 100,
    };

    if (type === 'checkbox') {
      setData(name, checked);
    } else if (type === 'file') {
      if (files.length > 0) {
        const file = files[0];

        if (file.size > 5000000) {
          setFormErrors({ ...formErrors, photo: 'File size must be less than 5MB' });
          return;
        }

        if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
          setFormErrors({ ...formErrors, photo: 'Photo must be JPG or PNG image' });
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          setPhotoPreview(reader.result);
          setShowCropModal(true);
          setFormErrors({ ...formErrors, photo: '' });
        };
        reader.readAsDataURL(file);
      }
    } else {
      let newValue = value;

      newValue = sanitizeInput(newValue, name);

      if (name === 'referred_by' || name === 'contact_number') {
        newValue = newValue.replace(/\D/g, '');
      }

      if (charLimits[name]) newValue = newValue.slice(0, charLimits[name]);

      if (name === 'email') {
        setData(name, newValue.trim());
      } else if (name === 'course') {
        const selected = courses.find((c) => c.title === newValue);

        setData((prev) => ({
          ...prev,
          course: newValue,
          course_title: selected?.title || '',
          course_id: selected?.course_id || '',
          course_fee: selected?.course_fee || '',
        }));
      } else {
        setData(name, newValue);
      }

      if (formErrors[name]) {
        const newErrors = { ...formErrors };
        delete newErrors[name];
        setFormErrors(newErrors);
      }
    }
  };

  const validateStepFields = (stepIndex) => {
    const errors = {};
    const requiredFieldsPerStep = [
      ['name', 'father_name', 'mother_name', 'date_of_birth', 'gender', 'nationality', 'photo'],
      ['course_id', 'batch', 'preferred_batch_time'],
      ['present_address', 'permanent_address', 'contact_number'],
      ['educational_qualification', 'occupation', 'religion', 'nid_type', 'nid_or_birth_or_passport'],
      [],['data_confirmation']
    ];

    requiredFieldsPerStep[stepIndex].forEach((field) => {
      if (!form[field] || (Array.isArray(form[field]) && form[field].length === 0)) {
        errors[field] = 'This field is required';
      }
    });

    const englishOnlyFields = ['name', 'father_name', 'mother_name', 'nationality', 'occupation', 'present_address', 'permanent_address', 'transaction_id'];
    englishOnlyFields.forEach(field => {
      if (form[field]) {
        const banglaRegex = /[\u0980-\u09FF]/;
        if (banglaRegex.test(form[field])) {
          errors[field] = 'Bangla characters are not allowed in this field';
        }
        
        if (['name', 'father_name', 'mother_name'].includes(field) && /\d/.test(form[field])) {
          errors[field] = 'Numbers are not allowed in this field';
        }
        
        if (/[<>\\\/{}\[\]~`!@#$%^&*()_+=|;:"'?,]/.test(form[field])) {
          errors[field] = 'Special characters are not allowed in this field';
        }
      }
    });

    if (stepIndex === 2) {
      const banglaMobileRegex = /^01[3-9]\d{8}$/;
      if (form.contact_number && !banglaMobileRegex.test(form.contact_number)) {
        errors.contact_number = 'Invalid mobile number (must be 11 digits starting with 013-019)';
      }
      
      // Only validate email if it's a non-empty string
      if (form.email !== null && typeof form.email === 'string' && form.email.trim().length > 0) {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const normalizedEmail = form.email.trim().toLowerCase();
        
        if (!emailRegex.test(normalizedEmail)) {
          if (!normalizedEmail.includes('@')) {
            errors.email = 'Missing @ symbol in email address';
          } else if (normalizedEmail.indexOf('@') === 0) {
            errors.email = 'Missing username before @';
          } else if (normalizedEmail.indexOf('@') === normalizedEmail.length - 1) {
            errors.email = 'Missing domain after @';
          } else if (!normalizedEmail.includes('.', normalizedEmail.indexOf('@'))) {
            errors.email = 'Missing domain extension (e.g., .com) after @';
          } else if (normalizedEmail.endsWith('.')) {
            errors.email = 'Domain extension cannot end with a dot';
          } else if (normalizedEmail.includes('..')) {
            errors.email = 'Email cannot contain consecutive dots';
          } else if (normalizedEmail.includes(' ')) {
            errors.email = 'Email cannot contain spaces';
          } else {
            errors.email = 'Please enter a valid email address (e.g., example@domain.com)';
          }
        }
      }
    }

    if (stepIndex === 3) {
      if (form.nid_type && form.nid_or_birth_or_passport) {
        if (form.nid_type === 'NID') {
          if (!/^\d{10}$|^\d{13}$|^\d{17}$/.test(form.nid_or_birth_or_passport)) {
            errors.nid_or_birth_or_passport = 'NID must be 10, 13 or 17 digits';
          }
        } else if (form.nid_type === 'Birth Certificate') {
          if (!/^\d{17}$/.test(form.nid_or_birth_or_passport)) {
            errors.nid_or_birth_or_passport = 'Birth Certificate must be 17 digits';
          }
        } 
      }
    }

    if (stepIndex === 4) {
      if (form.referred_by) {
        if (!/^\d{6}$/.test(form.referred_by)) {
          errors.referred_by = 'Referral ID must be exactly 6 digits';
        } else if (referrerDetails === null) {
          errors.referred_by = 'Invalid referral ID';
        }
      }
    }

    return errors;
  };

  const validateStep = () => {
    const errors = validateStepFields(step);
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    post('/admission/apply', {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => {
        localStorage.removeItem('admission_step');
        reset();
        setStep(0); // Reset step to 0 after successful submission
      },
    });
  };

  const nextStep = () => {
    if (validateStep()) {
      if (step < totalSteps - 1) {
        setStep(step + 1);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setFormErrors({});
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const renderStep = () => {
    const commonProps = { form, handleChange, errors: combinedErrors };
    switch (step) {
      case 0:
        return <Step1PersonalInfo {...commonProps} photoPreview={photoPreview} />;
      case 1:
        return <Step2SelectCourse {...commonProps} courses={courses} batches={batches} />;
      case 2:
        return <Step3AddressInfo {...commonProps} />;
      case 3:
        return <Step4EducationID {...commonProps} />;
      case 4:
        return <Step5ReferralPhoto {...commonProps} referrerDetails={referrerDetails} />;
      case 5:
        return (
          <Step6ReviewPayment
            {...commonProps}
            photoPreview={photoPreview}
            paymentAccounts={{ Cash: 'Pay directly at office' }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <PublicLayout>
      {/* SEO Metadata */}
      <Head>
        <title>Online Admission Form - Chittagong Computer Technology Institute (CCTI)</title>
        <meta name="description" content="Apply online to CCTI - Chittagong's premier IT training institute. Join our courses in Web Development, Graphics Design, Digital Marketing and more with easy 6-step application process." />
        <meta name="keywords" content="CCTI admission, Chittagong Computer Technology Institute, IT course application, online admission form, computer training Bangladesh, CCTI courses" />
        <meta property="og:title" content="Online Admission - Chittagong Computer Technology Institute" />
        <meta property="og:description" content="Apply now to CCTI's industry-leading IT courses with our simple online admission process" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ccti.edu.bd/admission" />
        <link rel="canonical" href="https://ccti.edu.bd/admission" />
      </Head>

      <div className="bg-gray-100 py-10 min-h-screen flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-4 w-full">

          {flashError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6 text-center" role="alert">
              <strong className="font-bold">Error!</strong>
              <span className="block sm:inline"> {flashError}</span>
            </div>
          )}

          <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10 tracking-tight">
            Application For Admission
          </h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl max-w-5xl mx-auto border border-gray-200"
            encType="multipart/form-data"
            noValidate
            aria-labelledby="admission-form-heading"
          >          
            <StepProgressBar steps={steps} currentStep={step} onStepClick={(idx) => setStep(idx)} />

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-8"
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between mt-10 pt-6 border-t border-gray-200">
              {step > 0 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                  aria-label="Go to previous step"
                >
                  <FaArrowLeft className="mr-2" /> Back
                </button>
              )}
              {step < totalSteps - 1 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="ml-auto flex items-center px-6 py-3 bg-[#FF2323] text-white rounded-lg hover:bg-red-700 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  aria-label="Go to next step"
                >
                  Next <FaArrowRight className="ml-2" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="ml-auto flex items-center px-6 py-3 bg-[#FF2323] text-white rounded-lg hover:bg-red-700 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  disabled={processing}
                  aria-label="Submit application"
                >
                  {processing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit <FaCheckCircle className="ml-2" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Image Cropping Modal */}
      {showCropModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-2xl w-full transform transition-all duration-300 scale-100 opacity-100">
            <h3 className="text-2xl font-semibold text-gray-800 mb-5 text-center">Crop and Resize Your Photo (300×300px)</h3>
            
            <div className="mb-6 flex justify-center">
              <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={1}
                minWidth={100}
                minHeight={100}
                ruleOfThirds
              >
                <img
                  ref={imgRef}
                  src={photoPreview}
                  onLoad={(e) => onImageLoad(e.currentTarget)}
                  alt="Crop preview"
                  style={{ maxHeight: '60vh', maxWidth: '100%', height: 'auto' }}
                  className="rounded-lg shadow-md"
                />
              </ReactCrop>
            </div>
            
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => {
                  setShowCropModal(false);
                  setPhotoPreview(null);
                  setData('photo', null);
                }}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                aria-label="Cancel photo upload"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyCropAndResize}
                className="px-6 py-3 bg-[#FF2323] text-white rounded-lg hover:bg-red-700 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                aria-label="Apply photo crop"
              >
                Apply Crop
              </button>
            </div>
            
            <canvas
              ref={previewCanvasRef}
              style={{ display: 'none' }}
              aria-hidden="true"
            />
          </div>
        </div>
      )}
    </PublicLayout>
  );
}