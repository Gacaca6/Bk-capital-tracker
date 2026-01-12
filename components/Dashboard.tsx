
import React from 'react';
import { TrendingUp, Wallet, ArrowUpRight, ArrowDownRight, PieChart, Landmark } from 'lucide-react';
import { PortfolioStats } from '../types';
import { formatCurrency } from '../utils';

interface DashboardProps {
  stats: PortfolioStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const isProfit = stats.totalProfit >= 0;
  const stockPerc = stats.currentValue > 0 ? (stats.stockValue / stats.currentValue) * 100 : 0;
  const agukaPerc = stats.currentValue > 0 ? (stats.agukaValue / stats.currentValue) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-2xl shadow-lg text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 p-2 rounded-lg">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold text-blue-100 uppercase tracking-wider">Total Net Worth</span>
        </div>
        <div className="text-2xl font-bold">{formatCurrency(stats.currentValue)}</div>
        <div className="mt-2 text-xs text-blue-200">Combined Assets</div>
      </div>

      <div className="bg-gradient-to-br from-blue-700 to-blue-800 p-6 rounded-2xl shadow-lg text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 p-2 rounded-lg">
            <Landmark className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold text-blue-100 uppercase tracking-wider">Portfolio Mix</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span>STOCKS: {stockPerc.toFixed(0)}%</span>
            <span>AGUKA: {agukaPerc.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden flex">
            <div style={{ width: `${stockPerc}%` }} className="bg-blue-400 h-full"></div>
            <div style={{ width: `${agukaPerc}%` }} className="bg-amber-400 h-full"></div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-800 to-slate-900 p-6 rounded-2xl shadow-lg text-white col-span-1 md:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-white/20`}>
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-blue-100 uppercase tracking-wider">Total Returns</span>
          </div>
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white`}>
            {isProfit ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(stats.profitPercentage).toFixed(2)}%
          </div>
        </div>
        <div className={`text-2xl font-bold ${isProfit ? 'text-emerald-300' : 'text-rose-300'}`}>
          {isProfit ? '+' : ''}{formatCurrency(stats.totalProfit)}
        </div>
        <div className="mt-1 text-xs text-blue-200">Lifetime earnings across all assets</div>
      </div>
    </div>
  );
};

export default Dashboard;
