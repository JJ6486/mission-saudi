import type { Mission } from '../types';

export const mockMissions: Mission[] = [
  {
    id: 'start-new-job',
    title: 'Start New Job',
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
    id: 'rent-apartment',
    title: 'Rent Apartment',
    shortDescription: 'Navigate the Ejar platform and secure your new home.',
    detailedDescription: 'Learn how to find an apartment and legally bind your rental contract through the official Ejar network.',
    iconName: 'home',
    category: 'Housing',
    difficulty: 'Easy',
    estimatedDurationDays: 7,
    fees: [
      { name: 'Ejar Contract Fee', amount: 250, currency: 'SAR' },
      { name: 'Real Estate Office Commission', amount: 2.5, currency: 'Percentage' }
    ],
    documents: [
      { id: 'doc-12', name: 'Valid Iqama', description: 'Required to register on Ejar.', type: 'Identity' }
    ],
    dependencies: [],
    checklist: [
      { id: 'chk-18', title: 'Find an Apartment', description: 'Use apps like Aqar or visit local real estate offices.', estimatedTimeMinutes: 300 },
      { id: 'chk-19', title: 'Agree on Terms', description: 'Agree on rent, payment frequency (e.g., bi-annual), and start date.', estimatedTimeMinutes: 30 },
      { id: 'chk-20', title: 'Register on Ejar', description: 'Ensure you have an active Absher account to accept the Ejar contract.', estimatedTimeMinutes: 10 },
      { id: 'chk-21', title: 'Accept Contract', description: 'Review and accept the digital contract sent to you via SMS/Ejar.', estimatedTimeMinutes: 15 },
      { id: 'chk-22', title: 'Pay Rent & Commission', description: 'Transfer the first payment and office commission.', estimatedTimeMinutes: 10 }
    ]
  }
];
