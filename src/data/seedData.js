/**
 * Verified school content & safe preview fallback data for V.L.M. Hr. Sec. English School, Raipur.
 * IMPORTANT: Contains ONLY verified facts from the brief plus clearly marked editable placeholders.
 * Zero invented rankings, pass rates, affiliation numbers, or testimonials.
 */

export const SEED_SETTINGS = {
  id: 1,
  school_name: 'V.L.M. Hr. Sec. English School',
  school_short_name: 'V.L.M.',
  school_subtitle: 'HR. SEC. ENGLISH SCHOOL',
  vlm_full_form: 'Vaibhav Laxmi Mata',
  vlm_meaning:
    'Named in reverence to Vaibhav Laxmi Mata — a symbol of wealth, love, material and spiritual prosperity, fortune, and beauty.',
  tagline: 'Believing in Success',
  logo_url: '/images/vlm-logo.png',
  office_phone: '0771-4912999',
  mobile_primary: '+91 9516290000',
  mobile_secondary: '+91 9617377000',
  email: 'vlmenglishschool@gmail.com',
  domain: 'www.vlmenglishschool.in',
  board_affiliation: 'Pending verification (CGBSE / CBSE)',
  established_year: 'Pending verification',
  session_label: 'Admissions Inquiries Open',
  credit_url: null,
  hero_slides: [
    {
      headline_line1: 'Believing in Success.',
      headline_line2: 'Shaping Tomorrow.',
      subtitle:
        'A safe, happy, and structured co-educational English-medium school community in Raipur, Chhattisgarh — nurturing strong foundations, values, and joyful learning.',
      image_url: '/images/hero-students.jpg',
    },
  ],
  social_links: {
    facebook: '',
    instagram: '',
    youtube: '',
  },
  grievance_committee: [
    {
      role: 'Chairperson / Principal',
      name: 'Pending Admin Update',
      campus: 'All Campuses',
      contact: '0771-4912999',
    },
    {
      role: 'Senior Faculty Representative',
      name: 'Pending Admin Update',
      campus: 'Sundar Nagar (Main)',
      contact: '+91 9516290000',
    },
    {
      role: 'Branch Coordinator',
      name: 'Pending Admin Update',
      campus: 'Sejbahar & Khilora',
      contact: '+91 9617377000',
    },
    {
      role: 'Parent / External Representative',
      name: 'Pending Admin Update',
      campus: 'Committee Member',
      contact: 'vlmenglishschool@gmail.com',
    },
  ],
};

export const SEED_CAMPUSES = [
  {
    id: 'campus-sundar-nagar',
    slug: 'sundar-nagar',
    name: 'V.L.M. Hr. Sec. English School',
    short_name: 'Sundar Nagar',
    label: 'Main Campus',
    is_main: true,
    udise_code: '22110422517',
    class_range: 'Nursery onwards (upper class pending update)',
    address: 'OM Society, Sundar Nagar, Raipur, Chhattisgarh',
    phone: '0771-4912999',
    whatsapp: '919516290000',
    email: 'vlmenglishschool@gmail.com',
    map_url: 'https://maps.google.com/?q=OM+Society+Sundar+Nagar+Raipur+Chhattisgarh',
    map_embed_query: 'OM Society, Sundar Nagar, Raipur, Chhattisgarh',
    timings: 'Pending verification (update in Admin)',
    image_url: '/images/classroom-desks.jpg',
    transport_note: 'Route details available at the campus office (pending PDF upload).',
    display_order: 1,
    is_active: true,
  },
  {
    id: 'campus-sejbahar',
    slug: 'sejbahar',
    name: 'V.L.M. English School',
    short_name: 'Sejbahar',
    label: 'Branch 1',
    is_main: false,
    udise_code: '22110420511',
    class_range: 'Nursery onwards (exact range pending update)',
    address: 'LIG-1014, Phase-1, Old Dhamtari Road, Sejbahar, Raipur, Chhattisgarh',
    phone: '+91 9516290000',
    whatsapp: '919516290000',
    email: 'vlmenglishschool@gmail.com',
    map_url:
      'https://maps.google.com/?q=LIG-1014+Phase-1+Old+Dhamtari+Road+Sejbahar+Raipur+Chhattisgarh',
    map_embed_query: 'Phase 1, Old Dhamtari Road, Sejbahar, Raipur, Chhattisgarh',
    timings: 'Pending verification (update in Admin)',
    image_url: '/images/campus-walk.jpg',
    transport_note: 'Contact the branch coordinator for current bus/van coverage.',
    display_order: 2,
    is_active: true,
  },
  {
    id: 'campus-khilora',
    slug: 'khilora',
    name: 'V.L.M. Hr. Sec. English School',
    short_name: 'Khilora',
    label: 'Branch 2',
    is_main: false,
    udise_code: '[PENDING_UDISE_KHILORA]',
    class_range: 'Nursery to Class XII',
    address: 'Near Swagat Gate, Khilora, Raipur, Chhattisgarh',
    phone: '+91 9617377000',
    whatsapp: '919617377000',
    email: 'vlmenglishschool@gmail.com',
    map_url: 'https://maps.google.com/?q=Swagat+Gate+Khilora+Raipur+Chhattisgarh',
    map_embed_query: 'Swagat Gate, Khilora, Raipur, Chhattisgarh',
    timings: 'Pending verification (update in Admin)',
    image_url: '/images/library-books.jpg',
    transport_note: 'Contact the campus desk for current transport routes.',
    display_order: 3,
    is_active: true,
  },
];

export const LEARNING_PILLARS = [
  {
    id: 'academics',
    title: 'Strong Academics',
    description:
      'Structured English-medium instruction that builds clear fundamentals from Nursery onwards.',
    icon: 'BookOpen',
    to: '/academics',
  },
  {
    id: 'values',
    title: 'Values & Respect',
    description:
      'Every child is treated with dignity, cultivating honesty, self-esteem, and kindness.',
    icon: 'HeartHandshake',
    to: '/about',
  },
  {
    id: 'partnership',
    title: 'Parent Partnership',
    description:
      'Close home-school collaboration so families and teachers guide each learner together.',
    icon: 'Users',
    to: '/about',
  },
  {
    id: 'cocurricular',
    title: 'Co-Curricular Growth',
    description:
      'Activities that spark imagination, communication skills, and cooperative teamwork.',
    icon: 'Sparkles',
    to: '/facilities',
  },
  {
    id: 'safe-campus',
    title: 'Safe Campus',
    description:
      'A calm, happy, and structured environment backed by an active Grievance Redressal Cell.',
    icon: 'ShieldCheck',
    to: '/grievance-cell',
  },
];

export const SEED_LEADERSHIP = [
  {
    id: 'lead-principal',
    role_type: 'principal',
    name: "Principal's Desk",
    designation: 'V.L.M. Hr. Sec. English School, Raipur',
    qualification: 'Editable in Admin CMS',
    photo_url: '',
    short_quote:
      'We are committed to providing a solid foundation in a nurturing environment where children unfold their potential and experience joyful learning.',
    full_message:
      'Dear Parents and Guardians,\n\nWelcome to V.L.M. Hr. Sec. English School, inspired by the grace of Vaibhav Laxmi Mata — symbolizing wealth, love, material and spiritual prosperity, fortune, and beauty.\n\nWe are committed to providing a solid foundation in a structured, safe, and nurturing environment where every child unfolds their potential and experiences joyful learning. Our teachers encourage curiosity, self-esteem, communication skills, and cooperative teamwork alongside sound academic habits.\n\nWe invite families across Raipur to visit our Sundar Nagar, Sejbahar, or Khilora campuses and partner with us in shaping a confident future for your child.\n\n(Principal name, qualifications, and portrait can be updated anytime via Admin -> Leadership Messages.)',
    display_order: 1,
    is_published: true,
  },
  {
    id: 'lead-management',
    role_type: 'management',
    name: 'Management Team Message',
    designation: 'School Trust & Administration',
    qualification: 'Editable in Admin CMS',
    photo_url: '',
    short_quote:
      'A strong home-school partnership treats every child with respect and builds meaningful friendships alongside steady academic progress.',
    full_message:
      'Dear Parents, Students, and Well-Wishers,\n\nAt V.L.M. Hr. Sec. English School, we believe a school should feel like a safe, happy, and structured second home. Our vision centers on a strong home-school partnership where parents and educators communicate openly and treat every child with patience and respect.\n\nAcross our three branches — Sundar Nagar (Main Campus), Sejbahar (Branch 1), and Khilora (Branch 2) — our goal remains simple: steady foundational learning, character development, and genuine care for every learner.\n\n(Management member names, designations, and portraits can be updated anytime via Admin -> Leadership Messages.)',
    display_order: 2,
    is_published: true,
  },
  {
    id: 'lead-partnership',
    role_type: 'management',
    name: 'Home-School Partnership',
    designation: 'Our Guiding Philosophy',
    qualification: 'All Three Campuses',
    photo_url: '',
    short_quote:
      'We nurture self-esteem, imagination, communication skills, and teamwork so students form meaningful friendships and lifelong confidence.',
    full_message:
      'Every child enters school with unique curiosity and strengths. At V.L.M. Hr. Sec. English School, we combine calm classroom structure with warm encouragement.\n\n1. Respectful Environment: Every student is heard and treated with fairness.\n2. Active Communication: Regular updates keep parents involved in learning milestones.\n3. Holistic Expression: Classrooms foster imagination, clear English communication, and cooperative group work.\n4. Accessible Support: Office staff and our Grievance-Harassment Redressal Cell remain reachable across all branches.',
    display_order: 3,
    is_published: true,
  },
];

export const SEED_NOTICES = [
  {
    id: 'notice-1',
    title: 'Admissions Inquiries Open Across All 3 Raipur Campuses',
    content:
      'Submit an online admission inquiry for Sundar Nagar, Sejbahar, or Khilora branch to receive a reference number and direct WhatsApp guidance from the admissions office.',
    campus_id: null,
    category: 'Admissions',
    attachment_url: '',
    is_pinned: true,
    show_in_ticker: true,
    publish_date: '2026-12-20',
    expiry_date: null,
    is_published: true,
  },
  {
    id: 'notice-2',
    title: 'Direct Admissions Helpline: 0771-4912999 / +91 9516290000',
    content:
      'Parents seeking branch timings, transport coverage, or campus visit slots may contact our office desk or reach out on +91 9617377000.',
    campus_id: null,
    category: 'General',
    attachment_url: '',
    is_pinned: false,
    show_in_ticker: true,
    publish_date: '2026-12-18',
    expiry_date: null,
    is_published: true,
  },
  {
    id: 'notice-3',
    title: 'Grievance-Harassment Redressal Cell Confidential Portal Active',
    content:
      'Students, parents, and staff may file confidential concerns online via the Grievance Cell page. Submissions are accessible strictly to authorized administrators.',
    campus_id: null,
    category: 'Compliance',
    attachment_url: '',
    is_pinned: false,
    show_in_ticker: true,
    publish_date: '2026-12-15',
    expiry_date: null,
    is_published: true,
  },
];

export const SEED_FACILITIES = [
  {
    id: 'fac-classrooms',
    title: 'Structured Classrooms',
    description:
      'Clean, airy, English-medium classrooms designed for focused foundational instruction and respectful teacher-student interaction.',
    icon: 'School',
    category: 'Academic Spaces',
  },
  {
    id: 'fac-foundation',
    title: 'Early Years Nurturing Wing',
    description:
      'Warm, supportive spaces for Nursery and primary learners that encourage curiosity, communication, and joyful learning.',
    icon: 'Smile',
    category: 'Primary Care',
  },
  {
    id: 'fac-library',
    title: 'Reading & Study Resources',
    description:
      'Age-appropriate books and reference material supporting reading habits across foundational and senior classes. (Photos editable in Admin.)',
    icon: 'Library',
    category: 'Learning Support',
  },
  {
    id: 'fac-activities',
    title: 'Co-Curricular & Team Activities',
    description:
      'Group tasks, cultural celebrations, and communication activities that build imagination, confidence, and teamwork.',
    icon: 'Trophy',
    category: 'Student Life',
  },
  {
    id: 'fac-safety',
    title: 'Student Safety & Redressal',
    description:
      'Dedicated Grievance-Harassment Redressal Cell ensuring respectful conduct and prompt listening for parents and students.',
    icon: 'ShieldCheck',
    category: 'Wellbeing',
  },
  {
    id: 'fac-transport',
    title: 'Parent Desk & Transport Info',
    description:
      'Campus office guidance for commuting options, bus/van routes, and timings. Route PDFs pending upload in Admin CMS.',
    icon: 'Bus',
    category: 'Logistics',
  },
];

export const SEED_DOCUMENTS = [
  {
    id: 'doc-admission',
    title: 'Admission Guidelines & Checklist',
    category: 'admission',
    description:
      'Required documents and admission process overview. Official PDF can be uploaded via Admin → Documents Manager.',
    file_url: '',
    academic_year: '2026-27',
    campus_id: null,
    is_published: true,
  },
  {
    id: 'doc-fees',
    title: 'Academic Fee Rules & Policy',
    category: 'fees',
    description:
      'Branch-wise fee chart and installment rules awaiting official PDF upload from school administration.',
    file_url: '',
    academic_year: '2026-27',
    campus_id: null,
    is_published: true,
  },
  {
    id: 'doc-exam',
    title: 'Examination & Assessment Policy',
    category: 'examination',
    description:
      'Assessment pattern and promotion guidelines. Upload official circular in Admin CMS.',
    file_url: '',
    academic_year: '2026-27',
    campus_id: null,
    is_published: true,
  },
  {
    id: 'doc-rules',
    title: 'School Rules & Code of Conduct',
    category: 'rules',
    description:
      'Daily discipline, attendance, and respectful behavior standards supporting a safe learning community.',
    file_url: '',
    academic_year: '2026-27',
    campus_id: null,
    is_published: true,
  },
  {
    id: 'doc-calendar',
    title: 'Academic Calendar',
    category: 'calendar',
    description:
      'Term dates, PTM schedules, and school holidays. Pending official upload in Admin CMS.',
    file_url: '',
    academic_year: '2026-27',
    campus_id: null,
    is_published: true,
  },
  {
    id: 'doc-grievance',
    title: 'Grievance-Harassment Redressal Charter',
    category: 'grievance',
    description:
      'Reporting process and child-safety principles across Sundar Nagar, Sejbahar, and Khilora branches.',
    file_url: '',
    academic_year: '2026-27',
    campus_id: null,
    is_published: true,
  },
  {
    id: 'doc-mandatory',
    title: 'Mandatory School Information (UDISE)',
    category: 'mandatory',
    description:
      'Sundar Nagar UDISE: 22110422517 | Sejbahar UDISE: 22110420511 | Khilora UDISE: Pending Verification.',
    file_url: '',
    academic_year: '2026-27',
    campus_id: null,
    is_published: true,
  },
];

export const SEED_GALLERY = [
  {
    id: 'gal-1',
    title: 'Collaborative Classroom Learning',
    caption:
      'Illustrative visual preview — replace with real V.L.M. classroom photographs via Admin → Gallery Manager.',
    media_type: 'image',
    category: 'campus',
    campus_id: 'campus-sundar-nagar',
    media_url: '/images/teacher-class.jpg',
    thumbnail_url: '/images/teacher-class.jpg',
    event_date: '2026-12-01',
    is_featured: true,
    is_published: true,
  },
  {
    id: 'gal-2',
    title: 'Annual Events & Sports Day',
    caption:
      'Upload photographs from annual day, sports meet, and celebrations directly in Admin → Gallery Manager.',
    media_type: 'image',
    category: 'events',
    campus_id: 'campus-sejbahar',
    media_url: '/images/sports-field.jpg',
    thumbnail_url: '/images/sports-field.jpg',
    event_date: '2026-11-20',
    is_featured: true,
    is_published: true,
  },
  {
    id: 'gal-3',
    title: 'Newspaper Press Archive',
    caption:
      'Dedicated space for scanned newspaper highlights and school announcements.',
    media_type: 'image',
    category: 'newspaper',
    campus_id: 'campus-khilora',
    media_url: '/images/newspaper-press.jpg',
    thumbnail_url: '/images/newspaper-press.jpg',
    event_date: '2026-11-10',
    is_featured: true,
    is_published: true,
  },
  {
    id: 'gal-4',
    title: 'Campus Walkthrough Videos',
    caption:
      'Paste YouTube links in Admin → Gallery Manager for lazy-loaded playback and automatic thumbnails.',
    media_type: 'video',
    category: 'videos',
    campus_id: null,
    media_url: '',
    thumbnail_url: '/images/art-table.jpg',
    event_date: '2026-10-15',
    is_featured: true,
    is_published: true,
  },
];

export const SEED_FACULTY = [
  {
    id: 'fac-mem-1',
    name: 'Principal (Name Pending Update)',
    designation: 'Principal',
    department: 'Administration',
    qualification: 'Update in Admin → Faculty',
    campus_id: 'campus-sundar-nagar',
    photo_url: '',
    display_order: 1,
    is_published: true,
  },
  {
    id: 'fac-mem-2',
    name: 'Branch Coordinator — Sejbahar',
    designation: 'Academic Coordinator',
    department: 'Primary & Middle',
    qualification: 'Update in Admin → Faculty',
    campus_id: 'campus-sejbahar',
    photo_url: '',
    display_order: 2,
    is_published: true,
  },
  {
    id: 'fac-mem-3',
    name: 'Branch Coordinator — Khilora',
    designation: 'Academic Coordinator',
    department: 'Nursery to Class XII',
    qualification: 'Update in Admin → Faculty',
    campus_id: 'campus-khilora',
    photo_url: '',
    display_order: 3,
    is_published: true,
  },
  {
    id: 'fac-mem-4',
    name: 'English & Humanities Faculty',
    designation: 'Department Placeholder',
    department: 'Languages & Humanities',
    qualification: 'Add staff profiles in Admin',
    campus_id: 'campus-sundar-nagar',
    photo_url: '',
    display_order: 4,
    is_published: true,
  },
];

export const CLASS_OPTIONS = [
  'Nursery',
  'LKG / KG-I',
  'UKG / KG-II',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
  'Class XI (Science / Commerce / Arts)',
  'Class XII',
];

export const PARENT_UTILITY_LINKS = [
  {
    title: 'Admission Process',
    description: 'Step-by-step guide & required checklist for new inquiries.',
    to: '/academics#admission-rules',
    icon: 'ClipboardList',
  },
  {
    title: 'Examination & Assessment',
    description: 'Evaluation guidelines and downloadable assessment circulars.',
    to: '/academics#exam-policy',
    icon: 'FileCheck2',
  },
  {
    title: 'Academic Fee Rules',
    description: 'Fee policy notices and upcoming campus-wise PDF charts.',
    to: '/academics#fee-rules',
    icon: 'WalletCards',
  },
  {
    title: 'School Rules',
    description: 'Attendance, uniform, and respectful code of conduct.',
    to: '/academics#school-rules',
    icon: 'BookMarked',
  },
  {
    title: 'Faculty Directory',
    description: 'Browse leadership and teaching staff across all 3 branches.',
    to: '/faculty',
    icon: 'GraduationCap',
  },
  {
    title: 'Grievance-Harassment Cell',
    description: 'Confidential reporting portal and redressal committee charter.',
    to: '/grievance-cell',
    icon: 'ShieldAlert',
  },
];

export const ADMISSIONS_FAQS = [
  {
    q: 'Which campuses are open for admission inquiries?',
    a: 'Parents can inquire for all three Raipur campuses: Main Campus (Sundar Nagar), Branch 1 (Sejbahar), and Branch 2 (Khilora).',
  },
  {
    q: 'What classes are offered at V.L.M. School?',
    a: 'V.L.M. is a co-educational English-medium school offering admissions from Nursery onwards. Khilora branch is confirmed from Nursery to Class XII; please confirm specific seat availability for Sundar Nagar and Sejbahar directly with the campus office.',
  },
  {
    q: 'What happens after I submit the online admission inquiry form?',
    a: 'Your inquiry receives a unique reference number (e.g., VLM-2026-XXXX). You can immediately send the pre-filled details to the branch WhatsApp desk or print the acknowledgment slip for your campus visit.',
  },
  {
    q: 'How can I verify fee rules, timings, and board affiliation?',
    a: 'Official fee charts, campus timings, and board affiliation certificates can be uploaded directly to the Academics & Downloads page by the administration. For immediate clarification, call 0771-4912999.',
  },
];
