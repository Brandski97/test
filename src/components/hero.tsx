import Link from "next/link";
import { ArrowUpRight, Check, Shield, Zap } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-white">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-70" />

      <div className="relative pt-24 pb-32 sm:pt-32 sm:pb-40">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-5xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Shield className="w-6 h-6 text-blue-600" />
              <span className="text-blue-600 font-medium">
                Enterprise Asset Management
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
              Revolutionize Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Maintenance
              </span>{" "}
              Operations
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              A comprehensive cloud-based SaaS solution for managing the
              complete lifecycle of maintenance operations and technical
              services, with a modern, intuitive interface that simplifies
              complex enterprise workflows.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link
                href="/dashboard"
                className="inline-flex items-center px-8 py-4 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium shadow-lg"
              >
                Start Free Trial
                <ArrowUpRight className="ml-2 w-5 h-5" />
              </Link>

              <Link
                href="#"
                className="inline-flex items-center px-8 py-4 text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-lg font-medium shadow-sm"
              >
                Schedule Demo
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Check className="w-5 h-5 text-green-500" />
                <span>No setup fees</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span>Instant deployment</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Shield className="w-5 h-5 text-blue-500" />
                <span>Enterprise security</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
