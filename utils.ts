
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const calculateProfit = (purchasePrice: number, currentPrice: number, quantity: number) => {
  const investment = purchasePrice * quantity;
  const value = currentPrice * quantity;
  const profit = value - investment;
  const percentage = investment > 0 ? (profit / investment) * 100 : 0;
  return { investment, value, profit, percentage };
};
