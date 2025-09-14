import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import {
  ArrowUpRight,
  BarChart3,
  Calendar,
  Cog,
  Database,
  Smartphone,
  Wrench,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient } from "../../supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      <Hero />

      {/* Core Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Complete Asset Management Solution
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Streamline your maintenance operations with our comprehensive
              cloud-based platform designed for modern enterprises.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-blue-600 mb-2">
                  <Database className="w-8 h-8" />
                </div>
                <CardTitle>Asset Registry Dashboard</CardTitle>
                <CardDescription>
                  Centralized view of all equipment with health status
                  indicators, maintenance history, and documentation access
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-green-600 mb-2">
                  <Calendar className="w-8 h-8" />
                </div>
                <CardTitle>Work Order Management</CardTitle>
                <CardDescription>
                  Drag-and-drop scheduling board with priority-based assignment
                  and real-time status tracking
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-purple-600 mb-2">
                  <BarChart3 className="w-8 h-8" />
                </div>
                <CardTitle>Predictive Maintenance</CardTitle>
                <CardDescription>
                  AI-powered condition monitoring with customizable alert
                  thresholds and maintenance forecasting
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-orange-600 mb-2">
                  <Cog className="w-8 h-8" />
                </div>
                <CardTitle>Role-Based Access Control</CardTitle>
                <CardDescription>
                  Tailored interfaces for technicians, managers, and executives
                  with relevant KPIs and actionable insights
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-red-600 mb-2">
                  <Smartphone className="w-8 h-8" />
                </div>
                <CardTitle>Mobile-First Field Service</CardTitle>
                <CardDescription>
                  Offline-capable companion app for technicians with barcode
                  scanning and digital work order completion
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-indigo-600 mb-2">
                  <Wrench className="w-8 h-8" />
                </div>
                <CardTitle>Technical Services</CardTitle>
                <CardDescription>
                  Complete lifecycle management of maintenance operations with
                  intuitive workflows
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Why Enterprise Leaders Choose Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Transform your maintenance operations with proven results and
              industry-leading capabilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">40%</div>
              <div className="text-gray-600">Reduction in Downtime</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">60%</div>
              <div className="text-gray-600">Faster Work Orders</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">25%</div>
              <div className="text-gray-600">Cost Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">
                99.9%
              </div>
              <div className="text-gray-600">Platform Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Built for Every Role</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tailored experiences that empower every member of your maintenance
              team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Badge variant="secondary" className="mx-auto mb-4 w-fit">
                  Managers
                </Badge>
                <CardTitle>Strategic Overview</CardTitle>
                <CardDescription>
                  Comprehensive dashboards with KPIs, resource allocation, and
                  maintenance forecasting
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Badge variant="secondary" className="mx-auto mb-4 w-fit">
                  Technicians
                </Badge>
                <CardTitle>Field-Ready Tools</CardTitle>
                <CardDescription>
                  Mobile-first interface with offline capabilities, barcode
                  scanning, and digital work orders
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Badge variant="secondary" className="mx-auto mb-4 w-fit">
                  Executives
                </Badge>
                <CardTitle>Executive Insights</CardTitle>
                <CardDescription>
                  High-level analytics, cost analysis, and strategic maintenance
                  planning tools
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Maintenance Operations?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join industry leaders who have revolutionized their asset management
            with our comprehensive platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/dashboard"
              className="inline-flex items-center px-8 py-4 text-blue-600 bg-white rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Start Free Trial
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center px-8 py-4 text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              Schedule Demo
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
