import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    const { data, error } = await supabase.from('companies').select('*').order('name');
    if (error) {
      console.error('Error fetching companies:', error);
    } else {
      setCompanies(data || []);
    }
  };

  const fetchVehicles = async () => {
    setLoading(true);
    let query = supabase.from('vehicles').select('*');
    if (selectedCompanyId) {
      query = query.eq('company_id', selectedCompanyId);
    }
    const { data, error } = await query.order('registration_no', { ascending: true });
    if (error) {
      console.error('Error fetching vehicles:', error);
    } else {
      setVehicles(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchVehicles();
  }, [selectedCompanyId]);

  const handleCompanySelect = (id: string) => {
    setSelectedCompanyId(id);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Transport Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage vehicles, bluebooks, insurance and guarantees
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="btn btn-primary">
              Add Vehicle
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Total Vehicles
            </h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {vehicles.length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Active Vehicles
            </h3>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {vehicles.filter((v: any) => v.status === 'active').length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Companies
            </h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {companies.length}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="bg-gray-50 dark:bg-gray-700 p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Select Company:
              </label>
              <select
                className="bg-white border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2 pr-8"
                value={selectedCompanyId || ''}
                onChange={(e: any) => handleCompanySelect(e.target.value)}
              >
                <option value="">All Companies</option>
                {companies.map((c: any) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                <tr>
                  <th className="px-4 py-3 text-sm font-medium">Registration No</th>
                  <th className="px-4 py-3 text-sm font-medium">Company</th>
                  <th className="px-4 py-3 text-sm font-medium">Make</th>
                  <th className="px-4 py-3 text-sm font-medium">Model</th>
                  <th className="px-4 py-3 text-sm font-medium">Year</th>
                  <th className="px-4 py-3 text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-sm font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {vehicles.map((vehicle: any) => {
                  const company = companies.find((c: any) => c.id === vehicle.company_id);
                  return (
                    <tr key={vehicle.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                        {vehicle.registration_no}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                        {company?.name || 'Unknown'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                        {vehicle.make}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                        {vehicle.model}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                        {vehicle.year}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={`px-2 inline-flex leading-none rounded-full font-medium text-center border ${
                            vehicle.status === 'active'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200 border-gray-200'
                          }`}
                        >
                          {vehicle.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-right">
                        <button className="btn btn-xs btn-outline mr-2">View</button>
                        <button className="btn btn-xs btn-primary">Edit</button>
                      </td>
                    </tr>
                  );
                })}
                {vehicles.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                      No vehicles found. Add a vehicle to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}