
export interface StockHolding {
  id: string;
  type: 'stock';
  name: string;
  symbol: string;
  purchasePrice: number;
  quantity: number;
  currentPrice: number;
  lastUpdated: string;
}

export interface AgukaFund {
  id: string;
  type: 'aguka';
  name: string; // usually "Aguka Unit Trust"
  initialInvestment: number;
  currentBalance: number;
  annualYield: number; // e.g., 10.4
  lastUpdated: string;
}

export type PortfolioItem = StockHolding | AgukaFund;

export interface PortfolioStats {
  totalInvestment: number;
  currentValue: number;
  totalProfit: number;
  profitPercentage: number;
  stockValue: number;
  agukaValue: number;
}

export const RWANDA_STOCKS = [
  { name: 'Bank of Kigali Group PLC', symbol: 'BK' },
  { name: 'MTN Rwandacell PLC', symbol: 'MTN250' },
  { name: 'I&M Bank Rwanda PLC', symbol: 'IMR' },
  { name: 'Bralirwa PLC', symbol: 'BLW' },
  { name: 'Crystal Telecom PLC', symbol: 'CTL' },
  { name: 'Equity Group Holdings PLC', symbol: 'EQTY' },
  { name: 'Cimerwa PLC', symbol: 'CIMR' }
];
