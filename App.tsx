
import React, { useState, useEffect, useMemo } from 'react';
import { Plus, LayoutDashboard, Briefcase, Info, Moon, Sun, Trash2, Edit2, Sparkles } from 'lucide-react';
import { PortfolioItem, PortfolioStats, StockHolding, AgukaFund } from './types';
import { formatCurrency, calculateProfit } from './utils';
import Dashboard from './components/Dashboard';
import StockList from './components/StockList';
import AgukaList from './components/AgukaList';
import AddEditModal from './components/AddEditModal';
import AiInsights from './components/AiInsights';

const App: React.FC = () => {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    const saved = localStorage.getItem('bk_portfolio_v2');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('bk_portfolio_v2', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const stats = useMemo(() => {
    return items.reduce((acc, item) => {
      if (item.type === 'stock') {
        const { investment, value, profit } = calculateProfit(item.purchasePrice, item.currentPrice, item.quantity);
        acc.totalInvestment += investment;
        acc.currentValue += value;
        acc.totalProfit += profit;
        acc.stockValue += value;
      } else {
        const profit = item.currentBalance - item.initialInvestment;
        acc.totalInvestment += item.initialInvestment;
        acc.currentValue += item.currentBalance;
        acc.totalProfit += profit;
        acc.agukaValue += item.currentBalance;
      }
      return acc;
    }, { totalInvestment: 0, currentValue: 0, totalProfit: 0, profitPercentage: 0, stockValue: 0, agukaValue: 0 } as PortfolioStats);
  }, [items]);

  if (stats.totalInvestment > 0) {
    stats.profitPercentage = (stats.totalProfit / stats.totalInvestment) * 100;
  }

  const handleSave = (itemData: Omit<PortfolioItem, 'id' | 'lastUpdated'>) => {
    if (editingItem) {
      setItems(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...itemData, lastUpdated: new Date().toISOString() } as PortfolioItem : i));
    } else {
      const newItem: PortfolioItem = {
        ...itemData,
        id: Math.random().toString(36).substr(2, 9),
        lastUpdated: new Date().toISOString()
      } as PortfolioItem;
      setItems(prev => [...prev, newItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this investment from your tracker?')) {
      setItems(prev => prev.filter(i => i.id !== id));
    }
  };

  const stocks = items.filter(i => i.type === 'stock') as StockHolding[];
  const agukas = items.filter(i => i.type === 'aguka') as AgukaFund[];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <nav className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-blue-700 p-2 rounded-lg">
                <Briefcase className="text-white w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">BK Capital <span className="text-blue-700">Tracker</span></h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button 
                onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
                className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg font-bold transition-all shadow-lg shadow-blue-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Add Investment</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold">Net Worth</h2>
            <p className="text-slate-500 dark:text-slate-400">Your total BK Capital wealth overview.</p>
          </div>
        </div>

        <Dashboard stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-800 dark:text-blue-400">
                <LayoutDashboard className="w-5 h-5" />
                Equity Stocks
              </h3>
              <StockList holdings={stocks} onEdit={(s) => { setEditingItem(s); setIsModalOpen(true); }} onDelete={handleDelete} />
            </section>

            <section>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-800 dark:text-blue-400">
                <Briefcase className="w-5 h-5" />
                Aguka Unit Trusts
              </h3>
              <AgukaList funds={agukas} onEdit={(f) => { setEditingItem(f); setIsModalOpen(true); }} onDelete={handleDelete} />
            </section>
          </div>

          <div className="space-y-8">
            <AiInsights holdings={items} stats={stats} />
            
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl p-6 shadow-xl text-white">
              <div className="flex items-center gap-2 mb-4 text-blue-200">
                <Info className="w-5 h-5" />
                <h4 className="font-bold">Investor Tip</h4>
              </div>
              <p className="text-sm text-blue-100/90 leading-relaxed font-medium">
                Aguka Funds generate daily interest. For 100% accuracy, update your "Current Balance" once a month after receiving your BK Capital statement.
              </p>
            </div>
          </div>
        </div>
      </main>

      <AddEditModal 
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingItem(null); }}
        onSave={handleSave}
        initialData={editingItem}
      />

      <footer className="mt-12 py-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 dark:text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} BK Capital Portfolio Tracker.</p>
      </footer>
    </div>
  );
};

export default App;
