
import React from 'react';
import { StockHolding } from '../types';
import { calculateProfit, formatCurrency } from '../utils';
import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';

interface StockListProps {
  holdings: StockHolding[];
  onEdit: (stock: StockHolding) => void;
  onDelete: (id: string) => void;
}

const StockList: React.FC<StockListProps> = ({ holdings, onEdit, onDelete }) => {
  if (holdings.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
        <div className="bg-slate-100 dark:bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Clock className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No Holdings Yet</h3>
        <p className="text-slate-500 max-w-xs mx-auto">Start building your portfolio by adding your first stock purchase from BK Capital.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {holdings.map((stock) => {
        const { investment, value, profit, percentage } = calculateProfit(stock.purchasePrice, stock.currentPrice, stock.quantity);
        const isProfit = profit >= 0;

        return (
          <div key={stock.id} className="group bg-gradient-to-r from-blue-700 to-blue-800 rounded-2xl shadow-md text-white overflow-hidden transition-all hover:shadow-xl hover:translate-y-[-2px]">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center font-bold text-lg text-white">
                    {stock.symbol.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg leading-tight text-white">{stock.name}</h4>
                    <p className="text-sm text-blue-200 font-medium">{stock.symbol} • {stock.quantity.toLocaleString()} Shares</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <div className="text-xl font-bold">{formatCurrency(value)}</div>
                  <div className={`flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-white/20 text-white`}>
                    {isProfit ? <ArrowUpRight className="w-3 h-3 text-emerald-300" /> : <ArrowDownRight className="w-3 h-3 text-rose-300" />}
                    {percentage.toFixed(2)}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10">
                <div>
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold mb-1">Buy Price</div>
                  <div className="text-sm font-semibold">{formatCurrency(stock.purchasePrice)}</div>
                </div>
                <div>
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold mb-1">Current Price</div>
                  <div className="text-sm font-semibold">{formatCurrency(stock.currentPrice)}</div>
                </div>
                <div>
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold mb-1">Total Cost</div>
                  <div className="text-sm font-semibold">{formatCurrency(investment)}</div>
                </div>
                <div>
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold mb-1">Profit/Loss</div>
                  <div className={`text-sm font-bold ${isProfit ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {isProfit ? '+' : ''}{formatCurrency(profit)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 opacity-80 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-blue-300 font-medium">Last updated: {new Date(stock.lastUpdated).toLocaleDateString()}</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onEdit(stock)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => onDelete(stock.id)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-rose-500/30 text-white transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StockList;
