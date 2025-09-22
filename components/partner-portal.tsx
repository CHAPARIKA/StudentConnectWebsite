"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Building2,
  TrendingUp,
  Users,
  Gift,
  Calendar,
  BarChart3,
  Plus,
  Edit,
  Eye,
  MapPin,
  Home,
  CreditCard,
} from "lucide-react"
import type { Offer, Event, HousingProperty } from "@/lib/database"

export function PartnerPortal() {
  const [activeTab, setActiveTab] = useState("overview")
  const [partnerType, setPartnerType] = useState<"brand" | "housing" | "financial">("brand")
  const [offers, setOffers] = useState<Offer[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [properties, setProperties] = useState<HousingProperty[]>([])
  const [loading, setLoading] = useState(true)

  // Mock partner data - in real app this would come from authentication
  const mockPartner = {
    id: "1",
    name: "TechHub Zimbabwe",
    type: "brand" as const,
    email: "info@techhub.co.zw",
    logo: "/abstract-tech-logo.png",
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch offers for brands
        if (partnerType === "brand") {
          const offersRes = await fetch("/api/offers")
          const offersData = await offersRes.json()
          setOffers(offersData.filter((offer: Offer) => offer.brandId === mockPartner.id))

          const eventsRes = await fetch("/api/events")
          const eventsData = await eventsRes.json()
          setEvents(eventsData.filter((event: Event) => event.brandId === mockPartner.id))
        }

        // Fetch properties for housing providers
        if (partnerType === "housing") {
          const housingRes = await fetch("/api/housing")
          const housingData = await housingRes.json()
          setProperties(housingData.filter((property: HousingProperty) => property.ownerId === mockPartner.id))
        }

        setLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error)
        setLoading(false)
      }
    }

    fetchData()
  }, [partnerType])

  const mockAnalytics = {
    totalStudents: 1247,
    activeOffers: offers.length,
    totalEngagement: 8934,
    conversionRate: 12.5,
    monthlyGrowth: 23.1,
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading portal...</p>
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
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-balance">Partner Portal</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Select
                value={partnerType}
                onValueChange={(value: "brand" | "housing" | "financial") => setPartnerType(value)}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brand">Brand Portal</SelectItem>
                  <SelectItem value="housing">Housing Portal</SelectItem>
                  <SelectItem value="financial">Financial Portal</SelectItem>
                </SelectContent>
              </Select>
              <Avatar>
                <AvatarImage src={mockPartner.logo || "/placeholder.svg"} />
                <AvatarFallback>
                  {mockPartner.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 text-balance">Welcome, {mockPartner.name}!</h2>
          <p className="text-muted-foreground">
            Manage your{" "}
            {partnerType === "brand"
              ? "offers and campaigns"
              : partnerType === "housing"
                ? "properties and bookings"
                : "loan products and applications"}{" "}
            from your dashboard.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students Reached</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.totalStudents.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+{mockAnalytics.monthlyGrowth}% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {partnerType === "brand" ? "Active Offers" : partnerType === "housing" ? "Properties" : "Loan Products"}
              </CardTitle>
              {partnerType === "brand" ? (
                <Gift className="h-4 w-4 text-muted-foreground" />
              ) : partnerType === "housing" ? (
                <Home className="h-4 w-4 text-muted-foreground" />
              ) : (
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {partnerType === "brand"
                  ? mockAnalytics.activeOffers
                  : partnerType === "housing"
                    ? properties.length
                    : 3}
              </div>
              <p className="text-xs text-muted-foreground">Currently active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Engagement</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.totalEngagement.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Student interactions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.conversionRate}%</div>
              <p className="text-xs text-muted-foreground">Above average</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="manage">
              {partnerType === "brand" ? "Offers & Events" : partnerType === "housing" ? "Properties" : "Loan Products"}
            </TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div>
                        <p className="font-medium">New student registered for Tech Career Fair</p>
                        <p className="text-sm text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div>
                        <p className="font-medium">Laptop discount offer claimed 15 times</p>
                        <p className="text-sm text-muted-foreground">5 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div>
                        <p className="font-medium">Monthly analytics report generated</p>
                        <p className="text-sm text-muted-foreground">1 day ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Student Engagement</span>
                      <span className="text-sm font-medium">87%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Offer Redemption Rate</span>
                      <span className="text-sm font-medium">23%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Event Attendance</span>
                      <span className="text-sm font-medium">156 students</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Customer Satisfaction</span>
                      <span className="text-sm font-medium">4.8/5</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="manage" className="space-y-6">
            {partnerType === "brand" && (
              <>
                {/* Offers Management */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Manage Offers</CardTitle>
                      <CardDescription>Create and manage your student offers</CardDescription>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Create Offer
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Create New Offer</DialogTitle>
                          <DialogDescription>Add a new offer for students to discover and claim.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid gap-2">
                            <Label htmlFor="title">Offer Title</Label>
                            <Input id="title" placeholder="e.g., 20% Off All Laptops" />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" placeholder="Describe your offer..." />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="discount">Discount</Label>
                              <Input id="discount" type="number" placeholder="20" />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="type">Type</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="percentage">Percentage</SelectItem>
                                  <SelectItem value="fixed">Fixed Amount</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="submit">Create Offer</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {offers.map((offer) => (
                        <div
                          key={offer.id}
                          className="flex items-center justify-between p-4 border border-border rounded-lg"
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={offer.image || "/placeholder.svg?height=48&width=48"}
                              alt={offer.title}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <h4 className="font-medium">{offer.title}</h4>
                              <p className="text-sm text-muted-foreground">{offer.description}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="secondary">{offer.category}</Badge>
                                <Badge variant="default">
                                  {offer.discountType === "percentage"
                                    ? `${offer.discount}% OFF`
                                    : `$${offer.discount} OFF`}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Events Management */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Manage Events</CardTitle>
                      <CardDescription>Create and manage your student events</CardDescription>
                    </div>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Event
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {events.map((event) => (
                        <div
                          key={event.id}
                          className="flex items-center justify-between p-4 border border-border rounded-lg"
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={event.image || "/placeholder.svg?height=48&width=48"}
                              alt={event.title}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <h4 className="font-medium">{event.title}</h4>
                              <p className="text-sm text-muted-foreground">{event.description}</p>
                              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {new Date(event.date).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {event.location}
                                </span>
                                <span>
                                  {event.currentAttendees}/{event.maxAttendees} attending
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {partnerType === "housing" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Manage Properties</CardTitle>
                    <CardDescription>Manage your student accommodation listings</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Property
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {properties.map((property) => (
                      <div
                        key={property.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-start gap-3">
                          <img
                            src={property.images[0] || "/placeholder.svg?height=48&width=48"}
                            alt={property.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <h4 className="font-medium">{property.name}</h4>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {property.location}
                            </p>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-sm font-medium">${property.price}/month</span>
                              <Badge variant={property.roomsAvailable > 0 ? "default" : "secondary"}>
                                {property.roomsAvailable} available
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {partnerType === "financial" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Manage Loan Products</CardTitle>
                    <CardDescription>Create and manage your student loan offerings</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Loan Product
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h4 className="font-medium">Student Emergency Loan</h4>
                        <p className="text-sm text-muted-foreground">Quick access to emergency funds</p>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-sm">Up to $500</span>
                          <span className="text-sm">12% APR</span>
                          <span className="text-sm">6 months term</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h4 className="font-medium">Tuition Fee Loan</h4>
                        <p className="text-sm text-muted-foreground">Support for educational expenses</p>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-sm">Up to $2,000</span>
                          <span className="text-sm">15% APR</span>
                          <span className="text-sm">12 months term</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Student Engagement Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <BarChart3 className="h-16 w-16 mb-4" />
                    <p>Analytics chart would be displayed here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Conversion Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Views to Clicks</span>
                      <span className="text-sm font-medium">18.5%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Clicks to Conversions</span>
                      <span className="text-sm font-medium">12.3%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Return Customers</span>
                      <span className="text-sm font-medium">34.7%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average Order Value</span>
                      <span className="text-sm font-medium">$127</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Partner Profile</CardTitle>
                <CardDescription>Update your business information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="business-name">Business Name</Label>
                  <Input id="business-name" defaultValue={mockPartner.name} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Contact Email</Label>
                  <Input id="email" type="email" defaultValue={mockPartner.email} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Business Description</Label>
                  <Textarea id="description" placeholder="Describe your business..." />
                </div>
                <Button>Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
