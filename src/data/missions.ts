import type { Mission } from '../types';

export const mockMissions: Mission[] = [
  {
    id: 'start-new-job',
    title: 'Start or Switch to New Job',
    shortDescription: 'Everything you need to legally and smoothly transition into your new role.',
    detailedDescription: 'Navigate the complete process of starting a new job in Saudi Arabia, including contract authentication, medical insurance, and transferring sponsorship (if applicable).',
    iconName: 'briefcase',
    category: 'Employment',
    difficulty: 'Medium',
    estimatedDurationDays: 14,
    fees: [
      { name: 'Sponsorship Transfer Fee', amount: 2000, currency: 'SAR' },
      { name: 'Contract Authentication', amount: 60, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-1', name: 'Signed Employment Contract', description: 'Digital copy of your signed contract from the Qiwa platform.', type: 'Legal' },
      { id: 'doc-2', name: 'Passport Copy', description: 'Clear copy of your valid passport.', type: 'Identity' },
      { id: 'doc-3', name: 'Iqama Copy', description: 'Valid residency permit.', type: 'Identity' }
    ],
    dependencies: [
      { missionId: 'renew-iqama', name: 'Valid Iqama', status: 'Required' }
    ],
    checklist: [
      { id: 'chk-1', title: 'Sign Offer Letter', description: 'Review and sign the initial offer letter provided by the employer.', estimatedTimeMinutes: 30 },
      { id: 'chk-2', title: 'Accept Contract on Qiwa', description: 'Log in to Qiwa platform and accept the formal digital contract.', estimatedTimeMinutes: 15 },
      { id: 'chk-3', title: 'Medical Examination', description: 'Complete the required medical check-up at an approved center.', estimatedTimeMinutes: 120 },
      { id: 'chk-4', title: 'Wait for Sponsorship Transfer', description: 'Employer will process the sponsorship transfer via Ministry of Human Resources.', estimatedTimeMinutes: 0 }
    ]
  },
  {
    id: 'renew-iqama',
    title: 'Renew Iqama',
    shortDescription: 'Step-by-step guide to renewing your residency permit.',
    detailedDescription: 'Ensure your legal residency status by following this guide to renew your Iqama (Residency ID) before it expires.',
    iconName: 'id-card',
    category: 'Residency',
    difficulty: 'Easy',
    estimatedDurationDays: 3,
    fees: [
      { name: 'Iqama Issuance Fee (Expat)', amount: 650, currency: 'SAR' },
      { name: 'Work Permit Fee', amount: 9600, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-4', name: 'Valid Passport', description: 'Passport must be valid for at least 6 months.', type: 'Identity' },
      { id: 'doc-5', name: 'Medical Insurance', description: 'Active medical insurance policy linked to the Council of Cooperative Health Insurance.', type: 'Financial' }
    ],
    dependencies: [],
    checklist: [
      { id: 'chk-5', title: 'Check Expiry Date', description: 'Verify your current Iqama expiry date on Absher.', estimatedTimeMinutes: 5 },
      { id: 'chk-6', title: 'Renew Medical Insurance', description: 'Ensure your employer has renewed your health insurance.', estimatedTimeMinutes: 60 },
      { id: 'chk-7', title: 'Pay Required Fees', description: 'Pay the Iqama renewal fee and work permit fee via SADAD.', estimatedTimeMinutes: 15 },
      { id: 'chk-8', title: 'Employer Renews via Muqeem', description: 'Wait for your employer to process the renewal through the Muqeem platform.', estimatedTimeMinutes: 0 }
    ]
  },
  {
    id: 'bring-family',
    title: 'Bring Family',
    shortDescription: 'Apply for permanent family visas for your spouse and children.',
    detailedDescription: 'Guide to applying for and securing family residency visas so your dependents can live with you in Saudi Arabia.',
    iconName: 'users',
    category: 'Family',
    difficulty: 'Hard',
    estimatedDurationDays: 30,
    fees: [
      { name: 'Visa Fee per dependent', amount: 2000, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-6', name: 'Attested Marriage Certificate', description: 'Must be attested by the Saudi Embassy in your home country.', type: 'Legal' },
      { id: 'doc-7', name: 'Attested Degree', description: 'Your educational degree attested by the Saudi Cultural Attaché.', type: 'Legal' },
      { id: 'doc-8', name: 'Dependents Passports', description: 'Clear copies of passports for all dependents.', type: 'Identity' }
    ],
    dependencies: [
      { missionId: 'renew-iqama', name: 'Valid Iqama', status: 'Required' }
    ],
    checklist: [
      { id: 'chk-9', title: 'Attest Documents', description: 'Attest marriage and degree certificates in home country.', estimatedTimeMinutes: 1440 },
      { id: 'chk-10', title: 'Submit Application on Absher', description: 'Apply for family visa through the Absher portal.', estimatedTimeMinutes: 30 },
      { id: 'chk-11', title: 'Pay Visa Fees', description: 'Pay the 2000 SAR fee per dependent after approval.', estimatedTimeMinutes: 10 },
      { id: 'chk-12', title: 'Dependents Medical Test', description: 'Dependents must complete medical tests in their home country.', estimatedTimeMinutes: 240 },
      { id: 'chk-13', title: 'Stamping Visa', description: 'Submit passports to local Saudi Embassy or VFS for stamping.', estimatedTimeMinutes: 60 }
    ]
  },
  {
    id: 'buy-vehicle',
    title: 'Buy Vehicle',
    shortDescription: 'Process of purchasing and registering a new or used car.',
    detailedDescription: 'Everything from finding a car to completing the transfer of ownership through Absher and securing insurance.',
    iconName: 'car',
    category: 'Transportation',
    difficulty: 'Medium',
    estimatedDurationDays: 5,
    fees: [
      { name: 'Transfer of Ownership Fee', amount: 400, currency: 'SAR' },
      { name: 'Vehicle Inspection (Fahas)', amount: 115, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-9', name: 'Valid Iqama', description: 'Required for vehicle registration.', type: 'Identity' },
      { id: 'doc-10', name: 'Valid Driving License', description: 'Saudi driving license is mandatory.', type: 'Legal' },
      { id: 'doc-11', name: 'Vehicle Insurance', description: 'Must purchase insurance before transfer.', type: 'Financial' }
    ],
    dependencies: [
      { missionId: 'renew-driving-license', name: 'Valid Driving License', status: 'Required' }
    ],
    checklist: [
      { id: 'chk-14', title: 'Agree on Price', description: 'Finalize the vehicle price with the seller.', estimatedTimeMinutes: 60 },
      { id: 'chk-15', title: 'Vehicle Inspection (Fahas)', description: 'Ensure the vehicle has a valid periodic inspection certificate.', estimatedTimeMinutes: 120 },
      { id: 'chk-16', title: 'Purchase Insurance', description: 'Buy vehicle insurance under your Iqama number.', estimatedTimeMinutes: 30 },
      { id: 'chk-17', title: 'Transfer Ownership via Absher', description: 'Use Absher or a specialized showroom to transfer ownership.', estimatedTimeMinutes: 20 }
    ]
  },
  {
    id: 'buy-investment-property',
    title: 'Purchase Investment Property',
    shortDescription: 'Complete guide to buying residential or commercial real estate for citizens and expats.',
    detailedDescription: 'Navigate the property purchasing process in Saudi Arabia, including checking permitted geographical zones for foreign ownership, transferring the title deed, and settling the Real Estate Transaction Tax (RETT) and REGA fees.',
    iconName: 'building',
    category: 'Real Estate',
    difficulty: 'Hard',
    estimatedDurationDays: 25,
    fees: [
      { name: 'Real Estate Transaction Tax (RETT)', amount: 5, currency: 'Percentage' },
      { name: 'REGA Foreign Ownership Fee (Expats in designated zones)', amount: 2, currency: 'Percentage' },
      { name: 'Real Estate Office Commission', amount: 2.5, currency: 'Percentage' }
    ],
    documents: [
      { id: 'doc-27', name: 'National ID / Valid Iqama', description: 'Active identification linked to your Absher account.', type: 'Identity' },
      { id: 'doc-28', name: 'Saudi Bank Account', description: 'A domestic bank account in the buyer\'s name (mandatory under new foreign ownership rules).', type: 'Financial' },
      { id: 'doc-29', name: 'Saudi Properties Approval', description: 'Official approval for expats confirming the property is in a permitted geographical zone.', type: 'Legal' },
      { id: 'doc-30', name: 'Electronic Title Deed', description: 'The digital title deed of the target property for verification.', type: 'Legal' }
    ],
    dependencies: [],
    checklist: [
      { id: 'chk-43', title: 'Verify Zone Eligibility', description: 'Expats must use the Saudi Properties portal to ensure the chosen property falls within an approved geographical zone.', estimatedTimeMinutes: 60 },
      { id: 'chk-44', title: 'Set Up Local Bank Account', description: 'Ensure you have an active Saudi bank account registered in your name to process the financial transfer.', estimatedTimeMinutes: 120 },
      { id: 'chk-45', title: 'Finalize Price and Agreement', description: 'Negotiate the purchase price and sign the preliminary sales agreement with the seller or broker.', estimatedTimeMinutes: 240 },
      { id: 'chk-46', title: 'Pay RETT & REGA Fees', description: 'Pay the mandatory 5% Real Estate Transaction Tax via ZATCA, plus the 2% REGA fee if you are an expat buying in restricted cities.', estimatedTimeMinutes: 45 },
      { id: 'chk-47', title: 'Transfer Title Deed', description: 'Complete the official ownership transfer through the Real Estate Registry or Ministry of Justice (Najiz) portal.', estimatedTimeMinutes: 60 }
    ]
  },
  {
    id: 'start-business',
    title: 'Start a Business',
    shortDescription: 'Register your company and obtain all required commercial licenses.',
    detailedDescription: 'Complete guide to establishing a business entity in Saudi Arabia — from choosing a legal structure to obtaining your commercial registration (CR) and municipal license.',
    iconName: 'building-2',
    category: 'Business',
    difficulty: 'Hard',
    estimatedDurationDays: 21,
    fees: [
      { name: 'Commercial Registration (CR)', amount: 1200, currency: 'SAR' },
      { name: 'Chamber of Commerce Subscription', amount: 1500, currency: 'SAR' },
      { name: 'Municipal License', amount: 500, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-13', name: 'National ID / Iqama', description: 'Valid identification document for the business owner.', type: 'Identity' },
      { id: 'doc-14', name: 'Lease Agreement (Ejar)', description: 'Registered office lease contract via the Ejar platform.', type: 'Legal' },
      { id: 'doc-15', name: 'Articles of Association', description: 'Required for partnerships and LLC structures.', type: 'Legal' },
      { id: 'doc-16', name: 'Investment License (MISA)', description: 'Required for foreign investors via the Ministry of Investment.', type: 'Legal' }
    ],
    dependencies: [
      { missionId: 'rent-apartment', name: 'Registered Office Space', status: 'Required' }
    ],
    checklist: [
      { id: 'chk-23', title: 'Choose Business Structure', description: 'Decide between sole proprietorship, LLC, or branch office.', estimatedTimeMinutes: 120 },
      { id: 'chk-24', title: 'Reserve Trade Name', description: 'Reserve your company name via the Ministry of Commerce portal.', estimatedTimeMinutes: 15 },
      { id: 'chk-25', title: 'Draft Articles of Association', description: 'Prepare legal founding documents with a licensed attorney.', estimatedTimeMinutes: 240 },
      { id: 'chk-26', title: 'Obtain Commercial Registration', description: 'Register online through the MC portal and pay the CR fee.', estimatedTimeMinutes: 30 },
      { id: 'chk-27', title: 'Subscribe to Chamber of Commerce', description: 'Register with your local Chamber and pay annual subscription.', estimatedTimeMinutes: 20 },
      { id: 'chk-28', title: 'Obtain Municipal License', description: 'Apply through the Balady platform for your business activity license.', estimatedTimeMinutes: 60 }
    ]
  },
  {
    id: 'enroll-school',
    title: 'Enroll Child in School',
    shortDescription: 'Register your children in public or private schools in Saudi Arabia.',
    detailedDescription: 'Navigate the Noor system for public schools or direct enrollment for private/international schools. Covers age requirements, document attestation, and registration deadlines.',
    iconName: 'graduation-cap',
    category: 'Education',
    difficulty: 'Medium',
    estimatedDurationDays: 14,
    fees: [
      { name: 'Private School Tuition Deposit', amount: 5000, currency: 'SAR' },
      { name: 'Uniform & Materials', amount: 800, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-17', name: 'Birth Certificate (Attested)', description: 'Attested and translated birth certificate for each child.', type: 'Legal' },
      { id: 'doc-18', name: 'Previous School Records', description: 'Transcripts or report cards from the last school attended.', type: 'Other' },
      { id: 'doc-19', name: 'Vaccination Records', description: 'Up-to-date immunization records as per MOH requirements.', type: 'Other' },
      { id: 'doc-20', name: 'Child Iqama', description: 'Valid residency permit for the child.', type: 'Identity' }
    ],
    dependencies: [
      { missionId: 'bring-family', name: 'Family Visa Completed', status: 'Required' }
    ],
    checklist: [
      { id: 'chk-29', title: 'Research Schools', description: 'Compare public, private, and international schools in your area.', estimatedTimeMinutes: 180 },
      { id: 'chk-30', title: 'Visit Shortlisted Schools', description: 'Schedule visits and interview with admissions offices.', estimatedTimeMinutes: 240 },
      { id: 'chk-31', title: 'Register on Noor (Public)', description: 'Create an account on the Noor system for public school enrollment.', estimatedTimeMinutes: 30 },
      { id: 'chk-32', title: 'Submit Application', description: 'Submit the complete application with all required documents.', estimatedTimeMinutes: 45 },
      { id: 'chk-33', title: 'Pay Tuition Deposit', description: 'Pay the required deposit to secure the enrollment spot.', estimatedTimeMinutes: 15 }
    ]
  },
  {
    id: 'exit-reentry-visa',
    title: 'Exit & Re-entry Visa',
    shortDescription: 'Apply for a visa to travel outside Saudi Arabia and return.',
    detailedDescription: 'Process for obtaining a single or multiple exit/re-entry visa through Absher, including employer approval requirements and travel insurance.',
    iconName: 'plane',
    category: 'Travel',
    difficulty: 'Easy',
    estimatedDurationDays: 2,
    fees: [
      { name: 'Single Exit/Re-entry (2 months)', amount: 200, currency: 'SAR' },
      { name: 'Multiple Exit/Re-entry (6 months)', amount: 500, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-21', name: 'Valid Iqama', description: 'Must have at least 60 days validity remaining.', type: 'Identity' },
      { id: 'doc-22', name: 'Travel Insurance', description: 'Required travel medical insurance for the trip duration.', type: 'Financial' }
    ],
    dependencies: [
      { missionId: 'renew-iqama', name: 'Valid Iqama', status: 'Required' }
    ],
    checklist: [
      { id: 'chk-34', title: 'Check Iqama Validity', description: 'Ensure your Iqama will be valid during your planned travel and return dates.', estimatedTimeMinutes: 5 },
      { id: 'chk-35', title: 'Request via Absher', description: 'Apply for the exit/re-entry visa through your Absher account.', estimatedTimeMinutes: 15 },
      { id: 'chk-36', title: 'Employer Approval', description: 'Wait for your employer to approve the visa request on Muqeem.', estimatedTimeMinutes: 0 },
      { id: 'chk-37', title: 'Purchase Travel Insurance', description: 'Buy travel insurance covering your destination and trip duration.', estimatedTimeMinutes: 20 }
    ]
  },
  {
    id: 'report-lost-passport',
    title: 'Report Lost Passport',
    shortDescription: 'Emergency steps to report and replace a lost or stolen passport.',
    detailedDescription: 'Immediate action guide for reporting a lost passport to Saudi police, notifying your embassy, and obtaining an emergency travel document or replacement passport.',
    iconName: 'shield-alert',
    category: 'Emergency',
    difficulty: 'Hard',
    estimatedDurationDays: 15,
    fees: [
      { name: 'Police Report Fee', amount: 0, currency: 'SAR' },
      { name: 'Emergency Passport (varies by country)', amount: 500, currency: 'SAR' },
      { name: 'Iqama Re-issue Fee', amount: 1000, currency: 'SAR' }
    ],
    documents: [
      { id: 'doc-23', name: 'Police Report', description: 'File a report at the nearest police station immediately.', type: 'Legal' },
      { id: 'doc-24', name: 'Passport Photos', description: 'Recent passport-size photographs (white background).', type: 'Other' },
      { id: 'doc-25', name: 'Iqama Copy', description: 'Copy of your Iqama or Iqama number for identity verification.', type: 'Identity' },
      { id: 'doc-26', name: 'Embassy Application Form', description: 'Complete the emergency passport application form from your embassy.', type: 'Other' }
    ],
    dependencies: [],
    checklist: [
      { id: 'chk-38', title: 'File Police Report', description: 'Go to the nearest police station and file a lost document report immediately.', estimatedTimeMinutes: 120 },
      { id: 'chk-39', title: 'Notify Your Embassy', description: 'Contact your embassy or consulate to report the loss and begin replacement process.', estimatedTimeMinutes: 60 },
      { id: 'chk-40', title: 'Apply for Emergency Passport', description: 'Submit the emergency passport application with required photos and police report.', estimatedTimeMinutes: 90 },
      { id: 'chk-41', title: 'Update Iqama Records', description: 'Employer must update your passport details on Muqeem once you receive the new passport.', estimatedTimeMinutes: 30 },
      { id: 'chk-42', title: 'Update Absher Profile', description: 'Ensure all government portals reflect your new passport number.', estimatedTimeMinutes: 20 }
    ]
  }
];

export const missionCategories = [
  'Employment',
  'Residency',
  'Family',
  'Transportation',
  'Real Estate',
  'Business',
  'Education',
  'Travel',
  'Emergency'
] as const;

export type MissionCategory = typeof missionCategories[number];
