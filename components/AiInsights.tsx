
import React, { useState, useCallback } from 'react';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { PortfolioItem, PortfolioStats } from '../types';

interface AiInsightsProps {
  holdings: PortfolioItem[];
  stats: PortfolioStats;
}

const AiInsights: React.FC<AiInsightsProps> = ({ holdings, stats }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateInsight = useCallback(async () => {
    if (holdings.length === 0) return;
    
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const model = 'gemini-3-flash-preview';
      
      const summary = holdings.map(h => {
        if (h.type === 'stock') {
          return `Stock: ${h.name} (${h.symbol}), qty ${h.quantity}, price ${h.currentPrice}`;
        }
        return `Fund: ${h.name}, balance ${h.currentBalance}, yield ${h.annualYield}%`;
      }).join('\n');

      const prompt = `
        You are a financial advisor for the Rwandan market. Portfolio context:
        Net Worth: ${stats.currentValue} RWF
        Returns: ${stats.totalProfit} RWF (${stats.profitPercentage.toFixed(2)}%)
        Asset Mix: ${stats.stockValue} RWF in Stocks, ${stats.agukaValue} RWF in Aguka Unit Trusts.
        
        Detailed Assets:
        ${summary}
        
        Give a 2-sentence analysis. Focus on the balance between Aguka (stability/yield) and RSE Stocks (growth/equity). Mention one local insight about the Rwandan economy or BK Capital funds.
      `;

      const response = await ai.models.generateContent({ model, contents: prompt });
      setInsight(response.text || "Insight unavailable.");
    } catch (error) {
      setInsight("Check connection for AI insights.");
    } finally {
      setIsLoading(false);
    }
  }, [holdings, stats]);

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-200" />
          <h4 className="font-bold">AI Portfolio Insight</h4>
        </div>
        {holdings.length > 0 && !isLoading && (
          <button onClick={generateInsight} className="p-1.5 rounded-full hover:bg-white/20 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-4 space-y-2">
          <Loader2 className="w-8 h-8 animate-spin text-blue-200" />
          <p className="text-xs font-medium text-blue-100">Analyzing BK Capital portfolio...</p>
        </div>
      ) : insight ? (
        <p className="text-sm leading-relaxed text-blue-50 animate-in fade-in slide-in-from-bottom-2">{insight}</p>
      ) : (
        <div className="text-center py-4">
          <p className="text-sm text-blue-50/80 mb-4">{holdings.length === 0 ? "Add assets to get started." : "Analyze your RSE and Aguka mix."}</p>
          {holdings.length > 0 && (
            <button onClick={generateInsight} className="w-full bg-white text-blue-700 font-bold py-2 rounded-xl text-sm hover:bg-blue-50 transition-colors">
              Get Analysis
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default AiInsights;
