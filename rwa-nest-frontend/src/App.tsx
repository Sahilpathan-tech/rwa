import React, { useState, useEffect } from 'react';
import { RefreshCw, Database } from 'lucide-react';
import AddAssetForm from './components/AddAssetForm';
import AssetsTable from './components/AssetsTable';

interface Asset {
  id: number;
  name: string;
  value: number;
  description: string;
}

function App() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAssets = async () => {
    try {
      setError('');
      const response = await fetch('http://localhost:3000/assets');
      
      if (!response.ok) {
        throw new Error('Failed to fetch assets');
      }
      
      const data = await response.json();
      const normalized = (Array.isArray(data) ? data : []).map((a: any) => ({
        id: Number(a.id),
        name: String(a.name ?? ''),
        value: Number(a.value ?? 0),
        description: String(a.description ?? ''),
      }));
      setAssets(normalized);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching assets');
      console.error('Error fetching assets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    fetchAssets();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Database className="mr-3 text-blue-600" size={40} />
            <h1 className="text-4xl font-bold text-gray-900">Asset Manager</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manage your assets with a clean, intuitive interface. Add new assets, edit existing ones, and keep track of your portfolio.
          </p>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="mt-4 inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`mr-2 ${loading ? 'animate-spin' : ''}`} size={16} />
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {/* Connection Error */}
        {error && (
          <div className="mb-8 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Connection Error</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                  <p className="mt-1">Make sure your NestJS backend is running on http://localhost:3000</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Asset Form */}
        <AddAssetForm onAssetAdded={fetchAssets} />

        {/* Assets Table */}
        {loading && assets.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-500">Loading assets...</p>
          </div>
        ) : (
          <AssetsTable 
            assets={assets} 
            onAssetUpdated={fetchAssets}
            onAssetDeleted={fetchAssets}
          />
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Asset Manager Frontend • Connected to NestJS Backend</p>
          <p className="mt-1">Total Assets: {assets.length} • Total Value: ${assets.reduce((sum, asset) => sum + asset.value, 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
      </div>
    </div>
  );
}

export default App;