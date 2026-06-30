const STORAGE_KEY = 'wealthpulse_data';

const DEFAULT_DATA = {
  transactions: [],
  categories: {
    income: ['Salary', 'Freelance', 'Investments', 'Rental Income', 'Side Hustle', 'Gifts', 'Other Income'],
    expense: ['Food & Dining', 'Transportation', 'Housing', 'Utilities', 'Entertainment', 'Shopping', 'Healthcare', 'Education', 'Subscriptions', 'Travel', 'Other'],
  },
  settings: {
    currency: '₹',
    theme: 'dark',
  },
};

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return generateSampleData();
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_DATA, ...parsed };
  } catch {
    return generateSampleData();
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save data to localStorage:', e);
  }
}

export function clearData() {
  localStorage.removeItem(STORAGE_KEY);
}

function generateSampleData() {
  const now = new Date();
  const transactions = [];

  const incomeItems = [
    { description: 'Monthly Salary', category: 'Salary', amount: 85000 },
    { description: 'Freelance Project', category: 'Freelance', amount: 15000 },
    { description: 'Stock Dividends', category: 'Investments', amount: 3200 },
    { description: 'Apartment Rent', category: 'Rental Income', amount: 12000 },
  ];

  const expenseItems = [
    { description: 'Grocery Shopping', category: 'Food & Dining', amount: 4500 },
    { description: 'Restaurant Dinner', category: 'Food & Dining', amount: 2200 },
    { description: 'Uber Rides', category: 'Transportation', amount: 1800 },
    { description: 'Rent Payment', category: 'Housing', amount: 22000 },
    { description: 'Electricity Bill', category: 'Utilities', amount: 2800 },
    { description: 'Netflix + Spotify', category: 'Subscriptions', amount: 799 },
    { description: 'New Shoes', category: 'Shopping', amount: 3500 },
    { description: 'Movie Night', category: 'Entertainment', amount: 1200 },
    { description: 'Gym Membership', category: 'Healthcare', amount: 1500 },
    { description: 'Online Course', category: 'Education', amount: 4999 },
    { description: 'Coffee & Snacks', category: 'Food & Dining', amount: 1100 },
    { description: 'Phone Recharge', category: 'Utilities', amount: 599 },
    { description: 'Weekend Trip', category: 'Travel', amount: 8500 },
    { description: 'Clothing', category: 'Shopping', amount: 2700 },
    { description: 'Metro Card', category: 'Transportation', amount: 500 },
  ];

  // Generate 3 months of data
  for (let monthOffset = 2; monthOffset >= 0; monthOffset--) {
    const month = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1);

    // Add income transactions
    incomeItems.forEach((item, idx) => {
      const day = Math.min(idx * 5 + 1, 28);
      const variance = 1.0;
      transactions.push({
        id: crypto.randomUUID(),
        type: 'income',
        description: item.description,
        category: item.category,
        amount: Math.round(item.amount * variance),
        date: new Date(month.getFullYear(), month.getMonth(), day).toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
      });
    });

    // Add expense transactions
    expenseItems.forEach((item, idx) => {
      const day = Math.min(idx * 2 + 1, 28);
      const variance = 1.0;
      transactions.push({
        id: crypto.randomUUID(),
        type: 'expense',
        description: item.description,
        category: item.category,
        amount: Math.round(item.amount * variance),
        date: new Date(month.getFullYear(), month.getMonth(), day).toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
      });
    });
  }

  const data = {
    ...DEFAULT_DATA,
    transactions: transactions.sort((a, b) => new Date(b.date) - new Date(a.date)),
  };

  saveData(data);
  return data;
}
