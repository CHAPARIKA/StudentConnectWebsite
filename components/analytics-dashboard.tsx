"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, Users, Building2, Home, CreditCard } from "lucide-react"

interface AnalyticsData {
  totalStudents: number
  totalBrands: number
  totalProperties: number
  totalTransactions: number
  monthlyGrowth: number
  engagementRate: number
  conversionRate: number
  averageSpending: number
}

interface ChartData {
  name: string
  value: number
  change?: number
}

export function AnalyticsDashboard() {
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("30d")
  const [activeTab, setActiveTab] = useState("overview")

  // Mock analytics data
  const analyticsData: AnalyticsData = {
    totalStudents: 1247,
    totalBrands: 23,
    totalProperties: 45,
    totalTransactions: 8934,
    monthlyGrowth: 23.1,
    engagementRate: 87.5,
    conversionRate: 12.3,
    averageSpending: 127.5,
  }

  const studentGrowthData: ChartData[] = [
    { name: "Jan", value: 850, change: 12 },
    { name: "Feb", value: 920, change: 8.2 },
    { name: "Mar", value: 1050, change: 14.1 },
    { name: "Apr", value: 1247, change: 18.8 },
  ]

  const categoryData: ChartData[] = [
    { name: "Technology", value: 35 },
    { name: "Food", value: 28 },
    { name: "Books", value: 18 },
    { name: "Housing", value: 12 },
    { name: "Other", value: 7 },
  ]

  const universityData: ChartData[] = [
    { name: "University of Zimbabwe", value: 456 },
    { name: "NUST", value: 342 },
    { name: "Midlands State University", value: 289 },
    { name: "Africa University", value: 160 },
  ]

  const revenueData: ChartData[] = [
    { name: "Jan", value: 12500 },
    { name: "Feb", value: 15200 },
    { name: "Mar", value: 18900 },
    { name: "Apr", value: 22400 },
  ]

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-balance">Analytics Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Overview Tab */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="brands">Brands</TabsTrigger>
            <TabsTrigger value="properties">Properties</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total Students */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analyticsData.totalStudents}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold">+{analyticsData.monthlyGrowth}%</span> this month
                  </p>
                </CardContent>
              </Card>
              {/* Total Brands */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Brands</CardTitle>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analyticsData.totalBrands}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold">+{analyticsData.monthlyGrowth}%</span> this month
                  </p>
                </CardContent>
              </Card>
              {/* Total Properties */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
                  <Home className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analyticsData.totalProperties}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold">+{analyticsData.monthlyGrowth}%</span> this month
                  </p>
                </CardContent>
              </Card>
              {/* Total Transactions */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analyticsData.totalTransactions}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold">+{analyticsData.monthlyGrowth}%</span> this month
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          {/* Students Tab */}
          <TabsContent value="students">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Student Growth */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Student Growth</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>{/* Chart for student growth */}</CardContent>
              </Card>
            </div>
          </TabsContent>
          {/* Brands Tab */}
          <TabsContent value="brands">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{/* Brands Data */}</div>
          </TabsContent>
          {/* Properties Tab */}
          <TabsContent value="properties">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{/* Properties Data */}</div>
          </TabsContent>
          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{/* Transactions Data */}</div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
