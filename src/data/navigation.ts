export type NavGroup = { title: string; items: string[] }
export type NavItem = { label: string; groups: NavGroup[] }

export const navigation: NavItem[] = [
  { label: 'Loans', groups: [{ title: 'Personal loans', items: ['Home loans', 'Personal loans', 'Green loans', 'Car finance'] }, { title: 'Useful tools', items: ['Loan calculator', 'Manage your loan'] }] },
  { label: 'Deposits', groups: [{ title: 'Save your way', items: ['Savings accounts', 'Fixed deposits', 'Children’s savings'] }, { title: 'Explore', items: ['Interest rates', 'Open an account'] }] },
  { label: 'Cards', groups: [{ title: 'Personal', items: ['Debit', 'Credit', 'Prepaid', 'Virtual Card', 'Youth Culture Card', 'Special', 'QuickCards', 'Visa+', 'Settings & Daily Limits', 'Click to Pay'] }, { title: 'Business', items: ['Debit', 'Credit', 'Special Cards'] }, { title: 'Reward Program', items: ['Card Reward antamivi Scheme'] }, { title: 'Digital Wallets', items: ['Apple Pay', 'Google Pay', 'Garmin Pay'] }] },
  { label: 'Digital Channels', groups: [{ title: 'Bank wherever you are', items: ['BoC Mobile App', 'Online Banking', 'Digital onboarding'] }, { title: 'Help & security', items: ['Digital safety', 'Useful guides'] }] },
  { label: 'Investments', groups: [{ title: 'Grow your future', items: ['Investments', 'Wealth management', 'Funds'] }, { title: 'Insights', items: ['Market news', 'Speak to an adviser'] }] },
  { label: 'Insurance', groups: [{ title: 'Protect what matters', items: ['Home insurance', 'Car insurance', 'Life insurance'] }, { title: 'Support', items: ['Make a claim', 'Find cover'] }] },
  { label: 'pronomia', groups: [{ title: 'pronomia benefits', items: ['About pronomia', 'Offers & rewards', 'Your benefits'] }, { title: 'Discover', items: ['Become a member', 'Partner offers'] }] }
]
