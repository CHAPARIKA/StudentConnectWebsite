"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, MapPin, Calendar, TrendingUp, Bell, Wallet, GraduationCap, Gift, DollarSign } from "lucide-react"
import type { Student, Offer, HousingProperty, Transaction, Event } from "@/lib/database"

export function StudentDashboard() {
  const [student, setStudent] = useState<Student | null>(null)
  const [offers, setOffers] = useState<Offer[]>([])
  const [housing, setHousing] = useState<HousingProperty[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student data (using student ID 1 for demo)
        const studentRes = await fetch("/api/students/1")
        const studentData = await studentRes.json()
        setStudent(studentData)

        // Fetch offers
        const offersRes = await fetch("/api/offers")
        const offersData = await offersRes.json()
        setOffers(offersData)

        // Fetch housing
        const housingRes = await fetch("/api/housing")
        const housingData = await housingRes.json()
        setHousing(housingData)

        // Fetch transactions
        const transactionsRes = await fetch("/api/students/1/transactions")
        const transactionsData = await transactionsRes.json()
        setTransactions(transactionsData)

        // Fetch events
        const eventsRes = await fetch("/api/events")
        const eventsData = await eventsRes.json()
        setEvents(eventsData)

        setLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Student not found</p>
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
                <GraduationCap className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-balance">Student Connect Zim</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>
                  {student.name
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
          <h2 className="text-3xl font-bold mb-2 text-balance">Welcome back, {student.name.split(" ")[0]}!</h2>
          <p className="text-muted-foreground">Here's what's happening with your student life today.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Wallet Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${student.walletBalance.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Available to spend</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Credit Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{student.creditScore}</div>
              <Progress value={(student.creditScore / 850) * 100} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Offers</CardTitle>
              <Gift className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{offers.length}</div>
              <p className="text-xs text-muted-foreground">Available deals</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{events.length}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="housing">Housing</TabsTrigger>
            <TabsTrigger value="offers">Offers</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Recent Transactions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transactions.slice(0, 3).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(transaction.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${transaction.amount.toFixed(2)}</p>
                          <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Featured Offers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="h-5 w-5" />
                    Featured Offers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {offers.slice(0, 3).map((offer) => (
                      <div key={offer.id} className="flex items-start gap-3">
                        <img
                          src={offer.image || "/placeholder.svg?height=48&width=48"}
                          alt={offer.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{offer.title}</h4>
                          <p className="text-sm text-muted-foreground">{offer.category}</p>
                          <Badge variant="secondary" className="mt-1">
                            {offer.discountType === "percentage" ? `${offer.discount}% OFF` : `$${offer.discount} OFF`}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="housing" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {housing.map((property) => (
                <Card key={property.id}>
                  <CardHeader className="p-0">
                    <img
                      src={property.images[0] || "/placeholder.svg?height=200&width=400"}
                      alt={property.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                  </CardHeader>
                  <CardContent className="p-4">
                    <CardTitle className="text-lg mb-2">{property.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mb-3">
                      <MapPin className="h-4 w-4" />
                      {property.location}
                    </CardDescription>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold">${property.price}/month</span>
                      <Badge variant={property.roomsAvailable > 0 ? "default" : "secondary"}>
                        {property.roomsAvailable} available
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {property.amenities.slice(0, 3).map((amenity) => (
                        <Badge key={amenity} variant="outline" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full">View Details</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="offers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map((offer) => (
                <Card key={offer.id}>
                  <CardHeader className="p-0">
                    <img
                      src={offer.image || "/placeholder.svg?height=200&width=400"}
                      alt={offer.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{offer.category}</Badge>
                      <Badge variant="default">
                        {offer.discountType === "percentage" ? `${offer.discount}% OFF` : `$${offer.discount} OFF`}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg mb-2">{offer.title}</CardTitle>
                    <CardDescription className="mb-4">{offer.description}</CardDescription>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Valid until {new Date(offer.validTo).toLocaleDateString()}
                      </span>
                      <Button size="sm">Claim Offer</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Credit Score Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold mb-2">{student.creditScore}</div>
                    <Progress value={(student.creditScore / 850) * 100} className="mb-2" />
                    <p className="text-sm text-muted-foreground">
                      {student.creditScore >= 700 ? "Excellent" : student.creditScore >= 650 ? "Good" : "Fair"} Credit
                      Score
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Payment History</span>
                      <span className="text-sm font-medium">95%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Credit Utilization</span>
                      <span className="text-sm font-medium">23%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Account Age</span>
                      <span className="text-sm font-medium">2 years</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Available Loans
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border border-border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Student Emergency Loan</h4>
                      <p className="text-sm text-muted-foreground mb-3">Quick access to emergency funds</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Up to $500</span>
                        <Button size="sm">Apply Now</Button>
                      </div>
                    </div>
                    <div className="border border-border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Tuition Fee Loan</h4>
                      <p className="text-sm text-muted-foreground mb-3">Support for educational expenses</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Up to $2,000</span>
                        <Button size="sm">Apply Now</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((event) => (
                <Card key={event.id}>
                  <CardHeader className="p-0">
                    <img
                      src={event.image || "/placeholder.svg?height=200&width=400"}
                      alt={event.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                  </CardHeader>
                  <CardContent className="p-4">
                    <CardTitle className="text-lg mb-2">{event.title}</CardTitle>
                    <CardDescription className="mb-4">{event.description}</CardDescription>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4" />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {event.currentAttendees}/{event.maxAttendees} attending
                      </span>
                      <Button size="sm">Register</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
