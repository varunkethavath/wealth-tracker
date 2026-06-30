export function formatCurrency(amount, currency = '₹') {
  return `${currency}${Math.abs(amount).toLocaleString('en-IN')}`;
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateShort(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export function getMonthLabel(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    month: 'short',
    year: '2-digit',
  });
}

export function getRelativeTime(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}

export function computeStats(transactions) {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((netBalance / totalIncome) * 100).toFixed(1) : 0;

  return { totalIncome, totalExpense, netBalance, savingsRate };
}

export function groupByCategory(transactions, type) {
  const groups = {};
  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      groups[t.category] = (groups[t.category] || 0) + t.amount;
    });
  return Object.entries(groups)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function groupByMonth(transactions) {
  const months = {};
  transactions.forEach((t) => {
    const key = t.date.substring(0, 7); // YYYY-MM
    if (!months[key]) months[key] = { income: 0, expense: 0 };
    if (t.type === 'income') months[key].income += t.amount;
    else months[key].expense += t.amount;
  });

  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month,
      label: getMonthLabel(month + '-01'),
      ...data,
      net: data.income - data.expense,
    }));
}

export function getFilteredTransactions(transactions, filter) {
  let filtered = [...transactions];

  if (filter.type && filter.type !== 'all') {
    filtered = filtered.filter((t) => t.type === filter.type);
  }

  if (filter.category) {
    filtered = filtered.filter((t) => t.category === filter.category);
  }

  if (filter.search) {
    const q = filter.search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  if (filter.dateRange) {
    const now = new Date();
    let startDate;

    switch (filter.dateRange) {
      case '7d':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case '30d':
        startDate = new Date(now.setDate(now.getDate() - 30));
        break;
      case '90d':
        startDate = new Date(now.setDate(now.getDate() - 90));
        break;
      case '1y':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      default:
        startDate = null;
    }

    if (startDate) {
      filtered = filtered.filter((t) => new Date(t.date) >= startDate);
    }
  }

  return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
}
