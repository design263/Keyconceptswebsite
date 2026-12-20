'use client'

import LayoutWrapper from '@/components/layout-wrapper'
import { AnimatedH1 } from '@/components/animated-h1'
import { motion } from 'motion/react'
import {
  Shield,
  Zap,
  Bell,
  Scan,
  UserX,
  Clock,
  CheckCircle,
  Smartphone,
  Calendar,
  Package,
  Car,
  ClipboardCheck,
  DoorOpen,
  TrendingUp,
  Leaf,
  UserCog,
  ArrowRight,
  Ban,
  IdCard,
  FileSpreadsheet,
  Palette,
  Key,
  Building2,
  Factory,
  Home,
  School,
  Printer,
  Truck,
  RotateCcw,
} from 'lucide-react'
import Link from 'next/link'
import { useBookDemoModal } from '@/context/book-demo-modal-context'

const gatePassFeatures = [
  {
    icon: ClipboardCheck,
    title: 'Inward & Outward Gate Passes',
    description:
      'Create digital gate passes for every material movement - raw material in, finished goods out, scrap and samples - with item, quantity and party details.',
  },
  {
    icon: RotateCcw,
    title: 'Returnable & Non-Returnable Tracking',
    description:
      'Returnable passes for tools, dies and job work material show expected return dates, and pending returns are flagged automatically.',
  },
  {
    icon: UserCog,
    title: 'Approval Workflows',
    description:
      'Department heads approve passes on mobile before material leaves the gate, so nothing moves without authorisation.',
  },
  {
    icon: Truck,
    title: 'Vehicle & Security Gate Logs',
    description:
      'Security records vehicle number, driver and time at the gate against each pass, creating a complete movement register.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Reports & Audit Trail',
    description:
      'Date, party and item-wise gate pass registers ready for audits, stock reconciliation and compliance checks.',
  },
  {
    icon: Factory,
    title: 'Built for Factories & GIDC Units',
    description:
      'Used alongside visitor and contractor check-in at manufacturing plants, warehouses and industrial units across Gujarat and India.',
  },
]

const features = [
  {
    icon: Bell,
    title: 'Instant Host Alerts',
    description:
      'The moment a visitor checks in, their host gets a notification - on mobile, email, or desk. No more visitors waiting awkwardly at reception while staff get manually tracked down.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: Smartphone,
    title: 'Touchless QR Check-In',
    description:
      'Visitors scan a QR code with their phone - no touch, no queue, no shared surfaces. The entire check-in completes in seconds. Modern, hygienic, and exactly what visitors expect today.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: Ban,
    title: 'Blacklist Screening',
    description:
      'Every visitor is automatically cross-checked against your blocked list the moment they attempt check-in. Security is alerted instantly - before the person reaches the floor, not after.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: ClipboardCheck,
    title: 'Pre-Registration',
    description:
      'Invite visitors before they arrive. They register online, receive a QR code, and walk straight through on the day - no forms, no waiting. Especially powerful for meetings, interviews, and VIP visits.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: IdCard,
    title: 'Visitor Badge Printing',
    description:
      'Professional badges with visitor photo, name, host name, access area, and time stamp - printed automatically on check-in. Instantly identifies who belongs where throughout your facility.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: FileSpreadsheet,
    title: 'Complete Audit Trail',
    description:
      'Every visit logged - who came, when, how long, who they met. For security audits, incident investigations, compliance reports, or simply knowing who\'s in your building right now.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: Zap,
    title: 'Streamlined Reception Workflow',
    description:
      'Reception staff spend less time on manual check-in admin and more time on work that actually needs a human. Automated notifications, digital logs, and instant badge printing remove the repetitive load.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: Leaf,
    title: 'Fully Paperless',
    description:
      'No more visitor registers, paper badges, or printed NDA forms. Digital check-ins, e-badges, and cloud-stored records eliminate paper entirely - better for the environment and easier to manage.',
    iconBg: 'bg-orange-500/10 text-orange-500 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
  {
    icon: Palette,
    title: 'Fully Customisable',
    description:
      'Your branding, your access rules, your workflows. Visitorz adapts to your facility - whether it\'s a corporate HQ, a manufacturing plant, or a residential complex.',
    iconBg: 'bg-orange-500/10 text-orange-600 border border-orange-500/20',
    dotBg: 'bg-orange-500',
  },
]

const inbuiltProducts = [
  {
    icon: DoorOpen,
    title: 'Meeting Room Management',
    description:
      'Real-time room availability, smart booking, automated check-in and check-out. No more double-booking, no more ghost meetings blocking rooms all day.',
    features: [
      'Real-time room availability across all floors',
      'Calendar integration with Google & Outlook',
      'Automated check-in / check-out',
      'Capacity and resource management',
    ],
    color: 'from-blue-500/10 to-cyan-500/10',
    borderColor: 'group-hover:border-blue-500/30',
    iconBg: 'group-hover:bg-blue-500',
  },
  {
    icon: Calendar,
    title: 'Event Management',
    description:
      'From batch invitations to on-the-day access control - manage attendee registration, check-in, and real-time analytics for events of any size.',
    features: [
      'Attendee registration and batch invitations',
      'QR-based access control on the day',
      'VIP and zone-based access tiers',
      'Real-time attendance analytics',
    ],
    color: 'from-purple-500/10 to-pink-500/10',
    borderColor: 'group-hover:border-purple-500/30',
    iconBg: 'group-hover:bg-purple-500',
  },
  {
    icon: Package,
    title: 'Parcel Management',
    description:
      'Track every incoming and outgoing parcel - with photo verification, digital signatures, and instant recipient notifications. No more lost packages or disputed deliveries.',
    features: [
      'Parcel tracking from receipt to handover',
      'Instant delivery notifications to recipients',
      'Photo verification at collection',
      'Digital signature on handover',
    ],
    color: 'from-green-500/10 to-emerald-500/10',
    borderColor: 'group-hover:border-green-500/30',
    iconBg: 'group-hover:bg-green-500',
  },
  {
    icon: Car,
    title: 'Parking Management',
    description:
      'Smart slot allocation, licence plate recognition, and automated gate control. Eliminate parking disputes, unauthorised vehicles, and the daily manual chaos at the gate.',
    features: [
      'Smart slot allocation per vehicle / visitor',
      'Licence plate recognition at entry',
      'Automated gate control integration',
      'Violation alerts for unauthorised parking',
    ],
    color: 'from-orange-500/10 to-amber-500/10',
    borderColor: 'group-hover:border-orange-500/30',
    iconBg: 'group-hover:bg-orange-500',
  },
  {
    icon: ClipboardCheck,
    title: 'Material Gate Pass',
    description:
      'Digital gate passes with full approval workflows for material movement in and out of your facility. Complete audit trail for compliance, with nothing slipping through undocumented.',
    features: [
      'Digital gate pass generation',
      'Role-based approval workflows',
      'Material movement tracking',
      'Compliance reporting - 98% accuracy',
    ],
    color: 'from-red-500/10 to-rose-500/10',
    borderColor: 'group-hover:border-red-500/30',
    iconBg: 'group-hover:bg-red-500',
  },
  {
    icon: Key,
    title: 'Access Control Integration',
    description:
      'Connect Visitorz with physical security turnstiles and smart doors. Automatically grant digital keys to checked-in visitors and revoke permissions instantly upon departure.',
    features: [
      'Seamless turnstile and door gate integration',
      'Temporary digital credentials (QR / Mobile)',
      'Instant lock & unlock activity monitoring',
      'Automatic key revocation on check-out',
    ],
    color: 'from-indigo-500/10 to-blue-500/10',
    borderColor: 'group-hover:border-indigo-500/30',
    iconBg: 'group-hover:bg-indigo-500',
  },
]

const benefits = [
  {
    metric: '80%',
    label: 'Faster check-in vs paper',
  },
  {
    metric: '100%',
    label: 'Contactless & touchless',
  },
  {
    metric: '24/7',
    label: 'Live monitoring & alerts',
  },
]

const facilityTypes = [
  {
    icon: Building2,
    title: 'Corporate Offices',
    description: 'Professional reception experience for clients, partners, and interviews. Full compliance documentation.',
    iconColor: 'text-[#f1592a]',
    iconBg: 'bg-[#f1592a]/5 border-[#f1592a]/10',
  },
  {
    icon: Factory,
    title: 'Manufacturing Plants',
    description: 'Vendor check-in, contractor management, material gate passes, and safety compliance - all in one system.',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-500/5 border-amber-500/10',
  },
  {
    icon: Home,
    title: 'Residential Complexes',
    description: 'Secure visitor entry for residents, delivery tracking, and 24/7 gate monitoring for housing societies.',
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-500/5 border-emerald-500/10',
  },
  {
    icon: School,
    title: 'Educational Institutions',
    description: 'Parent and visitor check-in, blacklist screening, event management, and staff entry logging.',
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-500/5 border-indigo-500/10',
  },
]

const processSteps = [
  {
    icon: ClipboardCheck,
    title: 'Pre-Register',
    description: 'Visitor receives invite link and registers online before arrival',
  },
  {
    icon: Smartphone,
    title: 'Arrive & Scan',
    description: 'Visitor scans QR code at reception - no forms, no queues',
  },
  {
    icon: Printer,
    title: 'Badge Prints',
    description: 'Photo badge auto-prints with name, host, and access level',
  },
  {
    icon: Bell,
    title: 'Host Notified',
    description: "Instant alert sent to host - they come down, visitor doesn't wait",
  },
  {
    icon: CheckCircle,
    title: 'Logged & Done',
    description: 'Visit recorded - time in, time out, host, purpose. Always auditable',
  },
]

function VisitorManagementPage() {
  const { openDemoModal } = useBookDemoModal()
  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100">
        <section className="pt-32 pb-20 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#f1592a]/10 to-gray-200/10 rounded-full blur-3xl"
            />
          </div>
          <div className="container text-center lg:text-left mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{
                  opacity: 0,
                  x: -50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="relative"
              >
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.2,
                  }}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#f1592a]/20 shadow-lg mb-8"
                >
                  <Shield className="text-[#f1592a] w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                  <span className="text-xs md:text-sm font-semibold text-gray-700">
                    Visitorz - Visitor Management System
                  </span>
                </motion.div>
                <AnimatedH1
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.3,
                  }}
                  className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                >
                  Your Reception, Finally{' '}
                  <span className="block bg-gradient-to-r from-[#f1592a] to-[#ff7a45] bg-clip-text text-transparent">
                    Under Control.
                  </span>
                </AnimatedH1>
                <motion.p
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.4,
                  }}
                  className="text-md lg:text-lg text-gray-600 leading-relaxed font-medium mb-8"
                >
                  Paper registers. Manual badges. Security gaps nobody talks about. Visitorz replaces all of it - with a smart, touchless visitor management system that makes your reception faster, your facility safer, and your team's day significantly simpler.
                </motion.p>
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.5,
                  }}
                  className="flex flex-col sm:flex-row items-center justify-center lg:justify-start lg:items-start gap-4 mb-8"
                >
                  <div onClick={() => openDemoModal('Visitorz Management System')} className="w-[80%] sm:w-auto cursor-pointer">
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="w-full sm:w-auto group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white rounded-full shadow-2xl hover:shadow-[#f1592a]/50 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span className="text-sm md:text-base font-semibold">Schedule a Demo</span>
                      <Zap
                        className="group-hover:scale-110 transition-transform w-4 h-4 md:w-5 md:h-5"
                        strokeWidth={1.5}
                      />
                    </motion.button>
                  </div>
                  <Link
                    href="#core-features"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById('core-features')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="w-[80%] sm:w-auto"
                  >
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="w-full group px-6 md:px-8 py-3 md:py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-full border-2 border-gray-200 hover:border-[#f1592a] transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span className="text-sm md:text-base font-semibold">Explore Features</span>
                      <ArrowRight
                        className="group-hover:translate-x-1 transition-transform w-4 h-4 md:w-5 md:h-5 text-gray-800"
                        strokeWidth={1.5}
                      />
                    </motion.button>
                  </Link>
                </motion.div>
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.6,
                  }}
                  className="grid grid-cols-3 gap-4 sm:gap-6 w-full pt-8 border-t border-gray-200"
                >
                  {benefits.map((benefit, index) => (
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left" key={index}>
                      <span className="font-bold text-2xl md:text-3xl text-[#f1592a] leading-none">{benefit.metric}</span>
                      <span className="text-gray-600 text-[10px] sm:text-xs md:text-sm mt-2 font-medium">{benefit.label}</span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                }}
                className="relative mx-auto flex justify-center lg:justify-end"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#f1592a]/20 to-gray-300/20 blur-3xl scale-75" />
                <div className="relative z-10 w-[320px] h-[640px] bg-gray-900 rounded-[3rem] shadow-2xl border-8 border-gray-900 overflow-hidden">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-20" />
                  <div className="w-full h-full bg-white overflow-hidden">
                    <div className="h-12 bg-white flex items-center justify-between px-8 pt-2">
                      <span className="text-xs font-semibold text-gray-900">9:41</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-4 h-3 border border-gray-900 rounded-sm" />
                      </div>
                    </div>
                    <div className="px-6 pt-4 pb-6 h-full bg-gradient-to-br from-gray-50 to-white">
                      <div className="text-center mb-8">
                        <div className="relative w-16 h-16 mx-auto mb-4">
                          <div className="w-full h-full bg-[#f1592a] rounded-2xl flex items-center justify-center">
                            <Smartphone className="text-white" size={32} strokeWidth={1.5} />
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full border-2 border-[#f1592a]" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-1">Visitor Check-In</h2>
                        <p className="text-sm text-gray-600">Scan QR code to enter</p>
                      </div>
                      <motion.div
                        animate={{
                          scale: [1, 1.02, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="bg-white rounded-3xl shadow-xl border-2 border-gray-100 p-8 mb-6"
                      >
                        <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center overflow-hidden">
                          <div className="grid grid-cols-8 gap-1 p-4">
                            {Array.from({
                              length: 64,
                            }).map((_, i) => (
                              <div
                                className={`w-full aspect-square rounded-sm ${i % 2 === 0 ? 'bg-white' : 'bg-gray-900'}`}
                                key={i}
                              />
                            ))}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-lg border-2 border-[#f1592a] flex items-center justify-center">
                              <div className="w-6 h-6 bg-[#f1592a] rounded-lg" />
                            </div>
                          </div>
                          <motion.div
                            animate={{
                              y: [-100, 100],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                            className="absolute inset-0 h-1 bg-gradient-to-r from-transparent via-[#f1592a] to-transparent"
                          />
                        </div>
                      </motion.div>
                      <div className="space-y-3">
                        <div className="bg-gradient-to-r from-[#f1592a]/10 to-orange-100/50 rounded-2xl p-4 border border-[#f1592a]/20">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                              <Shield className="text-[#f1592a]" size={20} strokeWidth={1.5} />
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 font-medium">Status</p>
                              <p className="text-sm font-bold text-gray-900">Verified & Secure</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                                <Clock className="text-gray-700" size={20} strokeWidth={1.5} />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 font-medium">Time</p>
                                <p className="text-sm font-bold text-gray-900">Instant Access</p>
                              </div>
                            </div>
                            <motion.div
                              animate={{
                                scale: [1, 1.2, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                              }}
                              className="w-2 h-2 bg-[#f1592a] rounded-full"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="z-10 absolute top-10 -left-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-gray-100"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-[#f1592a] rounded-lg flex items-center justify-center">
                      <CheckCircle className="text-white" size={18} strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Check-in Complete</p>
                      <p className="text-xs text-gray-600">Host notified</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  animate={{
                    y: [0, 20, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                  className="z-10 absolute bottom-20 -right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-gray-100"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-[#f1592a] rounded-lg flex items-center justify-center">
                      <Shield className="text-white" size={18} strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Secure Entry</p>
                      <p className="text-xs text-gray-600">Badge printed</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
        <section id="core-features" className="py-12 md:py-16 bg-white scroll-mt-[80px]" >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="text-center mb-16"
            >
              <motion.span
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                className="inline-block px-4 py-2 bg-gradient-to-r from-[#f1592a]/10 to-gray-200/10 rounded-full text-xs md:text-sm font-semibold text-[#f1592a] mb-4"
              >
                Core Features
              </motion.span>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                Everything Your Reception<br></br>Needs to Run Right
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Nine features. One platform. No paper, no gaps, no security surprises.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    y: -8,
                  }}
                  className="group relative"
                  key={feature.title}
                >
                  <div className="relative h-full bg-white/60 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/60 hover:bg-white hover:border-[#f1592a] hover:shadow-2xl transition-all duration-300 flex flex-col items-start text-left">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="relative w-12 h-12 group-hover:scale-110 transition-transform shrink-0">
                        <div className="w-full h-full bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-white transition-all border border-gray-100 group-hover:border-[#f1592a]/10">
                          <feature.icon className="text-gray-700 w-5 h-5" strokeWidth={1.5} />
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${feature.dotBg}`} />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Visitor Management Is Just the{' '}
                <span className="block bg-gradient-to-r from-[#f1592a] to-[#ff7a45] bg-clip-text text-transparent">
                  Beginning
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Visitorz comes with six integrated modules - each solving a specific facility management challenge, all working together from a single platform.
              </p>
            </motion.div>
            {inbuiltProducts.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mb-16  ${index % 2 === 0 ? '' : 'lg:grid-flow-dense'}`}
              >
                <div className={index % 2 === 0 ? 'order-2 lg:order-1' : 'order-1 lg:order-2'}>
                  <div
                    className={`inline-flex items-center space-x-2 px-4 py-2 bg-[#f1592a]/10 backdrop-blur-sm rounded-full border border-[#f1592a]/20 mb-6 ${index % 2 === 0 ? 'lg:flex-row-reverse lg:space-x-reverse' : ''}`}
                  >
                    <product.icon
                      className="text-[#f1592a] w-4 h-4 md:w-5 md:h-5"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs md:text-sm font-semibold text-[#f1592a]">
                      {product.title === 'Meeting Room Management' && 'Smart Spaces'}
                      {product.title === 'Event Management' && 'Event Platform'}
                      {product.title === 'Parcel Management' && 'Delivery Tracking'}
                      {product.title === 'Parking Management' && 'Smart Parking'}
                      {product.title === 'Material Gate Pass' && 'Material Control'}
                      {product.title === 'Access Control Integration' && 'Security Access'}
                    </span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
                    {product.title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="space-y-4 mb-8">
                    {product.features.map((feature, i) => (
                      <li className="flex items-start space-x-3" key={i}>
                        <div className="w-6 h-6 bg-[#f1592a]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle
                            className="text-[#f1592a] w-4 h-4 md:w-5 md:h-5"
                            strokeWidth={2.5}
                          />
                        </div>
                        <span className="text-gray-700 text-sm md:text-md">{feature}</span>
                      </li>
                    ))}
                  </ul>

                </div>
                <div className={index % 2 === 0 ? 'order-1 lg:order-2' : 'order-2 lg:order-1'}>
                  <div className="relative bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl lg:p-8 p-4 border border-gray-200">
                    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#f1592a] to-[#ff7a45] rounded-xl flex items-center justify-center">
                          <product.icon className="text-white" size={24} strokeWidth={1.5} />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">
                            {product.title === 'Meeting Room Management' && 'Available Rooms'}
                            {product.title === 'Event Management' && 'Tech Summit 2026'}
                            {product.title === 'Parcel Management' && "Today's Deliveries"}
                            {product.title === 'Parking Management' && 'Parking Overview'}
                            {product.title === 'Material Gate Pass' && 'Active Gate Passes'}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {product.title === 'Meeting Room Management' && 'Today, Feb 10'}
                            {product.title === 'Event Management' && 'Feb 15 \u2022 500 Attendees'}
                            {product.title === 'Parcel Management' && 'Real-time tracking'}
                            {product.title === 'Parking Management' && 'Live occupancy'}
                            {product.title === 'Material Gate Pass' && 'Current status'}
                          </p>
                        </div>
                      </div>
                      {/* Product-specific content */}
                      {product.title === 'Meeting Room Management' && (
                        <div className="space-y-4">
                          {[
                            {
                              name: 'Conference Room A',
                              status: 'Available',
                              time: '10:00 AM - 2:00 PM',
                            },
                            {
                              name: 'Meeting Room 3',
                              status: 'Occupied',
                              time: 'Until 11:30 AM',
                            },
                            {
                              name: 'Board Room',
                              status: 'Available',
                              time: '2:00 PM - 5:00 PM',
                            },
                          ].map((room, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.1 }}
                              className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl border border-gray-100"
                            >
                              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200 flex-shrink-0">
                                <DoorOpen className="text-gray-700" size={24} strokeWidth={1.5} />
                              </div>
                              {/* name + time stack on mobile, badge moves below */}
                              <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                                <div className="min-w-0">
                                  <h5 className="font-semibold text-gray-900 truncate">
                                    {room.name}
                                  </h5>
                                  <p className="text-xs text-gray-500">{room.time}</p>
                                </div>
                                <div
                                  className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${room.status === 'Available'
                                    ? 'bg-[#f1592a]/10 text-[#f1592a]'
                                    : 'bg-gray-200 text-gray-700'
                                    }`}
                                >
                                  {room.status}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                      {product.title === 'Event Management' && (
                        <div>
                          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                            {[
                              { label: 'Registered', value: '487' },
                              { label: 'Checked In', value: '312' },
                              { label: 'Pending', value: '175' },
                            ].map((stat, i) => (
                              <div
                                key={i}
                                className="bg-gray-50 rounded-xl p-2 sm:p-3 text-center border border-gray-100"
                              >
                                <div className="text-lg sm:text-2xl font-bold text-gray-900 leading-tight">
                                  {stat.value}
                                </div>
                                <div className="text-[10px] sm:text-xs text-gray-600 whitespace-nowrap mt-0.5">
                                  {stat.label}
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-2">
                            {['VIP Lounge Access', 'Lunch Voucher', 'Workshop Pass'].map(
                              (item, i) => (
                                <div
                                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"
                                  key={i}
                                >
                                  <span className="text-sm text-gray-700">{item}</span>
                                  <div className="w-2 h-2 bg-[#f1592a] rounded-full" />
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )}
                      {product.title === 'Parcel Management' && (
                        <div className="space-y-4">
                          {[
                            {
                              id: '#PKG-1247',
                              recipient: 'Marketing Dept',
                              status: 'Delivered',
                              time: '10:30 AM',
                            },
                            {
                              id: '#PKG-1248',
                              recipient: 'John Smith',
                              status: 'In Transit',
                              time: 'Est. 2:00 PM',
                            },
                            {
                              id: '#PKG-1249',
                              recipient: 'HR Department',
                              status: 'Pending',
                              time: 'Est. 4:30 PM',
                            },
                          ].map((parcel, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.1 }}
                              className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl border border-gray-100"
                            >
                              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200 flex-shrink-0">
                                <Package className="text-gray-700" size={24} strokeWidth={1.5} />
                              </div>
                              <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                                <div className="min-w-0">
                                  <h5 className="font-semibold text-gray-900 truncate">
                                    {parcel.id}
                                  </h5>
                                  <p className="text-xs text-gray-500">
                                    {parcel.recipient} • {parcel.time}
                                  </p>
                                </div>
                                <div
                                  className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${parcel.status === 'Delivered'
                                    ? 'bg-[#f1592a]/10 text-[#f1592a]'
                                    : parcel.status === 'In Transit'
                                      ? 'bg-gray-300 text-gray-700'
                                      : 'bg-gray-200 text-gray-600'
                                    }`}
                                >
                                  {parcel.status}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                      {product.title === 'Parking Management' && (
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-bold text-gray-900">Parking Overview</h4>
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-[#f1592a] rounded-full" />
                              <span className="text-xs text-gray-600">Available</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-5 gap-2 mb-6">
                            {Array.from({
                              length: 20,
                            }).map((_, i) => (
                              <div
                                className={`aspect-square rounded-lg flex items-center justify-center border ${i % 3 === 0 ? 'bg-gray-200 border-gray-300' : 'bg-[#f1592a]/10 border-[#f1592a]/20'}`}
                                key={i}
                              >
                                <Car
                                  className={i % 3 === 0 ? 'text-gray-600' : 'text-[#f1592a]'}
                                  size={16}
                                  strokeWidth={1.5}
                                />
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#f1592a]/5 rounded-xl p-3 text-center border border-[#f1592a]/20">
                              <div className="text-2xl font-bold text-[#f1592a]">14</div>
                              <div className="text-xs text-gray-600">Available</div>
                            </div>
                            <div className="bg-gray-100 rounded-xl p-3 text-center border border-gray-200">
                              <div className="text-2xl font-bold text-gray-700">6</div>
                              <div className="text-xs text-gray-600">Occupied</div>
                            </div>
                          </div>
                        </div>
                      )}
                      {product.title === 'Material Gate Pass' && (
                        <div className="space-y-4">
                          {[
                            {
                              id: 'GP-2401',
                              material: 'Office Supplies',
                              status: 'Approved',
                              approver: 'Manager',
                            },
                            {
                              id: 'GP-2402',
                              material: 'IT Equipment',
                              status: 'Pending',
                              approver: 'IT Head',
                            },
                            {
                              id: 'GP-2403',
                              material: 'Raw Materials',
                              status: 'In Transit',
                              approver: 'Operations',
                            },
                          ].map((pass, i) => (
                            <motion.div
                              key={i}
                              initial={{
                                opacity: 0,
                                x: -20,
                              }}
                              whileInView={{
                                opacity: 1,
                                x: 0,
                              }}
                              viewport={{
                                once: true,
                              }}
                              transition={{
                                delay: i * 0.1,
                              }}
                              className="p-4 bg-gray-50 rounded-xl border border-gray-100"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                                <div>
                                  <h5 className="font-semibold text-gray-900">{pass.id}</h5>
                                  <p className="text-sm text-gray-600">{pass.material}</p>
                                </div>
                                <div
                                  className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${pass.status === 'Approved'
                                    ? 'bg-[#f1592a]/10 text-[#f1592a]'
                                    : pass.status === 'Pending'
                                      ? 'bg-gray-300 text-gray-700'
                                      : 'bg-gray-200 text-gray-600'
                                    }`}
                                >
                                  {pass.status}
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200">
                                  <UserCog className="text-gray-600" size={12} />
                                </div>
                                <span className="text-xs text-gray-500">{pass.approver}</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                      {product.title === 'Access Control Integration' && (
                        <div className="space-y-4">
                          {[
                            {
                              name: 'Main Turnstile A',
                              status: 'Active',
                              activity: 'Last entry 2 mins ago',
                            },
                            {
                              name: 'Server Room Door',
                              status: 'Restricted',
                              activity: 'Authorized personnel only',
                            },
                            {
                              name: 'Executive Elevator',
                              status: 'Active',
                              activity: 'VIP access active',
                            },
                          ].map((door, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.1 }}
                              className="p-4 bg-gray-50 rounded-xl border border-gray-100"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                                <div>
                                  <h5 className="font-semibold text-gray-900">{door.name}</h5>
                                  <p className="text-sm text-gray-600">{door.activity}</p>
                                </div>
                                <div
                                  className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${door.status === 'Active'
                                    ? 'bg-[#f1592a]/10 text-[#f1592a]'
                                    : 'bg-gray-200 text-gray-700'
                                    }`}
                                >
                                  {door.status}
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200">
                                  <Key className="text-gray-600" size={12} />
                                </div>
                                <span className="text-xs text-gray-500">Security Gate</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                    {product.title === 'Meeting Room Management' && (
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                        }}
                        className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                      >
                        <div className="text-center">
                          <div className="text-3xl font-bold text-[#f1592a]">95%</div>
                          <div className="text-xs text-gray-600">Utilization</div>
                        </div>
                      </motion.div>
                    )}
                    {product.title === 'Event Management' && (
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                        className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                      >
                        <div className="flex items-center space-x-3">
                          <Bell className="text-[#f1592a]" size={20} />
                          <div>
                            <p className="text-xs font-bold text-gray-900">New Check-in</p>
                            <p className="text-xs text-gray-600">John Doe</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    {product.title === 'Parcel Management' && (
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                        className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                      >
                        <div className="text-center">
                          <div className="text-3xl font-bold text-[#f1592a]">127</div>
                          <div className="text-xs text-gray-600">This Month</div>
                        </div>
                      </motion.div>
                    )}
                    {product.title === 'Parking Management' && (
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                        className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                      >
                        <div className="flex items-center space-x-3">
                          <Car className="text-[#f1592a]" size={20} />
                          <div>
                            <p className="text-xs font-bold text-gray-900">Slot A-12</p>
                            <p className="text-xs text-gray-600">Just Freed</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    {product.title === 'Material Gate Pass' && (
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                        className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                      >
                        <div className="text-center">
                          <div className="text-3xl font-bold text-[#f1592a]">98%</div>
                          <div className="text-xs text-gray-600">Compliance</div>
                        </div>
                      </motion.div>
                    )}
                    {product.title === 'Access Control Integration' && (
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                        className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                      >
                        <div className="text-center">
                          <div className="text-3xl font-bold text-[#f1592a]">99.9%</div>
                          <div className="text-xs text-gray-600">Uptime</div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                  {/* Floating stat badges */}

                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Material Gate Pass Management Section */}
        <section id="material-gate-pass" className="py-16 md:py-24 bg-gray-50 scroll-mt-[80px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16 max-w-3xl mx-auto"
            >
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#f1592a]/10 to-gray-200/10 rounded-full text-xs md:text-sm font-semibold text-[#f1592a] mb-4">
                Material Gate Pass
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                Material Gate Pass Management System
              </h2>
              <p className="text-md md:text-lg text-gray-600 leading-relaxed">
                Visitorz includes a complete material gate pass system, so the same gate that checks in visitors also controls every item that enters or leaves your premises.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {gatePassFeatures.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-gray-100/80"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 mb-5">
                    <item.icon className="text-gray-700 w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                type="button"
                onClick={() => openDemoModal('Material Gate Pass')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#f1592a] hover:bg-[#ff7a45] text-white font-semibold rounded-full transition-colors"
              >
                <span>Book a Gate Pass Demo</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Built for Any Facility Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 bg-gradient-to-r from-[#f1592a]/10 to-gray-200/10 rounded-full text-xs md:text-sm font-semibold text-[#f1592a] mb-4"
              >
                Who It's For
              </motion.span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4 text-center">
                Built for Any Facility That Manages People
              </h2>
              <p className="text-md md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed text-center">
                If people enter and exit your premises, Visitorz makes that process safer, faster, and fully documented.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {facilityTypes.map((facility, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl border border-gray-100/80 transition-all duration-300 flex flex-col items-center text-center h-full justify-start"
                >
                  <div className="relative w-12 h-12 group-hover:scale-110 transition-transform shrink-0 mb-6">
                    <div className="w-full h-full bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-white transition-all border border-gray-100 group-hover:border-[#f1592a]/10">
                      <facility.icon className="text-gray-700 w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#f1592a] rounded-full border-2 border-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{facility.title}</h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{facility.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 right-0 w-96 h-96 bg-[#f1592a]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f1592a]/5 rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16 md:mb-24"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 bg-gradient-to-r from-[#f1592a]/10 to-gray-200/10 rounded-full text-xs md:text-sm font-semibold text-[#f1592a] mb-4"
              >
                How It Works
              </motion.span>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-center">
                A Complete Visit in Under 30 Seconds
              </h2>
              <p className="text-md md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed text-center">
                From the moment a visitor arrives to the moment they're cleared to enter - Visitorz handles everything.
              </p>
            </motion.div>

            {/* Steps Row */}
            <div className="relative max-w-6xl mx-auto">
              {/* Connecting line for desktop */}
              <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#f1592a]/20 via-indigo-500/20 to-[#f1592a]/20 pointer-events-none z-0" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Circle Container */}
                    <div className="w-14 h-14 rounded-full bg-white-600/20 border border-white-500/30 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:bg-[#f1592a]/20 group-hover:border-[#f1592a]/40 transition-all duration-300 shadow-lg shadow-indigo-500/5">
                      <step.icon className="text-white group-hover:text-[#f1592a] w-6 h-6 transition-colors" strokeWidth={1.5} />
                    </div>
                    {/* Title */}
                    <h3 className="text-base md:text-lg font-bold text-white mb-2">{step.title}</h3>
                    {/* Description */}
                    <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-xs sm:max-w-sm lg:max-w-none">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#f1592a] via-[#ff7a45] to-[#f1592a]">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="relative z-10">
                <motion.div
                  initial={{
                    scale: 0,
                  }}
                  whileInView={{
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6 border border-white/40"
                >
                  <Shield className="text-white w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
                </motion.div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  See What Your Reception
                  Should Actually Look Like
                </h2>
                <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Book a 30-minute demo. We'll walk you through the full platform, show you how it works for your facility type, and answer every question you have - no commitment required.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div onClick={() => openDemoModal('Visitorz Management System')} className="w-full sm:w-auto flex justify-center cursor-pointer">
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-white text-[#f1592a] rounded-full shadow-2xl hover:shadow-white/50 transition-all font-semibold flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span className="text-sm md:text-md">Schedule a Demo</span>
                    </motion.button>
                  </div>
                  <a href="/assets/Visitorz-brochure.pdf" download="Visitorz-brochure.pdf" className="w-full sm:w-auto">
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-transparent text-white rounded-full border-2 border-white hover:bg-white hover:text-[#f1592a] transition-all font-semibold flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span className="text-sm md:text-md">Download Brochure</span>
                    </motion.button>
                  </a>
                </div>
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.3,
                  }}
                  className="mt-10 flex flex-wrap items-center justify-center gap-8 text-white/80"
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />{' '}
                    <span className="text-sm md:text-md">Audit Ready</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />{' '}
                    <span className="text-sm md:text-md">Works without Internet</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />{' '}
                    <span className="text-sm md:text-md">Live in 7 days</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </LayoutWrapper>
  )
}

export default VisitorManagementPage
