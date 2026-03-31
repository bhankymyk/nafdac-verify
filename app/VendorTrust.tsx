import React, { useState } from 'react';
import { Search, CheckCircle, AlertTriangle, FileText, Loader2 } from 'lucide-react';
import { NafdacProduct } from './types';
import { verifyBulkProducts } from './verifytrust';

const VendorTrust = () => {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<NafdacProduct[]>([]);
  const [loading, setLoading] = useState(false);

  const verifyBulk = async () => {
    // Split input by commas or new lines and trim whitespace
    const numbers = input.split(/[\n,]+/).map(n => n.trim()).filter(n => n);
    if (numbers.length === 0) return;

    setLoading(true);
    
    try {
      const newResults = await verifyBulkProducts(numbers);
      setResults(prev => [...newResults, ...prev]);
      setInput('');
    } catch (error) {
      console.error("Verification failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900">VendorTrust</h1>
          <p className="text-slate-600">KYP: Know Your Product. Secure your pharmacy stock.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Bulk Verify (Paste NAFDAC Numbers)
            </label>
            <textarea 
              className="w-full h-40 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-black"
              placeholder="01-5713&#10;A4-1234&#10;B2-8890"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              onClick={verifyBulk}
              disabled={loading || !input}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 disabled:bg-slate-400"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Search size={18} />}
              Verify Batch
            </button>
          </div>

          {/* Results Section */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-100 text-slate-600 text-xs uppercase font-bold">
                  <tr>
                    <th className="px-4 py-3">Product Info</th>
                    <th className="px-4 py-3">NAFDAC No.</th>
                    <th className="px-4 py-3">Expiry</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-slate-400 italic">
                        No products verified yet. Paste numbers to start.
                      </td>
                    </tr>
                  ) : (
                    results.map((product, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/50 transition">
                        <td className="px-4 py-4">
                          <div className="font-bold text-slate-800">{product.productName}</div>
                          <div className="text-xs text-slate-500">{product.manufacturer}</div>
                        </td>
                        <td className="px-4 py-4 text-sm font-mono">{product.registrationNumber}</td>
                        <td className="px-4 py-4">
                           <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                             // Logic to highlight expiring soon
                             new Date(product.expiryDate) < new Date() ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                           }`}>
                             {product.expiryDate}
                           </span>
                        </td>
                        <td className="px-4 py-4">
                          {product.status === 'verified' ? (
                            <div className="inline-flex items-center gap-2 text-emerald-600 font-semibold">
                              <CheckCircle size={16} /> Verified
                            </div>
                          ) : (
                            <div>
                              <div className="inline-flex items-center gap-2 text-rose-600 font-semibold">
                                <AlertTriangle size={16} /> {product.status === 'failed' ? 'Not found / Failed' : 'Pending'}
                              </div>
                              {product.errorMessage && (
                                <div className="mt-1 text-xs text-rose-700">
                                  {product.errorCode ? `${product.errorCode}: ` : ''}
                                  {product.errorMessage}
                                </div>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {results.length > 0 && (
              <button className="mt-4 flex items-center gap-2 text-blue-600 font-semibold text-sm hover:underline">
                <FileText size={16} /> Export Verification Report (PDF)
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorTrust;
