import React, { useState } from 'react';
import { Edit3, Trash2, Check, X } from 'lucide-react';

interface Asset {
  id: number;
  name: string;
  value: number;
  description: string;
}

interface AssetsTableProps {
  assets: Asset[];
  onAssetUpdated: () => void;
  onAssetDeleted: () => void;
}

const AssetsTable: React.FC<AssetsTableProps> = ({ assets, onAssetUpdated, onAssetDeleted }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<Asset>>({});
  const [loading, setLoading] = useState<number | null>(null);

  const handleEdit = (asset: Asset) => {
    setEditingId(asset.id);
    setEditData({
      name: asset.name,
      value: asset.value,
      description: asset.description
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleSaveEdit = async (id: number) => {
    setLoading(id);
    try {
      const response = await fetch(`http://localhost:3000/assets/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editData),
      });

      if (!response.ok) {
        throw new Error('Failed to update asset');
      }

      setEditingId(null);
      setEditData({});
      onAssetUpdated();
    } catch (error) {
      console.error('Error updating asset:', error);
    } finally {
      setLoading(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this asset?')) {
      return;
    }

    setLoading(id);
    try {
      const response = await fetch(`http://localhost:3000/assets/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete asset');
      }

      onAssetDeleted();
    } catch (error) {
      console.error('Error deleting asset:', error);
    } finally {
      setLoading(null);
    }
  };

  const handleInputChange = (field: keyof Asset, value: string | number) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (assets.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500 text-lg">No assets found. Add your first asset above!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">Assets Overview</h2>
        <p className="text-gray-600 mt-1">Manage your assets with inline editing capabilities</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {assets.map((asset) => (
              <tr key={asset.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  #{asset.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingId === asset.id ? (
                    <input
                      type="text"
                      value={editData.name || ''}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingId === asset.id ? (
                    <input
                      type="number"
                      value={editData.value || 0}
                      onChange={(e) => handleInputChange('value', parseFloat(e.target.value) || 0)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      step="0.01"
                    />
                  ) : (
                    <div className="text-sm text-gray-900">
                      ${Number(asset.value ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === asset.id ? (
                    <textarea
                      value={editData.description || ''}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                      rows={2}
                    />
                  ) : (
                    <div className="text-sm text-gray-900 max-w-xs truncate">{asset.description}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {editingId === asset.id ? (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleSaveEdit(asset.id)}
                        disabled={loading === asset.id}
                        className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"
                        title="Save changes"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        disabled={loading === asset.id}
                        className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50 transition-colors"
                        title="Cancel editing"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(asset)}
                        disabled={loading === asset.id}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                        title="Edit asset"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(asset.id)}
                        disabled={loading === asset.id}
                        className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
                        title="Delete asset"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetsTable;