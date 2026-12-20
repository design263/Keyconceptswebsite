import {
  FlaskConical,
  Boxes,
  ShieldCheck,
  Factory,
  FileText,
  BarChart3,
} from 'lucide-react'

export const chemicalFaqs = [
  {
    question: 'What is a chemical manufacturing ERP?',
    answer:
      'A chemical manufacturing ERP connects formulations, batch production, raw material inventory, quality control, compliance documents, sales and accounts in one system, so every batch can be traced from raw material lot to customer dispatch.',
  },
  {
    question: 'Can the ERP handle chlorination and other batch processes?',
    answer:
      'Yes. Each process step, such as charging, chlorination, reaction time, temperature and pressure readings, and yield, is recorded against the batch. Gas or reagent consumption is posted to inventory automatically, and deviations from the standard batch are flagged for review. [TO CONFIRM: exact process parameters captured for chlorination clients]',
  },
  {
    question: 'Is it built on Odoo or fully custom?',
    answer:
      'We usually build on Odoo and add custom modules for chemical-specific needs like formulation scaling, batch genealogy and hazardous material handling. This keeps costs lower than a fully custom build while fitting your exact process.',
  },
  {
    question: 'Does it support MSDS, COA and export documentation?',
    answer:
      'Yes. Certificates of analysis are generated from QC results for each batch, MSDS documents are linked to products, and export documents such as packing lists and commercial invoices are created from the sales order.',
  },
  {
    question: 'How long does implementation take?',
    answer:
      'A typical chemical ERP rollout takes a few months, depending on the number of plants, products and integrations. [TO CONFIRM: typical timeline and starting price]',
  },
  {
    question: 'Do you work with chemical units outside Surat?',
    answer:
      'Yes. We are based in Vesu, Surat and work with manufacturers across Gujarat, including GIDC estates in Ankleshwar, Vapi, Dahej, Sachin and Bharuch, and across India.',
  },
]

export const chemicalContent = {
  enquirySource: 'Chemical Manufacturing ERP',
  badge: 'Chemical Manufacturing ERP',
  h1Lead: 'Chemical Manufacturing ERP',
  h1Highlight: 'Built for Batch & Chlorination Processes',
  heroText:
    'Key Concepts builds custom Odoo-based ERP for chemical manufacturers in Gujarat and across India. Track every batch from raw material lot to dispatch, control formulations and yields, and generate COA, MSDS and export documents without spreadsheets.',
  painTitle: 'Why generic ERP fails chemical plants',
  painIntro:
    'Chemical production runs on formulations, batches and strict compliance. Most off-the-shelf systems were built for discrete manufacturing and leave the important parts in Excel.',
  pains: [
    {
      title: 'Batch records on paper',
      text: 'Process readings, reaction times and yields are written in registers, so tracing a quality issue back to its raw material lot takes days.',
    },
    {
      title: 'Formulations in spreadsheets',
      text: 'Scaling a recipe for a different batch size, or tracking which version was used, depends on one person and one file.',
    },
    {
      title: 'Raw material stock you cannot trust',
      text: 'Without lot-level tracking and expiry control, plants overstock some materials and run out of others mid-batch.',
    },
    {
      title: 'Slow compliance and export paperwork',
      text: 'COA, MSDS, hazardous goods labels and export documents are prepared by hand for every shipment.',
    },
  ],
  modulesTitle: 'What the chemical ERP covers',
  modulesIntro:
    'One connected system for formulation, production, quality, inventory, compliance and sales.',
  modules: [
    {
      icon: FlaskConical,
      title: 'Formulation & Recipe Control',
      text: 'Versioned formulations with automatic scaling to any batch size.',
      points: [
        'Recipe versions with approval workflow',
        'Auto-scaling of raw materials per batch size',
        'Standard cost per formulation',
      ],
    },
    {
      icon: Factory,
      title: 'Batch & Process Production',
      text: 'Electronic batch records for every process step, including chlorination.',
      points: [
        'Step-wise readings: temperature, pressure, time',
        'Chlorine and reagent consumption posted to stock',
        'Yield and loss tracking per batch',
      ],
    },
    {
      icon: Boxes,
      title: 'Lot-wise Inventory',
      text: 'Full lot and batch genealogy from supplier to customer.',
      points: [
        'Lot and expiry tracking for raw materials',
        'Hazardous material storage locations',
        'Reorder levels based on production plan',
      ],
    },
    {
      icon: ShieldCheck,
      title: 'Quality Control & COA',
      text: 'QC checks at receipt, in-process and final stages.',
      points: [
        'Test parameters per product and stage',
        'Batch hold and release workflow',
        'Certificate of analysis generated per batch',
      ],
    },
    {
      icon: FileText,
      title: 'Compliance & Export Documents',
      text: 'Documents created from the data already in the system.',
      points: [
        'MSDS linked to every product',
        'Packing list, invoice and export paperwork',
        'GST-ready accounting',
      ],
    },
    {
      icon: BarChart3,
      title: 'Costing & Dashboards',
      text: 'Real batch cost and plant performance in one view.',
      points: [
        'Actual vs standard cost per batch',
        'Plant utilisation and yield trends',
        'Sales, receivables and margin reports',
      ],
    },
  ],
  aiTitle: 'AI that helps the plant, not just the office',
  aiIntro:
    'We add practical AI on top of your ERP data so managers can act faster.',
  aiFeatures: [
    {
      title: 'Yield deviation alerts',
      text: 'Flags batches whose yield or process readings drift from the standard before the batch is closed.',
    },
    {
      title: 'Raw material demand forecasting',
      text: 'Predicts material needs from the sales pipeline and production plan to cut overstock.',
    },
    {
      title: 'Ask your ERP in plain language',
      text: 'Managers can ask questions like "which batches used lot 2231?" and get an answer instantly.',
    },
    {
      title: 'Document auto-drafting',
      text: 'COA and export documents are pre-filled from batch and order data, ready for review.',
    },
  ],
  proof: {
    title: 'Results from a Gujarat chemical manufacturer',
    text: 'We built a custom Odoo ERP for a chemical manufacturer in Gujarat, replacing spreadsheets across production, inventory and exports.',
    stats: [
      { value: '35%', label: 'Less overstock' },
      { value: '25 min', label: 'Export docs (was 4 hrs)' },
      { value: '98%+', label: 'Delivery accuracy' },
      { value: '100%', label: 'Team adoption' },
    ],
    link: { href: '/insights/case-studies/custom-erp', label: 'Read the case study' },
  },
  whyTitle: 'Why chemical manufacturers choose Key Concepts',
  whyPoints: [
    {
      title: 'Chemical process experience',
      text: 'We have already mapped batch, formulation and export workflows for a Gujarat chemical plant.',
    },
    {
      title: 'Odoo base, custom fit',
      text: 'Proven Odoo core keeps cost and risk low, with custom modules for your exact process.',
    },
    {
      title: 'Local team in Surat',
      text: 'Our team in Vesu, Surat can visit plants across South Gujarat and GIDC estates.',
    },
    {
      title: 'Support after go-live',
      text: 'Training, support and ongoing improvements after launch.',
    },
  ],
  faqs: chemicalFaqs,
  ctaTitle: 'Plan your chemical ERP with us',
  ctaText:
    'Share your process and current tools. We will map your batch workflow and show what the ERP would look like for your plant.',
  relatedLinks: [
    { href: '/custom-erp-solutions', label: 'Custom ERP Solutions' },
    { href: '/textile-erp-software', label: 'Textile ERP Software' },
    { href: '/product-development', label: 'Product Development' },
  ],
}
