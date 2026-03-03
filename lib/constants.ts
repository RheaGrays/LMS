// College → Program data
export const collegePrograms: Record<string, { value: string; label: string }[]> = {
  'CABE': [
    { value: 'BSBA', label: 'BSBA - Business Administration' },
    { value: 'BSA', label: 'BSA - Accountancy' },
    { value: 'BSMA', label: 'BSMA - Management Accounting' },
    { value: 'BSE', label: 'BSE - Economics' },
    { value: 'BSENTREP', label: 'BS Entrep - Entrepreneurship' },
    { value: 'BSFM', label: 'BSFM - Financial Management' },
    { value: 'BSHRM', label: 'BSHRM - Human Resource Management' },
    { value: 'BSM', label: 'BSM - Marketing' }
  ],
  'CCIS': [
    { value: 'BSIT', label: 'BSIT - Information Technology' },
    { value: 'BSCS', label: 'BSCS - Computer Science' },
    { value: 'BSIS', label: 'BSIS - Information Systems' },
    { value: 'BSCPE', label: 'BSCpE - Computer Engineering' },
    { value: 'BSDS', label: 'BSDS - Data Science' },
    { value: 'BSEMC', label: 'BSEMC - Entertainment and Multimedia Computing' }
  ],
  'CEDAS': [
    { value: 'BSEd', label: 'BSEd - Secondary Education' },
    { value: 'BEEd', label: 'BEEd - Elementary Education' },
    { value: 'BSPsych', label: 'BSPsych - Psychology' },
    { value: 'BSPolSci', label: 'BSPolSci - Political Science' },
    { value: 'BSSW', label: 'BSSW - Social Work' },
    { value: 'BSEng', label: 'BSEng - English' },
    { value: 'BSMath', label: 'BSMath - Mathematics' },
    { value: 'BSPE', label: 'BSPE - Physical Education' },
    { value: 'BAC', label: 'BAC - Communication Arts' }
  ],
  'CHS': [
    { value: 'BSN', label: 'BSN - Nursing' },
    { value: 'BSPharma', label: 'BSPharma - Pharmacy' },
    { value: 'BSMT', label: 'BSMT - Medical Technology' },
    { value: 'BSPT', label: 'BSPT - Physical Therapy' },
    { value: 'BSOT', label: 'BSOT - Occupational Therapy' },
    { value: 'BSRT', label: 'BSRT - Respiratory Therapy' },
    { value: 'BSND', label: 'BSND - Nutrition and Dietetics' },
    { value: 'BSMid', label: 'BSMid - Midwifery' }
  ],
  'COE': [
    { value: 'BSCE', label: 'BSCE - Civil Engineering' },
    { value: 'BSME', label: 'BSME - Mechanical Engineering' },
    { value: 'BSEE', label: 'BSEE - Electrical Engineering' },
    { value: 'BSECE', label: 'BSECE - Electronics Engineering' },
    { value: 'BSChE', label: 'BSChE - Chemical Engineering' },
    { value: 'BSIE', label: 'BSIE - Industrial Engineering' },
    { value: 'BSARE', label: 'BSARE - Agricultural Engineering' }
  ],
  'CSP': [
    { value: 'BPEd', label: 'BPEd - Physical Education' },
    { value: 'BSSp', label: 'BSSp - Sports Science' },
    { value: 'BSESS', label: 'BSESS - Exercise and Sports Science' },
    { value: 'BSPM', label: 'BSPM - Sports Management' }
  ]
};

export const collegeOptions = [
  { value: 'CABE', label: 'CABE - College of Accountancy, Business and Economics' },
  { value: 'CCIS', label: 'CCIS - College of Computing and Information Sciences' },
  { value: 'CEDAS', label: 'CEDAS - College of Education, Arts and Sciences' },
  { value: 'CHS', label: 'CHS - College of Health Sciences' },
  { value: 'COE', label: 'COE - College of Engineering' },
  { value: 'CSP', label: 'CSP - College of Special Programs' }
];

export const yearLevels = [
  { value: '1', label: '1st Year' },
  { value: '2', label: '2nd Year' },
  { value: '3', label: '3rd Year' },
  { value: '4', label: '4th Year' },
  { value: '5', label: '5th Year' }
];

// Default avatar SVG as data URI
export const defaultAvatarSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='%23ffffff44'%3E%3Ccircle cx='12' cy='8' r='4'/%3E%3Cpath d='M12 14c-4 0-6 2-6 4h12c0-2-2-4-6-4z'/%3E%3C/svg%3E";

export const defaultProfileSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='%23e0e0e0'%3E%3Ccircle cx='12' cy='8' r='4'/%3E%3Cpath d='M12 14c-4 0-6 2-6 4h12c0-2-2-4-6-4z'/%3E%3C/svg%3E";
