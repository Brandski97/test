'use client'

import Link from 'next/link'
import { createClient } from '../../supabase/client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'
import { Button } from './ui/button'
import { UserCircle, Home, Database, Calendar, BarChart3, Settings } from 'lucide-react'
import { useRouter, usePathname } from 'next/navigation'

export default function DashboardNavbar() {
  const supabase = createClient()
  const router = useRouter()
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="w-full border-b border-gray-200 bg-white py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link href="/" prefetch className="text-xl font-bold text-blue-600">
            AssetManager Pro
          </Link>
          
          {/* Navigation Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/dashboard" 
              className={`flex items-center gap-2 transition-colors ${
                isActive('/dashboard') 
                  ? 'text-blue-600 font-medium' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Home className="w-4 h-4" />
              Dashboard
            </Link>
            <Link 
              href="/dashboard/assets" 
              className={`flex items-center gap-2 transition-colors ${
                isActive('/dashboard/assets') 
                  ? 'text-blue-600 font-medium' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Database className="w-4 h-4" />
              Assets
            </Link>
            <Link 
              href="/dashboard/work-orders" 
              className={`flex items-center gap-2 transition-colors ${
                isActive('/dashboard/work-orders') 
                  ? 'text-blue-600 font-medium' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Work Orders
            </Link>
            <Link 
              href="/dashboard/analytics" 
              className={`flex items-center gap-2 transition-colors ${
                isActive('/dashboard/analytics') 
                  ? 'text-blue-600 font-medium' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </Link>
          </div>
        </div>
        
        <div className="flex gap-4 items-center">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <UserCircle className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                Preferences
              </DropdownMenuItem>
              <DropdownMenuItem onClick={async () => {
                await supabase.auth.signOut()
                router.push('/')
                router.refresh()
              }}>
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}