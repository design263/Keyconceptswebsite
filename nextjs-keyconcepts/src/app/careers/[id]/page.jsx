// 'use client'

// import LayoutWrapper from '@/components/layout-wrapper'
// import { motion } from 'motion/react'
// import {
//   ArrowLeft,
//   MapPin,
//   Clock,
//   Briefcase,
//   DollarSign,
//   Users,
//   CheckCircle,
//   FileText,
//   Share2,
//   Bookmark,
// } from 'lucide-react'
// import Link from 'next/link'
// import { notFound } from 'next/navigation'
// import { use } from 'react'
// import { useState, useEffect } from 'react'

// import { api, endpoints } from '@/lib/api'

// function JobDetailPage({ params }) {
//   const resolvedParams = use(params)
//   const [job, setJob] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [applicationForm, setApplicationForm] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     linkedin: '',
//     coverLetter: ''
//   })

//   useEffect(() => {
//     const fetchJob = async () => {
//       try {
//         const data = await api.get(endpoints.JOB_BY_ID(resolvedParams.id))
//         setJob({
//           id: data._id || data.id,
//           title: data.title,
//           department: data.department,
//           location: data.location,
//           type: data.employmentType || data.type,
//           salary: data.salary || "Competitive",
//           experience: data.experience || "Not specified",
//           skills: data.requirements || data.skills || [],
//           description: data.description,
//           responsibilities: data.responsibilities?.length ? data.responsibilities : [],
//           requirements: data.requirements?.length ? data.requirements : [],
//           niceToHave: data.niceToHave?.length ? data.niceToHave : [],
//           benefits: data.benefits?.length ? data.benefits : ["Competitive benefits package"],
//         })
//       } catch (error) {
//         console.error('Error fetching job:', error)
//         notFound()
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchJob()
//   }, [resolvedParams.id])

//   const submitApplication = async (e) => {
//     e.preventDefault()
//     if (isSubmitting) return // Prevent multiple submissions

//     setIsSubmitting(true)
//     try {
//       const target = e.currentTarget
//       const formData = new FormData(target)
//       formData.append("jobId", String(job?.id))
//       await api.post(endpoints.APPLICATIONS, formData)
//       setIsModalOpen(false)
//       setApplicationForm({ fullName: '', email: '', phone: '', linkedin: '', coverLetter: '' })
//       // Show success message or redirect
//       alert('Application submitted successfully!')
//     } catch (error) {
//       console.error('Error submitting application:', error)
//       alert('Failed to submit application. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <LayoutWrapper>
//     <div className="min-h-screen bg-white">
//       {/* Hero Section */}
//       <section className="pt-32 pb-20 py-16 bg-gradient-to-b from-gray-50 to-white">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <Link href="/careers">
//             <motion.button
//               whileHover={{
//                 x: -5,
//               }}
//               className="flex items-center space-x-2 text-gray-600 hover:text-[#f1592a] transition-colors mb-8"
//             >
//               <ArrowLeft size={20} /> <span className="font-medium">Back to Careers</span>
//             </motion.button>
//           </Link>
//           <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
//             <div className="flex-1">
//               <div className="flex items-start space-x-4 mb-6">
//                 <div>
//                   <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
//                     {job?.title || 'Job Title'}
//                   </h1>
//                   <div className="flex flex-wrap gap-3 text-gray-600">
//                     <span className="flex items-center space-x-1">
//                       <Briefcase size={16} strokeWidth={2} /> <span>{job?.department || 'Department'}</span>
//                     </span>
//                     <span>•</span>
//                     <span className="flex items-center space-x-1">
//                       <MapPin size={16} strokeWidth={2} /> <span>{job?.location || 'Location'}</span>
//                     </span>
//                     <span>•</span>
//                     <span className="flex items-center space-x-1">
//                       <Clock size={16} strokeWidth={2} /> <span>{job?.type || 'Employment Type'}</span>
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <p className="text-lg text-gray-700 leading-relaxed mb-6">{job?.description || 'Job description not available.'}</p>
//               <div className="flex flex-wrap gap-4">
//                 <div className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-xl">
//                   <DollarSign className="text-[#f1592a]" size={18} strokeWidth={2} />
//                   <span className="text-sm font-semibold text-gray-700">{job?.salary || 'Competitive'}</span>
//                 </div>
//                 <div className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-xl">
//                   <Users className="text-[#f1592a]" size={18} strokeWidth={2} />
//                   <span className="text-sm font-semibold text-gray-700">{job?.experience || 'Not specified'}</span>
//                 </div>
//               </div>
//             </div>
//             <div className="lg:sticky lg:top-32 space-y-4">
//               <motion.button
//                 whileHover={{
//                   scale: 1.03,
//                 }}
//                 whileTap={{
//                   scale: 0.97,
//                 }}
//                 onClick={() => setIsModalOpen(true)}
//                 className="w-full flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white rounded-xl shadow-xl hover:shadow-2xl transition-all font-semibold"
//               >
//                 <FileText size={20} strokeWidth={2} /> <span>Apply for this Position</span>
//               </motion.button>
//               <div className="flex gap-3">
//                 <motion.button
//                   whileHover={{
//                     scale: 1.05,
//                   }}
//                   whileTap={{
//                     scale: 0.95,
//                   }}
//                   className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-[#f1592a] transition-all"
//                 >
//                   <Share2 size={18} strokeWidth={2} />
//                   <span className="text-sm font-semibold">Share</span>
//                 </motion.button>
//                 <motion.button
//                   whileHover={{
//                     scale: 1.05,
//                   }}
//                   whileTap={{
//                     scale: 0.95,
//                   }}
//                   className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-[#f1592a] transition-all"
//                 >
//                   <Bookmark size={18} strokeWidth={2} />
//                   <span className="text-sm font-semibold">Save</span>
//                 </motion.button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Job Details Section */}
//       <section className="py-12">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="max-w-4xl mx-auto border border-gray-200 rounded-3xl shadow-lg p-8 md:p-12 bg-white">
//             <div className="mb-12">
//               <h2 className="text-2xl font-bold text-gray-900 mb-4">Required Skills</h2>
//               <div className="flex flex-wrap gap-2">
//                 {job?.skills?.map((skill) => (
//                   <span
//                     className="px-4 py-2 bg-gradient-to-r from-[#f1592a]/10 to-[#ff7a45]/10 text-[#f1592a] rounded-full text-sm font-semibold border border-[#f1592a]/20"
//                     key={skill}
//                   >
//                     {skill}
//                   </span>
//                 )) || <span className="text-gray-500">No skills listed</span>}
//               </div>
//             </div>

//             <div className="mb-12">
//               <h2 className="text-2xl font-bold text-gray-900 mb-6">Responsibilities</h2>
//               <div className="space-y-3">
//                 {job?.responsibilities?.map((item, index) => (
//                   <div className="flex items-start space-x-3" key={index}>
//                     <CheckCircle
//                       className="text-[#f1592a] flex-shrink-0 mt-1"
//                       size={20}
//                       strokeWidth={2}
//                     />
//                     <p className="text-gray-700 leading-relaxed">{item}</p>
//                   </div>
//                 )) || <span className="text-gray-500">No responsibilities listed</span>}
//               </div>
//             </div>

//             <div className="mb-12">
//               <h2 className="text-2xl font-bold text-gray-900 mb-6">Requirements</h2>
//               <div className="space-y-3">
//                 {job?.requirements?.map((item, index) => (
//                   <div className="flex items-start space-x-3" key={index}>
//                     <CheckCircle
//                       className="text-[#f1592a] flex-shrink-0 mt-1"
//                       size={20}
//                       strokeWidth={2}
//                     />
//                     <p className="text-gray-700 leading-relaxed">{item}</p>
//                   </div>
//                 )) || <span className="text-gray-500">No requirements listed</span>}
//               </div>
//             </div>

//             <div className="mb-12">
//               <h2 className="text-2xl font-bold text-gray-900 mb-6">Nice to Have</h2>
//               <div className="space-y-3">
//                 {job?.niceToHave?.map((item, index) => (
//                   <div className="flex items-start space-x-3" key={index}>
//                     <div className="w-2 h-2 bg-[#f1592a] rounded-full flex-shrink-0 mt-2" />
//                     <p className="text-gray-600 leading-relaxed">{item}</p>
//                   </div>
//                 )) || <span className="text-gray-500">No additional qualifications listed</span>}
//               </div>
//             </div>

//             <div className="mb-12">
//               <h2 className="text-2xl font-bold text-gray-900 mb-6">Benefits</h2>
//               <div className="grid md:grid-cols-2 gap-4">
//                 {job?.benefits?.map((benefit, index) => (
//                   <div
//                     className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-200"
//                     key={index}
//                   >
//                     <CheckCircle
//                       className="text-[#f1592a] flex-shrink-0 mt-0.5"
//                       size={18}
//                       strokeWidth={2}
//                     />
//                     <p className="text-gray-700 text-sm leading-relaxed">{benefit}</p>
//                   </div>
//                 )) || <span className="text-gray-500">No benefits listed</span>}
//               </div>
//             </div>

//             <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-center">
//               <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
//                 Ready to Apply?
//               </h3>
//               <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
//                 Join our team and help us build the future of digital transformation. We're excited
//                 to learn more about you!
//               </p>
//               <motion.button
//                 whileHover={{
//                   scale: 1.05,
//                 }}
//                 whileTap={{
//                   scale: 0.95,
//                 }}
//                 onClick={() => setIsModalOpen(true)}
//                 className="px-8 py-4 bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white rounded-full shadow-2xl hover:shadow-[#f1592a]/50 transition-all font-semibold"
//               >
//                 Apply for {job?.title || 'this position'}
//               </motion.button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Application Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//           <motion.div
//             initial={{
//               opacity: 0,
//               scale: 0.95,
//             }}
//             animate={{
//               opacity: 1,
//               scale: 1,
//             }}
//             className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
//           >
//             <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
//               <div className="flex items-center justify-between">
//                 <h2 className="text-2xl font-bold text-gray-900">Apply for {job?.title || 'this position'}</h2>
//                 <button
//                   className="text-gray-500 hover:text-gray-700 transition-colors"
//                   onClick={() => setIsModalOpen(false)}
//                 >
//                   <motion.div
//                     whileHover={{
//                       rotate: 90,
//                     }}
//                     transition={{
//                       duration: 0.2,
//                     }}
//                   >
//                     <FileText size={24} />
//                   </motion.div>
//                 </button>
//               </div>
//             </div>
//             <div className="p-6 md:p-8">
//               <form className="space-y-6" onSubmit={submitApplication}>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                       Full Name *
//                     </label>
//                     <input
//                       type="text"
//                       name="fullName"
//                       required
//                       className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-transparent transition-all"
//                       placeholder="John Doe"
//                       value={applicationForm.fullName}
//                       onChange={(e) => setApplicationForm({...applicationForm, fullName: e.target.value})}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                       Email Address *
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       required
//                       className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-transparent transition-all"
//                       placeholder="john@example.com"
//                       value={applicationForm.email}
//                       onChange={(e) => setApplicationForm({...applicationForm, email: e.target.value})}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                       Phone Number *
//                     </label>
//                     <input
//                       type="tel"
//                       name="phone"
//                       required
//                       className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-transparent transition-all"
//                       placeholder="+91 98765 43210"
//                       value={applicationForm.phone}
//                       onChange={(e) => setApplicationForm({...applicationForm, phone: e.target.value})}
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Cover Letter
//                   </label>
//                   <textarea
//                     name="coverLetter"
//                     rows={6}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-transparent transition-all"
//                     placeholder="Tell us why you're interested in this position..."
//                     value={applicationForm.coverLetter}
//                     onChange={(e) => setApplicationForm({...applicationForm, coverLetter: e.target.value})}
//                   />
//                 </div>
//                 <div className="flex gap-4">
//                   <button
//                     type="button"
//                     onClick={() => setIsModalOpen(false)}
//                     className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all font-semibold"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="flex-1 px-6 py-3 bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white rounded-xl hover:shadow-lg transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                   >
//                     {isSubmitting ? (
//                       <>
//                         <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                         </svg>
//                         <span>Submitting...</span>
//                       </>
//                     ) : (
//                       <span>Submit Application</span>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </div>
//     </LayoutWrapper>
//   )
// }

// export default JobDetailPage;
'use client'

import LayoutWrapper from '@/components/layout-wrapper'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  MapPin,
  Clock,
  Briefcase,
  DollarSign,
  Users,
  CheckCircle,
  FileText,
  Share2,
  Bookmark,
  X,
  Upload,
  Info,
  ChevronDown,
} from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { use } from 'react'
import { useState, useEffect } from 'react'

import { api, endpoints } from '@/lib/api'
import { shareContent } from '@/lib/shareContent'
import { submitJobApplication, validateResumeFile } from '@/lib/submitJobApplication'
import { isCaptchaError, TextCaptcha, useTextCaptcha } from '@/components/text-captcha'
import { ALL_COUNTRIES } from '@/data/countries'

function JobDetailPage({ params }) {
  const resolvedParams = use(params)
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [submissionFeedback, setSubmissionFeedback] = useState(null)

  const countries = ALL_COUNTRIES;
  const [applicationForm, setApplicationForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    coverLetter: '',
  })
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [phoneError, setPhoneError] = useState('')
  const [captchaError, setCaptchaError] = useState('')
  const captcha = useTextCaptcha(isModalOpen)

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/\D/g, '')
    setApplicationForm((prev) => ({ ...prev, phone: val }))
    if (!val) {
      setPhoneError('')
      return
    }
    if (!selectedCountry.pattern.test(val)) {
      setPhoneError(selectedCountry.error)
    } else {
      setPhoneError('')
    }
  }

  const handleCountryChange = (e) => {
    const selected = countries.find((c) => c.code === e.target.value)
    if (selected) {
      setSelectedCountry(selected)
      if (applicationForm.phone) {
        if (!selected.pattern.test(applicationForm.phone)) {
          setPhoneError(selected.error)
        } else {
          setPhoneError('')
        }
      }
    }
  }
  const [resumeFile, setResumeFile] = useState(null)
  const handleFile = (file) => {
    if (!file) return

    const error = validateResumeFile(file)
    if (error) {
      setSubmissionFeedback({
        type: 'error',
        title: 'Resume Required',
        message: error,
      })
      return
    }

    setSubmissionFeedback(null)
    setResumeFile(file)
  }
  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()

    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await api.get(endpoints.JOB_BY_ID(resolvedParams.id))

        if (data.status !== 'active') {
          notFound()
          return
        }

        setJob({
          id: data._id || data.id,
          title: data.title,
          department: data.department,
          location: data.location,
          type: data.employmentType || data.type,
          salary: data.salary || 'Competitive',
          experience: data.experience || 'Not specified',
          skills: data.requirements || data.skills || [],
          description: data.description,
          responsibilities: data.responsibilities?.length ? data.responsibilities : [],
          requirements: data.requirements?.length ? data.requirements : [],
          niceToHave: data.niceToHave?.length ? data.niceToHave : [],
          benefits: data.benefits?.length ? data.benefits : ['Competitive benefits package'],
        })
      } catch (error) {
        console.error('Error fetching job:', error)
        notFound()
      } finally {
        setLoading(false)
      }
    }
    fetchJob()
  }, [resolvedParams.id])

  const submitApplication = async (e) => {
    e.preventDefault()
    if (isSubmitting || !job?.id) return

    setSubmissionFeedback(null)

    if (!applicationForm.phone || !applicationForm.phone.trim()) {
      setPhoneError('Please enter your mobile number')
      return
    }
    if (!selectedCountry.pattern.test(applicationForm.phone.trim())) {
      setPhoneError(selectedCountry.error)
      return
    }

    const resumeError = validateResumeFile(resumeFile)
    if (resumeError) {
      setSubmissionFeedback({
        type: 'error',
        title: 'Resume Required',
        message: resumeError,
      })
      return
    }

    if (!captcha.captchaId || !captcha.captchaText.trim()) {
      setCaptchaError('Please enter the characters shown in the image.')
      return
    }

    setIsSubmitting(true)
    try {
      const fullPhone = `${selectedCountry.code} ${applicationForm.phone.trim()}`
      const response = await submitJobApplication({
        jobId: job.id,
        fullName: applicationForm.fullName,
        email: applicationForm.email,
        phone: fullPhone,
        coverLetter: applicationForm.coverLetter,
        resumeFile,
        captchaId: captcha.captchaId,
        captchaText: captcha.captchaText,
      })

      if (response?.alreadyApplied) {
        captcha.refresh()
        setSubmissionFeedback({
          type: 'in_progress',
          title: 'Application In Progress',
          message:
            response?.message ||
            'Thank you for reaching out again! We have received your application for this position and it is currently in progress with our recruitment team. We will reach out to you soon with updates.',
        })
        return
      }

      setSubmissionFeedback({
        type: 'success',
        title: 'Application Received!',
        message: response?.message || 'Thank you for applying! Your application has been successfully submitted. Our recruitment team will review your profile and be in touch soon.',
      })
      setApplicationForm({ fullName: '', email: '', phone: '', linkedin: '', coverLetter: '' })
      setSelectedCountry(countries[0])
      setPhoneError('')
      setResumeFile(null)
      setCaptchaError('')
      captcha.refresh()

      setTimeout(() => {
        setIsModalOpen(false)
        setSubmissionFeedback(null)
      }, 3500)
    } catch (error) {
      const isAlreadyApplied =
        error?.alreadyApplied ||
        error?.data?.alreadyApplied ||
        (error?.message && (
          error.message.includes('in progress') ||
          error.message.includes('already applied') ||
          error.message.includes('reaching out again')
        ))

      if (isAlreadyApplied) {
        captcha.refresh()
        setSubmissionFeedback({
          type: 'in_progress',
          title: 'Application In Progress',
          message:
            error?.message ||
            'Thank you for reaching out again! We have received your application for this position and it is currently in progress with our recruitment team. We will reach out to you soon with updates.',
        })
      } else {
        console.warn('Error submitting application:', error?.message || error)
        if (isCaptchaError(error)) {
          setCaptchaError(error.message)
          captcha.refresh()
        } else if (!String(error?.message || '').toLowerCase().includes('validation failed')) {
          captcha.refresh()
        }
        setSubmissionFeedback({
          type: 'error',
          title: 'Submission Notice',
          message: error?.message || 'Failed to submit application. Please try again.',
        })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResumeFile = (file) => {
    if (!file) return

    const error = validateResumeFile(file)
    if (error) {
      setSubmissionFeedback({
        type: 'error',
        title: 'Resume Format Issue',
        message: error,
      })
      return
    }

    setSubmissionFeedback(null)
    setResumeFile(file)
  }

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-white">

        {/* ── Hero ── */}
        <section className="pt-28 sm:pt-32 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">

            {/* Back link */}
            <Link href="/careers">
              <motion.button
                whileHover={{ x: -5 }}
                className="flex items-center space-x-2 text-gray-600 hover:text-[#f1592a] transition-colors mb-6 sm:mb-8"
              >
                <ArrowLeft size={20} />
                <span className="font-medium">Back to Careers</span>
              </motion.button>
            </Link>

            {/* Title row + sticky sidebar */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">

              {/* Left: job info */}
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-3 leading-tight">
                  {job?.title || 'Job Title'}
                </h1>

                {/* Meta chips — wrap gracefully on mobile */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-gray-600 text-sm mb-5">
                  <span className="flex items-center gap-1">
                    <Briefcase size={15} strokeWidth={2} />
                    <span>{job?.department || 'Department'}</span>
                  </span>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={15} strokeWidth={2} />
                    <span>{job?.location || 'Location'}</span>
                  </span>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={15} strokeWidth={2} />
                    <span>{job?.type || 'Employment Type'}</span>
                  </span>
                </div>

                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                  {job?.description || 'Job description not available.'}
                </p>

                {/* Salary / Experience pills */}
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl">
                    <DollarSign className="text-[#f1592a]" size={17} strokeWidth={2} />
                    <span className="text-sm font-semibold text-gray-700">{job?.salary || 'Competitive'}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl">
                    <Users className="text-[#f1592a]" size={17} strokeWidth={2} />
                    <span className="text-sm font-semibold text-gray-700">{job?.experience || 'Not specified'}</span>
                  </div>
                </div>
              </div>

              {/* Right: CTA buttons
                  Mobile → full-width below the description
                  Desktop → sticky sidebar */}
              <div className="w-full lg:w-64 lg:flex-shrink-0 lg:sticky lg:top-32 space-y-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setIsModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white rounded-xl shadow-xl hover:shadow-2xl transition-all font-semibold text-sm sm:text-base"
                >
                  <FileText size={18} strokeWidth={2} />
                  <span>Apply for this Position</span>
                </motion.button>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => shareContent(job?.title, job?.description, window.location.href)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-[#f1592a] transition-all text-sm font-semibold"
                  >
                    <Share2 size={16} strokeWidth={2} />
                    <span>Share</span>
                  </motion.button>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Job Details ── */}
        <section className="py-10 sm:py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto border border-gray-200 rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8 md:p-12 bg-white">

              {/* Required Skills */}
              <div className="mb-10 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Required Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {job?.skills?.length
                    ? job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#f1592a]/10 to-[#ff7a45]/10 text-[#f1592a] rounded-full text-xs sm:text-sm font-semibold border border-[#f1592a]/20"
                      >
                        {skill}
                      </span>
                    ))
                    : <span className="text-gray-500 text-sm">No skills listed</span>}
                </div>
              </div>

              {/* Responsibilities */}
              <div className="mb-10 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">Responsibilities</h2>
                <div className="space-y-3">
                  {job?.responsibilities?.length
                    ? job.responsibilities.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="text-[#f1592a] flex-shrink-0 mt-1" size={18} strokeWidth={2} />
                        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{item}</p>
                      </div>
                    ))
                    : <span className="text-gray-500 text-sm">No responsibilities listed</span>}
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-10 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">Requirements</h2>
                <div className="space-y-3">
                  {job?.requirements?.length
                    ? job.requirements.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="text-[#f1592a] flex-shrink-0 mt-1" size={18} strokeWidth={2} />
                        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{item}</p>
                      </div>
                    ))
                    : <span className="text-gray-500 text-sm">No requirements listed</span>}
                </div>
              </div>

              {/* Nice to Have */}
              <div className="mb-10 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">Nice to Have</h2>
                <div className="space-y-3">
                  {job?.niceToHave?.length
                    ? job.niceToHave.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-[#f1592a] rounded-full flex-shrink-0 mt-2" />
                        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{item}</p>
                      </div>
                    ))
                    : <span className="text-gray-500 text-sm">No additional qualifications listed</span>}
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-10 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">Benefits</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {job?.benefits?.length
                    ? job.benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 sm:p-4 bg-gray-50 rounded-xl border border-gray-200"
                      >
                        <CheckCircle className="text-[#f1592a] flex-shrink-0 mt-0.5" size={16} strokeWidth={2} />
                        <p className="text-gray-700 text-sm leading-relaxed">{benefit}</p>
                      </div>
                    ))
                    : <span className="text-gray-500 text-sm">No benefits listed</span>}
                </div>
              </div>

              {/* CTA banner */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
                  Ready to Apply?
                </h3>
                <p className="text-gray-300 text-sm sm:text-base mb-6 sm:mb-8 max-w-2xl mx-auto">
                  Join our team and help us build the future of digital transformation. We're excited to learn more about you!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white rounded-full shadow-2xl hover:shadow-[#f1592a]/50 transition-all font-semibold text-sm sm:text-base"
                >
                  Apply for {job?.title || 'this position'}
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Application Modal ── */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white w-full sm:rounded-3xl rounded-t-3xl shadow-2xl sm:max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto"
            >
              {/* Modal header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-5 sm:px-6 py-4 sm:py-5 z-10 rounded-t-3xl">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-lg sm:text-2xl font-bold text-gray-900 leading-tight">
                    Apply for <span className="text-[#f1592a]">{job?.title || 'this position'}</span>
                  </h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
                    aria-label="Close modal"
                  >
                    <X size={20} className="text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Modal form */}
              <div className="px-5 sm:px-8 py-5 sm:py-6">
                <form onSubmit={submitApplication}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        value={applicationForm.fullName}
                        onChange={(e) => setApplicationForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        required
                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-[#f1592a] text-sm"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address <span className="text-red-500">*</span></label>
                      <input
                        type="email"
                        value={applicationForm.email}
                        onChange={(e) => setApplicationForm((prev) => ({ ...prev, email: e.target.value }))}
                        required
                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-[#f1592a] text-sm"
                        placeholder="Enter your email address"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative flex items-center">
                        <div className="absolute left-0 pl-2.5 flex items-center pointer-events-auto z-10 border-r border-gray-300 pr-2">
                          <select
                            value={selectedCountry.code}
                            onChange={handleCountryChange}
                            className="bg-transparent text-sm text-gray-800 focus:outline-none cursor-pointer pr-3.5 appearance-none outline-none"
                          >
                            {countries.map((c) => (
                              <option key={c.iso} value={c.code} className="text-sm">
                                {c.flag} {c.code}
                              </option>
                            ))}
                          </select>
                          <ChevronDown size={10} className="text-gray-400 -ml-2.5 pointer-events-none" />
                        </div>
                        <input
                          type="tel"
                          placeholder={selectedCountry.placeholder}
                          value={applicationForm.phone}
                          onChange={handlePhoneChange}
                          required
                          className={`block w-full pl-24 pr-3 py-2.5 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] text-sm ${phoneError ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-[#f1592a]'
                            }`}
                        />
                      </div>
                      {phoneError && (
                        <p className="text-red-500 text-xs mt-1">{phoneError}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn Profile</label>
                      <input
                        type="url"
                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-[#f1592a] text-sm"
                        placeholder="Enter your LinkedIn profile"
                      />
                    </div>

                    {/* Cover Letter — full width on both mobile and desktop */}


                    {/* Resume upload — full width */}
                    <div className="col-span-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Resume/CV <span className="text-red-500">*</span>
                      </label>

                      <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className={`
      relative flex flex-col items-center justify-center
      px-6 py-10 border-2 border-dashed rounded-xl
      transition-all duration-300 cursor-pointer
      ${dragActive
                            ? 'border-[#f1592a] bg-orange-50'
                            : 'border-gray-300 hover:border-[#f1592a] hover:bg-gray-50'
                          }
    `}
                      >
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={(e) => handleFile(e.target.files?.[0])}
                        />

                        <Upload
                          className={`h-12 w-12 ${dragActive ? 'text-[#f1592a]' : 'text-gray-400'}`}
                        />

                        <p className="mt-4 text-sm text-gray-700">
                          <span className="font-semibold text-[#f1592a]">Click to upload</span> or
                          drag and drop
                        </p>

                        <p className="mt-1 text-xs text-gray-500">PDF, DOC, DOCX (Max 5MB)</p>
                      </div>

                      {resumeFile && (
                        <div className="mt-3 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3">
                          <div className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-green-600" />
                            <div>
                              <p className="text-sm font-medium text-gray-800">{resumeFile.name}</p>
                              <p className="text-xs text-gray-500">
                                {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setResumeFile(null)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="col-span-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter <span className="text-red-500">*</span></label>
                      <textarea
                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f1592a] focus:border-[#f1592a] text-sm resize-none"
                        placeholder="Enter your cover letter"
                        value={applicationForm.coverLetter}
                        onChange={(e) => setApplicationForm((prev) => ({ ...prev, coverLetter: e.target.value }))}
                        required
                        rows={4}
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <TextCaptcha
                      id="job-apply-captcha"
                      svg={captcha.svg}
                      value={captcha.captchaText}
                      onChange={(text) => {
                        captcha.setCaptchaText(text)
                        if (captchaError) setCaptchaError('')
                      }}
                      onRefresh={() => {
                        setCaptchaError('')
                        captcha.refresh()
                      }}
                      loading={captcha.loading}
                      loadError={captcha.loadError}
                      error={captchaError}
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Action buttons — stacked on mobile, side-by-side on sm+ */}
                  <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setIsModalOpen(false)
                        setSubmissionFeedback(null)
                      }}
                      className="w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#f1592a] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || captcha.loading || !captcha.captchaId || !captcha.captchaText.trim()}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#f1592a] to-[#ff7a45] hover:from-[#ff7a45] hover:to-[#f1592a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#f1592a] transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>

                  {/* Feedback Notice below form controls */}
                  {submissionFeedback && (
                    <div
                      role="status"
                      className={`mt-6 p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${submissionFeedback.type === 'in_progress'
                        ? 'bg-amber-50/90 border-amber-200/90 text-amber-950 shadow-sm'
                        : submissionFeedback.type === 'success'
                          ? 'bg-emerald-50/90 border-emerald-200/90 text-emerald-950 shadow-sm'
                          : 'bg-rose-50/90 border-rose-200/90 text-rose-950 shadow-sm'
                        }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${submissionFeedback.type === 'in_progress'
                            ? 'bg-amber-100 text-amber-700'
                            : submissionFeedback.type === 'success'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-rose-100 text-rose-700'
                            }`}
                        >
                          {submissionFeedback.type === 'in_progress' && <Clock className="w-5 h-5" />}
                          {submissionFeedback.type === 'success' && <CheckCircle className="w-5 h-5" />}
                          {submissionFeedback.type === 'error' && <Info className="w-5 h-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold tracking-tight">
                              {submissionFeedback.title}
                            </h4>
                            {submissionFeedback.type === 'in_progress' && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-200/80 text-amber-900">
                                Active Review
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm leading-relaxed opacity-90">
                            {submissionFeedback.message}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </LayoutWrapper>
  )
}

export default JobDetailPage