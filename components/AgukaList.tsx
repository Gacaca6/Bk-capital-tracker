
import React from 'react';
import { AgukaFund } from '../types';
import { formatCurrency } from '../utils';
import { Edit2, Trash2, ArrowUpRight, Landmark } from 'lucide-react';

interface AgukaListProps {
  funds: AgukaFund[];
  onEdit: (fund: AgukaFund) => void;
  onDelete: (id: string) => void;
}

const AgukaList: React.FC<AgukaListProps> = ({ funds, onEdit, onDelete }) => {
  if (funds.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 text-sm">No Aguka Trust Funds tracked yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {funds.map((fund) => {
        const interest = fund.currentBalance - fund.initialInvestment;
        const isProfit = interest >= 0;

        return (
          <div key={fund.id} className="group bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl shadow-md text-white overflow-hidden transition-all hover:shadow-xl">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/20 flex items-center justify-center font-bold text-lg text-amber-400">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg leading-tight text-white">{fund.name}</h4>
                    <p className="text-sm text-blue-200 font-medium">Unit Trust • {fund.annualYield}% Est. Yield</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <div className="text-xl font-bold">{formatCurrency(fund.currentBalance)}</div>
                  <div className="flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-emerald-300">
                    <ArrowUpRight className="w-3 h-3" />
                    Interest Earned
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
                <div>
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold mb-1 text-xs">Initial Capital</div>
                  <div className="text-sm font-semibold">{formatCurrency(fund.initialInvestment)}</div>
                </div>
                <div>
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold mb-1 text-xs">Interest Earned</div>
                  <div className={`text-sm font-bold text-emerald-300`}>
                    +{formatCurrency(interest)}
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold mb-1 text-xs">Last Updated</div>
                  <div className="text-sm font-semibold text-blue-200">{new Date(fund.lastUpdated).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="flex items-center justify-end mt-4 gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onEdit(fund)} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => onDelete(fund.id)} className="p-2 rounded-lg bg-white/10 hover:bg-rose-500/30 text-white transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AgukaList;
