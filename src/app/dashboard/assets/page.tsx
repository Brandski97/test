import DashboardNavbar from "@/components/dashboard-navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Database, AlertTriangle, CheckCircle, Clock, Filter, Search, Plus } from 'lucide-react';
import { redirect } from "next/navigation";
import { createClient } from "../../../../supabase/server";

export default async function AssetsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  const assets = [
    { id: 'A001', name: 'Hydraulic Press #1', status: 'operational', health: 95, lastMaintenance: '2024-01-15', nextMaintenance: '2024-04-15', location: 'Building A - Floor 2' },
    { id: 'A002', name: 'Conveyor Belt System', status: 'warning', health: 72, lastMaintenance: '2024-01-10', nextMaintenance: '2024-02-10', location: 'Building B - Floor 1' },
    { id: 'A003', name: 'Industrial Compressor', status: 'critical', health: 45, lastMaintenance: '2023-12-20', nextMaintenance: '2024-01-20', location: 'Building A - Floor 1' },
    { id: 'A004', name: 'CNC Machine #3', status: 'operational', health: 88, lastMaintenance: '2024-01-12', nextMaintenance: '2024-03-12', location: 'Building C - Floor 2' },
    { id: 'A005', name: 'Air Handling Unit', status: 'operational', health: 91, lastMaintenance: '2024-01-08', nextMaintenance: '2024-02-28', location: 'Building A - Roof' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-600 bg-green-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'critical': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational': return <CheckCircle className="w-4 h-4" />;
      case 'warning': return <Clock className="w-4 h-4" />;
      case 'critical': return <AlertTriangle className="w-4 h-4" />;
      default: return <Database className="w-4 h-4" />;
    }
  };

  return (
    <>
      <DashboardNavbar />
      <main className="w-full bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Asset Registry</h1>
              <p className="text-gray-600">Centralized view of all equipment with health status indicators and maintenance history</p>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Asset
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Assets</CardTitle>
                <div className="text-2xl font-bold">247</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Operational</CardTitle>
                <div className="text-2xl font-bold text-green-600">198</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Needs Attention</CardTitle>
                <div className="text-2xl font-bold text-yellow-600">32</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Critical</CardTitle>
                <div className="text-2xl font-bold text-red-600">17</div>
              </CardHeader>
            </Card>
          </div>

          {/* Filters and Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search assets..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>

          {/* Assets Table */}
          <Card>
            <CardHeader>
              <CardTitle>Asset Inventory</CardTitle>
              <CardDescription>Complete list of all registered assets with current status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Asset ID</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Location</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Health Score</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Last Maintenance</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Next Maintenance</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assets.map((asset) => (
                      <tr key={asset.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono text-sm">{asset.id}</td>
                        <td className="py-3 px-4 font-medium">{asset.name}</td>
                        <td className="py-3 px-4 text-sm text-gray-600">{asset.location}</td>
                        <td className="py-3 px-4">
                          <Badge className={`${getStatusColor(asset.status)} flex items-center gap-1 w-fit`}>
                            {getStatusIcon(asset.status)}
                            {asset.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  asset.health >= 80 ? 'bg-green-500' : 
                                  asset.health >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${asset.health}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{asset.health}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">{asset.lastMaintenance}</td>
                        <td className="py-3 px-4 text-sm text-gray-600">{asset.nextMaintenance}</td>
                        <td className="py-3 px-4">
                          <Button variant="outline" size="sm">View Details</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}