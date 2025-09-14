import DashboardNavbar from "@/components/dashboard-navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Database, Calendar, BarChart3, AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../../supabase/server";

export default async function Dashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  const quickStats = [
    { title: "Total Assets", value: "247", icon: Database, color: "text-blue-600" },
    { title: "Active Work Orders", value: "23", icon: Calendar, color: "text-green-600" },
    { title: "Critical Alerts", value: "7", icon: AlertTriangle, color: "text-red-600" },
    { title: "Completion Rate", value: "94%", icon: TrendingUp, color: "text-purple-600" },
  ];

  const recentAlerts = [
    { asset: "Hydraulic Press #1", type: "Vibration Anomaly", severity: "medium", time: "2 hours ago" },
    { asset: "Industrial Compressor", type: "Temperature Rise", severity: "high", time: "4 hours ago" },
    { asset: "CNC Machine #3", type: "Oil Pressure Drop", severity: "low", time: "1 day ago" },
  ];

  const upcomingMaintenance = [
    { asset: "Conveyor Belt System", type: "Belt Replacement", date: "2024-02-15", priority: "high" },
    { asset: "Air Handling Unit", type: "Filter Change", date: "2024-02-28", priority: "medium" },
    { asset: "Hydraulic Press #2", type: "Seal Maintenance", date: "2024-03-01", priority: "low" },
  ];

  return (
    <>
      <DashboardNavbar />
      <main className="w-full bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Asset Management Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's an overview of your maintenance operations.</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Main Dashboard Modules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
            <Link href="/dashboard/assets">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Database className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle>Asset Registry</CardTitle>
                      <CardDescription>View and manage all equipment</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">Centralized view of all equipment with health status indicators and maintenance history.</p>
                  <Button className="w-full">Access Registry</Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/work-orders">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Calendar className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <CardTitle>Work Orders</CardTitle>
                      <CardDescription>Manage maintenance tasks</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">Drag-and-drop scheduling board with priority-based assignment and real-time tracking.</p>
                  <Button className="w-full">Manage Orders</Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/analytics">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <BarChart3 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <CardTitle>Analytics</CardTitle>
                      <CardDescription>Performance insights</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">Comprehensive analytics and KPIs for maintenance operations and asset performance.</p>
                  <Button className="w-full">View Analytics</Button>
                </CardContent>
              </Card>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Recent Alerts
                </CardTitle>
                <CardDescription>Latest condition monitoring alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.map((alert, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-sm">{alert.asset}</h4>
                        <p className="text-xs text-gray-600">{alert.type}</p>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant="secondary" 
                          className={
                            alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                            alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }
                        >
                          {alert.severity}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">View All Alerts</Button>
              </CardContent>
            </Card>

            {/* Upcoming Maintenance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  Upcoming Maintenance
                </CardTitle>
                <CardDescription>Scheduled maintenance activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingMaintenance.map((maintenance, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-sm">{maintenance.asset}</h4>
                        <p className="text-xs text-gray-600">{maintenance.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{maintenance.date}</p>
                        <Badge 
                          variant="secondary" 
                          className={
                            maintenance.priority === 'high' ? 'bg-red-100 text-red-800' :
                            maintenance.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }
                        >
                          {maintenance.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">View Schedule</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}