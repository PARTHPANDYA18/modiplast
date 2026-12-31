export interface OfficeUnit {
  id: 'unit-1' | 'unit-2';
  name: string;
  shortLabel: string;
  companyName: string;
  addressLines: string[];
  fullAddress: string;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
}

export const COMPANY_INFO = {
  name: 'ModiPlast Exim Pvt. Ltd.',
  tagline: 'Your Trusted Tape Partner For Every Industry.',
  locationTag: 'Based in Ahmedabad, Gujarat',
  phoneDisplay: '+91 9924982498',
  phoneHref: 'tel:+919924982498',
  email: 'sales@modiplast.in',
  emailHref: 'mailto:sales@modiplast.in',
  hours: 'Monday–Saturday · 8:00 AM – 7:00 PM',
  brands: ['Rio', 'Elite'],
  empanelledClients: [
    'BPCL',
    'IOCL',
    'HPCL',
    'Adani Gas',
    'Gujarat Gas',
    'BHEL',
    'NMDC',
  ],
  heroIntro:
    "ModiPlast Exim Pvt. Ltd. is India’s trusted industrial tape manufacturing partner, engineering BIS-certified sealing solutions for the world's most demanding infrastructure networks. As an officially empanelled vendor for national energy corporations, our high-tonnage manufacturing guarantees uninterrupted supply for global OEM and EPC partners.",
  aboutSummary:
    "ModiPlast Exim Pvt. Ltd. provides a complete spectrum of industrial tape solutions for global infrastructure networks. We proudly manufacture premium PTFE Thread Seal, PVC Insulation Tapes, and Cushion Compound Rubber tapes, while dealing in high-volume Bitumen, Butyl, Fiberglass Mesh, Masking tapes and other specialized adhesive tapes. We are the ultimate zero-leakage partner for the world's most demanding projects.",
  aboutExtended: [
    'Marketed under our premium "Rio" and "Elite" brands, our comprehensive range of tapes serves critical applications across the electrical, packaging, logistics, and heavy infrastructure sectors. They are recognized globally for aggressive adhesion strength, extreme durability, and dependable zero-leakage performance under the most demanding operating conditions.',
    'We operate an ISO 9001 certified manufacturing facility, producing sealing solutions that strictly comply with BIS IS 14643:1999 (CM/L-7200290412) standards alongside official statutory approvals from LERC and CEIL.',
    'This uncompromising commitment to manufacturing excellence has earned us the prestigious BIS 1st Position Award, MSME recognition, and honors at Vibrant Gujarat under the "Make in India" initiative. As a trusted, officially empanelled vendor, we actively secure the supply chains of national energy and industrial giants including BPCL, IOCL, HPCL, Adani Gas, Gujarat Gas, BHEL, and NMDC. Backed by our ongoing capacity expansion, we guarantee uninterrupted, high-tonnage scalability to seamlessly fulfill the complex volume demands of our global EPC and OEM partners.',
  ],
  networkTable: [
    { state: 'Madhya Pradesh', cities: 'Bhopal, Indore, Dabra, Sheopur, Mandsaur, Nimbahera, Ratlam' },
    { state: 'Karnataka', cities: 'Jorhat, Dibrugarh, Siliguri' },
    { state: 'Goa', cities: 'Bangalore, Hubli' },
    { state: 'West Bengal', cities: 'Goa' },
    { state: 'Andhra Pradesh', cities: 'Asansol, Kolkata, Kharagpur, Raniganj' },
    { state: 'South India', cities: 'Hyderabad, Vijayawada, Pondicherry, Karimnagar' },
    { state: 'Uttar Pradesh', cities: 'Agra, Banaras, Lucknow, Kanpur' },
    {
      state: 'Rajasthan',
      cities: 'Jaipur, Bhilwara, Chittorgarh, Dungarpur, Sumerpur, Udaipur, Jodhpur, Kota, Bikaner, Sikar',
    },
    { state: 'Delhi', cities: 'Delhi' },
    { state: 'Chhattisgarh', cities: 'Raipur, Raigarh, Bilaspur, Ranchi' },
    { state: 'Punjab', cities: 'Ludhiana, Jalandhar, Amritsar' },
    { state: 'Haryana', cities: 'Karnal, Sirsa, Hisar, Rewari' },
    {
      state: 'Maharashtra',
      cities: 'Solapur, Kolhapur, Tembhurni, Ahmednagar, Vasai, Mumbai, Nashik, Jalgaon, Shahada, Dhule',
    },
    {
      state: 'Gujarat',
      cities:
        'Vadodara, Surat, Ahmedabad, Rajkot, Junagadh, Surendranagar, Halvad, Mehsana, Deesa, Amreli, Bhuj, Patan, Gandhidham, Mahuva, Wankaner',
    },
  ],
  statistics: [
    { id: 'established', value: 2000, suffix: '', label: 'Established in the year' },
    { id: 'products', value: 56, suffix: '', label: 'Our Products' },
    { id: 'clients', value: 1000, suffix: '+', label: 'Happy Clients' },
  ],
  whyChooseUs: [
    {
      number: '01',
      title: 'Quality Excellence',
      description:
        'At Modiplast Exim Pvt. Ltd., we prioritize delivering superior products under our brands RIO and ELITE, meeting global standards for reliability and durability.',
    },
    {
      number: '02',
      title: 'One-Stop Solution',
      description:
        'We offer a wide range of adhesive and industrial products, including PTFE thread seal tapes, PVC tapes, drywall tapes, rubber tapes, duct tapes, bitumen tapes, and butyl tapes.',
    },
    {
      number: '03',
      title: 'Advanced Technology',
      description:
        'With manufacturing facilities in Ahmedabad, Gujarat, we ensure precision, innovation, and consistent performance in every product.',
    },
    {
      number: '04',
      title: 'Trusted Partnerships',
      description:
        'We are committed to providing cost-effective, efficient, and sustainable solutions, backed by prompt service and strong client partnerships.',
    },
  ],
  governmentAssociations: [
    {
      title: 'Bureau of Indian Standards (BIS), Ahmedabad',
      subtitle: 'Manak Samvad Programme',
      image: '/assets/events/vibrant-gujarat.png',
      caption:
        'Participation in the BIS Ahmedabad Manak Samvad initiative, reinforcing our commitment to national quality standards and regulatory compliance.',
    },
    {
      title: 'Vibrant Gujarat Regional Conference',
      subtitle: 'North Gujarat',
      image: '/assets/events/bis-event-1.png',
      caption:
        'Engagement on the Vibrant Gujarat Regional Conference platform, supporting industrial growth and the Make in India initiative.',
    },
  ],
  industryEvents: [
    {
      title: 'MSME Conclave Awards 2025',
      subtitle: 'Award Ceremony',
      image: '/assets/events/bis-event-2.png',
      caption:
        'ModiPlast Exim Pvt. Ltd. leadership accepting recognition at the Divya Bhaskar MSME Conclave Awards 2025 ceremony.',
    },
    {
      title: "Jury's Choice Award — MSME Sector",
      subtitle: 'Trophy & Certificate of Achievement',
      image: '/assets/awards/bis-award-1.png',
      caption:
        "Awarded the Jury's Choice Award at the Divya Bhaskar MSME Conclave Awards 2025 for outstanding contribution to the MSME sector.",
    },
  ],
  events: [
    {
      title: 'Bureau of Indian Standards (BIS), Ahmedabad',
      image: '/assets/events/vibrant-gujarat.png',
      caption: 'Participation in the BIS Ahmedabad Manak Samvad programme.',
    },
    {
      title: 'Vibrant Gujarat Regional Conference',
      image: '/assets/events/bis-event-1.png',
      caption: 'Engagement at the Vibrant Gujarat Regional Conferences (North Gujarat).',
    },
    {
      title: 'MSME Conclave Awards 2025 — Award Ceremony',
      image: '/assets/events/bis-event-2.png',
      caption: 'Award ceremony at the Divya Bhaskar MSME Conclave Awards 2025.',
    },
    {
      title: "Jury's Choice Award — Trophy & Certificate",
      image: '/assets/awards/bis-award-1.png',
      caption: "Divya Bhaskar MSME Conclave Awards 2025 Jury's Choice Award.",
    },
  ],
  quality: {
    heading: 'Quality Management System (QMS) & Quality Assurance Plan (QAP)',
    intro: [
      'At ModiPlast Exim Pvt. Ltd., zero-leakage reliability and high-voltage safety are engineered into every stage of our manufacturing process. We operate under a highly structured, ISO 9001 Certified Quality Management System (QMS) that guarantees complete traceability, operational consistency, and continuous improvement from raw material procurement to global dispatch.',
      'Embedded within this framework is our rigorous Quality Assurance Plan (QAP), executed daily by our fully equipped, in-house testing laboratory. From initial raw material purity analysis to in-process dimensional checks and final mechanical testing for pressure and chemical resistance, our QAP guarantees that every batch of "Rio" and "Elite" tape strictly conforms to BIS IS standards.',
    ],
    stagesTitle:
      'To execute this, our in-house laboratory enforces a strict Quality Assurance Plan (QAP) at three critical stages:',
    stages: [
      {
        step: '01',
        title: 'Raw Material Inspection',
        description:
          'Incoming polymers, PVC resins, and compounds are strictly evaluated for purity and thermal stability before entering the extrusion and coating lines.',
      },
      {
        step: '02',
        title: 'In-Process Control',
        description:
          'Continuous digital monitoring ensures exact dimensional accuracy, uniform density, and flawless adhesive thickness during the slitting and rewinding phases.',
      },
      {
        step: '03',
        title: 'Final Batch Testing',
        description:
          'Before packaging, every lot is subjected to rigorous mechanical and electrical testing for tensile strength, elongation, dielectric breakdown, aggressive chemical resistance, and extreme pressure thresholds.',
      },
    ],
    certifications: [
      {
        label: 'ISO 9001 Certified',
        detail: 'Structured Quality Management System (QMS) ensuring complete batch traceability.',
      },
      {
        label: 'BIS Compliance (PTFE)',
        detail: 'BIS IS 14643:1999 (CM/L-7200290412) for our PTFE Thread Seal Tapes.',
      },
      {
        label: 'BIS Compliance (PVC)',
        detail: 'BIS IS 7809, Part 3, Section 1 (CM/L-7200072503) for our PVC Insulation Tapes.',
      },
      {
        label: 'National Recognition',
        detail: 'Proud recipient of the prestigious BIS All India 1st license for outstanding manufacturing excellence.',
      },
      {
        label: 'Statutory Approvals',
        detail:
          'Officially audited and approved by the LPG Equipment Research Centre (LERC) and Certification Engineers International Ltd. (CEIL), rigorously tested and verified by ERDA.',
      },
    ],
  },
  units: [
    {
      id: 'unit-1',
      name: 'Unit 1 — Naroda GIDC',
      shortLabel: 'Unit 1',
      companyName: 'ModiPlast Exim Private Limited',
      addressLines: [
        'F/11, Phase-2 (Lane-4),',
        'Naroda GIDC Estate,',
        'Opp. Modern Bakery, Naroda,',
        'Ahmedabad, Gujarat - 382330, India.',
      ],
      fullAddress:
        'ModiPlast Exim Private Limited, F/11 Phase-2 (Lane-4), Naroda GIDC Estate, Opp. Modern Bakery, Naroda, Ahmedabad, Gujarat - 382330, India.',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=ModiPlast%20Exim%20Pvt.%20Ltd.%20(Unit-1)%2C%20F%2F11%2C%20Phase%3A%202%2C%20Lane-%204%2C%20opp.%20Modern%20Bakery%20Road%2C%20near%20Bank%20Of%20Baroda%2C%20GIDC%20Naroda%2C%20Ahmedabad%2C%20Gujarat%20382330%2C%20India&z=15&output=embed',
      mapDirectionsUrl:
        'https://maps.google.com/?q=ModiPlast+Exim+Pvt.+Ltd.+Unit-1+Naroda+GIDC+Ahmedabad+382330',
    },
    {
      id: 'unit-2',
      name: 'Unit 2 — Odhav GIDC',
      shortLabel: 'Unit 2',
      companyName: 'ModiPlast Exim Pvt. Ltd.',
      addressLines: [
        'B-330, Road No. 39,',
        'Near Minal Hotel, Opp. New Water Tank,',
        'Chotalalni Chali Cross Road,',
        'Odhav, Ahmedabad - 382415, Gujarat, India.',
      ],
      fullAddress:
        'ModiPlast Exim Pvt. Ltd., B-330 Road No. 39, Nr. Minal Hotel, Opp. New Water Tank, Chotalalni Chali Cross Road, Odhav, Ahmedabad - 382415, Gujarat, India.',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=Road%20Number%2039%2C%20Nr.%20R%20Kumar%20Metals%2C%20ModiPlast%20Exim%20Pvt%20Ltd.%2C%20Unit%20-%202%2C%20B-330%2C%20opp.%20New%20Water%20Tank%2C%20G.I.D.C%2C%20Odhav%2C%20Ahmedabad%2C%20Gujarat%20382415%2C%20India&z=15&output=embed',
      mapDirectionsUrl:
        'https://maps.google.com/?q=ModiPlast+Exim+Pvt+Ltd+Unit+2+B-330+Odhav+Ahmedabad+382415',
    },
  ] satisfies OfficeUnit[],
};
