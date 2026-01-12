
import React, { useState, useEffect } from 'react';
import { X, Briefcase, Landmark } from 'lucide-react';
import { PortfolioItem, RWANDA_STOCKS } from '../types';

interface AddEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Omit<PortfolioItem, 'id' | 'lastUpdated'>) => void;
  initialData: PortfolioItem | null;
}

const AddEditModal: React.FC<AddEditModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [activeTab, setActiveTab] = useState<'stock' | 'aguka'>(initialData?.type || 'stock');
  
  // Stock Form State
  const [stockForm, setStockForm] = useState({
    name: '',
    symbol: '',
    purchasePrice: '',
    quantity: '',
    currentPrice: ''
  });

  // Aguka Form State
  const [agukaForm, setAgukaForm] = useState({
    name: 'Aguka Unit Trust',
    initialInvestment: '',
    currentBalance: '',
    annualYield: '10.4'
  });

  useEffect(() => {
    if (initialData) {
      setActiveTab(initialData.type);
      if (initialData.type === 'stock') {
        setStockForm({
          name: initialData.name,
          symbol: initialData.symbol,
          purchasePrice: initialData.purchasePrice.toString(),
          quantity: initialData.quantity.toString(),
          currentPrice: initialData.currentPrice.toString()
        });
      } else {
        setAgukaForm({
          name: initialData.name,
          initialInvestment: initialData.initialInvestment.toString(),
          currentBalance: initialData.currentBalance.toString(),
          annualYield: initialData.annualYield.toString()
        });
      }
    } else {
      setStockForm({ name: '', symbol: '', purchasePrice: '', quantity: '', currentPrice: '' });
      setAgukaForm({ name: 'Aguka Unit Trust', initialInvestment: '', currentBalance: '', annualYield: '10.4' });
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'stock') {
      onSave({
        type: 'stock',
        name: stockForm.name,
        symbol: stockForm.symbol,
        purchasePrice: parseFloat(stockForm.purchasePrice),
        quantity: parseFloat(stockForm.quantity),
        currentPrice: parseFloat(stockForm.currentPrice)
      });
    } else {
      onSave({
        type: 'aguka',
        name: agukaForm.name,
        initialInvestment: parseFloat(agukaForm.initialInvestment),
        currentBalance: parseFloat(agukaForm.currentBalance),
        annualYield: parseFloat(agukaForm.annualYield)
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-xl font-bold">{initialData ? 'Edit Investment' : 'New Investment'}</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!initialData && (
          <div className="flex p-2 bg-slate-100 dark:bg-slate-800 m-6 rounded-xl">
            <button 
              onClick={() => setActiveTab('stock')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'stock' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-700' : 'text-slate-500'}`}
            >
              <Briefcase className="w-4 h-4" /> Stock
            </button>
            <button 
              onClick={() => setActiveTab('aguka')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'aguka' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-700' : 'text-slate-500'}`}
            >
              <Landmark className="w-4 h-4" /> Aguka Fund
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 pt-0 space-y-4">
          {activeTab === 'stock' ? (
            <>
              {!initialData && (
                <div className="flex flex-wrap gap-2">
                  {RWANDA_STOCKS.map(s => (
                    <button key={s.symbol} type="button" onClick={() => setStockForm({...stockForm, name: s.name, symbol: s.symbol})}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${stockForm.symbol === s.symbol ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 dark:bg-slate-800'}`}
                    >
                      {s.symbol}
                    </button>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Stock Name</label>
                  <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={stockForm.name} onChange={e => setStockForm({...stockForm, name: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Symbol</label>
                  <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={stockForm.symbol} onChange={e => setStockForm({...stockForm, symbol: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Quantity</label>
                  <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={stockForm.quantity} onChange={e => setStockForm({...stockForm, quantity: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Buy Price (RWF)</label>
                  <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={stockForm.purchasePrice} onChange={e => setStockForm({...stockForm, purchasePrice: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Current Price (RWF)</label>
                  <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={stockForm.currentPrice} onChange={e => setStockForm({...stockForm, currentPrice: e.target.value})} />
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-500">Fund Name</label>
                <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={agukaForm.name} onChange={e => setAgukaForm({...agukaForm, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Initial Invest (RWF)</label>
                  <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={agukaForm.initialInvestment} onChange={e => setAgukaForm({...agukaForm, initialInvestment: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500">Current Balance (RWF)</label>
                  <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={agukaForm.currentBalance} onChange={e => setAgukaForm({...agukaForm, currentBalance: e.target.value})} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-500">Annual Yield %</label>
                <input required type="number" step="0.1" className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl px-4 py-2.5" value={agukaForm.annualYield} onChange={e => setAgukaForm({...agukaForm, annualYield: e.target.value})} />
              </div>
            </div>
          )}

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border font-bold">Cancel</button>
            <button type="submit" className="flex-1 bg-blue-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20">Save Investment</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditModal;
