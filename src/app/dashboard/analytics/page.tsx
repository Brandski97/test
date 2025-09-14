import DashboardNavbar from "@/components/dashboard-navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, TrendingDown, DollarSign, Clock, Wrench, AlertTriangle, CheckCircle } from 'lucide-react';
import { redirect } from "next/navigation";
import { createClient } from "../../../../supabase/server";

export default async function AnalyticsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  const kpiData = [
    { title: "Total Maintenance Cost", value: "$124,500", change: "-8.2%", trend: "down", icon: DollarSign },
    { title: "Average Downtime", value: "2.4 hrs", change: "-15.3%", trend: "down", icon: Clock },
    { title: "Work Order Completion", value: "94.2%", change: "+5.1%", trend: "up", icon: CheckCircle },
    { title: "Asset Reliability", value: "97.8%", change: "+2.3%", trend: "up", icon: Wrench },
  ];

  const monthlyData = [
    { month: "Jan", workOrders: 45, costs: 12500, downtime: 18 },
    { month: "Feb", workOrders: 52, costs: 14200, downtime: 22 },
    { month: "Mar", workOrders: 38, costs: 9800, downtime: 15 },
    { month: "Apr", workOrders: 41, costs: 11200, downtime: 19 },
    { month: "May", workOrders: 35, costs: 8900, downtime: 14 },
    { month: "Jun", workOrders: 48, costs: 13100, downtime: 21 },
  ];

  const assetPerformance = [
    { asset: "Hydraulic Press #1", uptime: 98.5, mtbf: 720, lastFailure: "45 days ago" },
    { asset: "Conveyor Belt System", uptime: 96.2, mtbf: 480, lastFailure: "12 days ago" },
    { asset: "Industrial Compressor", uptime: 94.8, mtbf: 360, lastFailure: "8 days ago" },
    { asset: "CNC Machine #3", uptime: 99.1, mtbf: 840, lastFailure: "67 days ago" },
    { asset: "Air Handling Unit", uptime: 97.3, mtbf: 600, lastFailure: "23 days ago" },
  ];

  const costBreakdown = [
    { category: "Labor", amount: 45600, percentage: 36.6 },
    { category: "Parts & Materials", amount: 38200, percentage: 30.7 },
    { category: "External Services", amount: 25400, percentage: 20.4 },
    { category: "Equipment Rental", amount: 15300, percentage: 12.3 },
  ];

  return (
    <>
      <DashboardNavbar />
      <main className="w-full bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600">Comprehensive insights into maintenance operations and asset performance</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData.map((kpi, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600">{kpi.title}</CardTitle>
                    <kpi.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold">{kpi.value}</div>
                    <div className={`flex items-center gap-1 text-sm ${
                      kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {kpi.change}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Monthly Trends Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Maintenance Trends</CardTitle>
                <CardDescription>Work orders, costs, and downtime over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyData.map((data, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="font-medium">{data.month}</div>
                      <div className="flex gap-6 text-sm">
                        <div className="text-center">
                          <div className="font-medium">{data.workOrders}</div>
                          <div className="text-gray-600">Work Orders</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">${data.costs.toLocaleString()}</div>
                          <div className="text-gray-600">Costs</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{data.downtime}h</div>
                          <div className="text-gray-600">Downtime</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Cost Breakdown</CardTitle>
                <CardDescription>Maintenance expenses by category (YTD)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {costBreakdown.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{item.category}</span>
                        <span className="text-sm text-gray-600">${item.amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500">{item.percentage}% of total</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Asset Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle>Asset Performance Metrics</CardTitle>
              <CardDescription>Key performance indicators for critical assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Asset</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Uptime %</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">MTBF (hours)</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Last Failure</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assetPerformance.map((asset, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{asset.asset}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  asset.uptime >= 98 ? 'bg-green-500' : 
                                  asset.uptime >= 95 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${asset.uptime}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{asset.uptime}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">{asset.mtbf}</td>
                        <td className="py-3 px-4 text-sm text-gray-600">{asset.lastFailure}</td>
                        <td className="py-3 px-4">
                          <Badge 
                            variant="secondary" 
                            className={
                              asset.uptime >= 98 ? 'bg-green-100 text-green-800' :
                              asset.uptime >= 95 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }
                          >
                            {asset.uptime >= 98 ? 'Excellent' : asset.uptime >= 95 ? 'Good' : 'Needs Attention'}
                          </Badge>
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