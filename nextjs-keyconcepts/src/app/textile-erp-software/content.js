import {
  Layers,
  Factory,
  Truck,
  Palette,
  ShoppingCart,
  BarChart3,
} from 'lucide-react'

export const textileFaqs = [
  {
    question: 'What is a textile ERP?',
    answer:
      'A textile ERP manages the full textile chain in one system: yarn and grey fabric stock, weaving or knitting, job work, dyeing and processing, finished goods, orders, dispatch and accounts.',
  },
  {
    question: 'Is this ERP suitable for Surat weavers, processors and traders?',
    answer:
      'Yes. It is designed for how Surat textile businesses work, including job work with outside units, grey to finished conversion, taka and meter tracking, broker and agent commissions, and credit tracking with traders.',
  },
  {
    question: 'What does "AI-powered" mean in this textile ERP?',
    answer:
      'The ERP uses your own data to forecast yarn and grey demand, flag delayed job work, highlight slow-moving designs and overdue payments, and let owners ask questions in plain language instead of digging through reports.',
  },
  {
    question: 'Can it track job work given to outside units?',
    answer:
      'Yes. Material issued to job workers, quantities received back, shortages, rates and payments are tracked for every challan, so you always know what is lying with which unit.',
  },
  {
    question: 'Does it work on mobile?',
    answer:
      'Owners and managers can check stock, orders, dispatch and outstanding payments from their phone. [TO CONFIRM: mobile app vs mobile web]',
  },
  {
    question: 'How much does a textile ERP cost?',
    answer:
      'Cost depends on the number of units, users and modules you need. [TO CONFIRM: starting price and typical timeline] Book a free consultation and we will share an estimate for your business.',
  },
]

export const textileContent = {
  enquirySource: 'Textile ERP Software',
  badge: 'AI-Powered Textile ERP',
  h1Lead: 'AI-Powered Textile ERP',
  h1Highlight: 'for Surat Weavers, Processors & Traders',
  heroText:
    'Key Concepts builds textile ERP software in Surat that connects yarn, grey fabric, job work, dyeing and processing, orders and accounts in one system, with AI that tells you what to produce, what is stuck and who owes you money.',
  painTitle: 'Where textile businesses lose time and money',
  painIntro:
    'Most textile units in Surat still run on registers, Excel and accounting software that was never made for textile workflows.',
  pains: [
    {
      title: 'No clear view of job work',
      text: 'Material lies with multiple job workers and processors, and nobody knows exactly how many meters are where.',
    },
    {
      title: 'Grey and finished stock mismatch',
      text: 'Taka, meter and design-wise stock rarely matches the books, leading to wrong commitments to buyers.',
    },
    {
      title: 'Payments stuck with traders',
      text: 'Long credit cycles and broker commissions are tracked by hand, so overdue payments are noticed late.',
    },
    {
      title: 'Decisions on gut feel',
      text: 'Which designs sell, which yarn to buy and which orders are profitable is guessed, not measured.',
    },
  ],
  modulesTitle: 'What the textile ERP covers',
  modulesIntro:
    'From yarn purchase to final payment, every step in one connected system.',
  modules: [
    {
      icon: Layers,
      title: 'Yarn & Grey Inventory',
      text: 'Lot, count, shade and taka-wise stock in real time.',
      points: [
        'Yarn lot and count tracking',
        'Grey fabric by taka and meter',
        'Godown and location-wise stock',
      ],
    },
    {
      icon: Factory,
      title: 'Weaving & Production',
      text: 'Plan and track production across looms and units.',
      points: [
        'Loom and beam-wise production',
        'Design and quality master',
        'Daily production and wastage reports',
      ],
    },
    {
      icon: Truck,
      title: 'Job Work Management',
      text: 'Every challan to outside units tracked to the meter.',
      points: [
        'Issue and receipt challans',
        'Shortage and rate tracking per job worker',
        'Pending material by unit',
      ],
    },
    {
      icon: Palette,
      title: 'Dyeing & Processing',
      text: 'Grey to finished conversion with process costing.',
      points: [
        'Process program and shade tracking',
        'Shrinkage and conversion loss',
        'Processing cost per meter',
      ],
    },
    {
      icon: ShoppingCart,
      title: 'Orders, Dispatch & Brokers',
      text: 'Sales orders to dispatch with broker and agent commission.',
      points: [
        'Order booking and delivery tracking',
        'Packing slips and e-way bill ready data',
        'Broker and agent commission',
      ],
    },
    {
      icon: BarChart3,
      title: 'Accounts & Outstanding',
      text: 'GST-ready accounts with party-wise outstanding.',
      points: [
        'Party-wise credit and ageing',
        'Payment reminders',
        'Profit by order, design and party',
      ],
    },
  ],
  aiTitle: 'The AI layer',
  aiIntro:
    'AI works on top of your textile data to give owners answers, not just reports.',
  aiFeatures: [
    {
      title: 'Demand and design insights',
      text: 'Shows which designs and qualities are moving and which are slow, so you produce what sells.',
    },
    {
      title: 'Yarn and grey forecasting',
      text: 'Predicts yarn and grey requirements from orders and past trends to avoid overbuying.',
    },
    {
      title: 'Job work delay alerts',
      text: 'Flags material that has been with a job worker or processor longer than usual.',
    },
    {
      title: 'Payment risk alerts',
      text: 'Highlights parties whose payments are slowing down before they become bad debts.',
    },
  ],
  whyTitle: 'Why Surat textile businesses choose Key Concepts',
  whyPoints: [
    {
      title: 'Based in Surat',
      text: 'Our team in Vesu, Surat understands local textile workflows and can visit your unit.',
    },
    {
      title: 'Built around your process',
      text: 'Custom modules on a proven Odoo base, configured for how your unit actually works.',
    },
    {
      title: 'AI included, not an add-on',
      text: 'Forecasts and alerts are part of the system from day one.',
    },
    {
      title: 'Support after go-live',
      text: 'Training for your staff and ongoing support once the system is live.',
    },
  ],
  faqs: textileFaqs,
  ctaTitle: 'See the textile ERP for your business',
  ctaText:
    'Tell us whether you are a weaver, processor or trader. We will show how the ERP fits your workflow.',
  relatedLinks: [
    { href: '/custom-erp-solutions', label: 'Custom ERP Solutions' },
    { href: '/chemical-manufacturing-erp', label: 'Chemical Manufacturing ERP' },
    { href: '/product-development', label: 'Product Development' },
  ],
}
