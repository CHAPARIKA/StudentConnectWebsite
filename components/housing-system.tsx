"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  MapPin,
  Bed,
  Wifi,
  Car,
  Shield,
  Utensils,
  Dumbbell,
  BookOpen,
  Search,
  Filter,
  Calendar,
  Users,
  Home,
  Phone,
  Mail,
} from "lucide-react"
import type { HousingProperty, Booking } from "@/lib/database"

export function HousingSystem() {
  const [properties, setProperties] = useState<HousingProperty[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [priceRange, setPriceRange] = useState("all")
  const [selectedProperty, setSelectedProperty] = useState<HousingProperty | null>(null)
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("browse")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const housingRes = await fetch("/api/housing")
        const housingData = await housingRes.json()
        setProperties(housingData)

        // Fetch student bookings (using student ID 1 for demo)
        const bookingsRes = await fetch("/api/students/1/bookings")
        const bookingsData = await bookingsRes.json()
        setBookings(bookingsData)

        setLoading(false)
      } catch (error) {
        console.error("Error fetching housing data:", error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "wifi":
        return <Wifi className="h-4 w-4" />
      case "parking":
        return <Car className="h-4 w-4" />
      case "security":
        return <Shield className="h-4 w-4" />
      case "kitchen":
      case "cafeteria":
        return <Utensils className="h-4 w-4" />
      case "gym":
        return <Dumbbell className="h-4 w-4" />
      case "study room":
        return <BookOpen className="h-4 w-4" />
      case "laundry":
        return <Home className="h-4 w-4" />
      default:
        return <Home className="h-4 w-4" />
    }
  }

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under-150" && property.price < 150) ||
      (priceRange === "150-200" && property.price >= 150 && property.price <= 200) ||
      (priceRange === "over-200" && property.price > 200)

    return matchesSearch && matchesPrice
  })

  const handleBookProperty = (property: HousingProperty) => {
    setSelectedProperty(property)
    setBookingDialogOpen(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading housing options...</p>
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
              <Home className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-balance">Student Housing</h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary">{properties.length} Properties Available</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by property name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="under-150">Under $150</SelectItem>
                <SelectItem value="150-200">$150 - $200</SelectItem>
                <SelectItem value="over-200">Over $200</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="browse" value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="browse">Browse Properties</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings ({bookings.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden">
                  <div className="relative">
                    <img
                      src={property.images[0] || "/placeholder.svg?height=200&width=400"}
                      alt={property.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant={property.roomsAvailable > 0 ? "default" : "secondary"}>
                        {property.roomsAvailable > 0 ? "Available" : "Full"}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{property.name}</CardTitle>
                        <CardDescription className="flex items-center gap-1 mt-1">
                          <MapPin className="h-4 w-4" />
                          {property.location}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">${property.price}</div>
                        <div className="text-sm text-muted-foreground">/month</div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Bed className="h-4 w-4" />
                          {property.roomsAvailable}/{property.totalRooms} available
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {property.totalRooms - property.roomsAvailable} occupied
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {property.amenities.slice(0, 4).map((amenity) => (
                          <div
                            key={amenity}
                            className="flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded-full"
                          >
                            {getAmenityIcon(amenity)}
                            {amenity}
                          </div>
                        ))}
                        {property.amenities.length > 4 && (
                          <div className="text-xs bg-muted px-2 py-1 rounded-full">
                            +{property.amenities.length - 4} more
                          </div>
                        )}
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">{property.description}</p>

                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="flex-1 bg-transparent">
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                              <DialogTitle>{property.name}</DialogTitle>
                              <DialogDescription className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {property.location}
                              </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-4">
                              <img
                                src={property.images[0] || "/placeholder.svg?height=300&width=600"}
                                alt={property.name}
                                className="w-full h-64 object-cover rounded-lg"
                              />

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-medium mb-2">Property Details</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span>Monthly Rent:</span>
                                      <span className="font-medium">${property.price}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Available Rooms:</span>
                                      <span className="font-medium">{property.roomsAvailable}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Total Rooms:</span>
                                      <span className="font-medium">{property.totalRooms}</span>
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-medium mb-2">Contact Info</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2">
                                      <Phone className="h-4 w-4" />
                                      <span>+263 77 123 4567</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Mail className="h-4 w-4" />
                                      <span>info@{property.name.toLowerCase().replace(/\s+/g, "")}.co.zw</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <h4 className="font-medium mb-2">Amenities</h4>
                                <div className="grid grid-cols-2 gap-2">
                                  {property.amenities.map((amenity) => (
                                    <div key={amenity} className="flex items-center gap-2 text-sm">
                                      {getAmenityIcon(amenity)}
                                      {amenity}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="font-medium mb-2">Description</h4>
                                <p className="text-sm text-muted-foreground">{property.description}</p>
                              </div>
                            </div>

                            <DialogFooter>
                              <Button
                                onClick={() => handleBookProperty(property)}
                                disabled={property.roomsAvailable === 0}
                                className="w-full"
                              >
                                {property.roomsAvailable === 0 ? "No Rooms Available" : "Book Now"}
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        <Button
                          onClick={() => handleBookProperty(property)}
                          disabled={property.roomsAvailable === 0}
                          className="flex-1"
                        >
                          {property.roomsAvailable === 0 ? "Full" : "Book Now"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProperties.length === 0 && (
              <div className="text-center py-12">
                <Home className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No properties found</h3>
                <p className="text-muted-foreground">Try adjusting your search criteria or price range.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            {bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking) => {
                  const property = properties.find((p) => p.id === booking.propertyId)
                  if (!property) return null

                  return (
                    <Card key={booking.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <img
                            src={property.images[0] || "/placeholder.svg?height=80&width=80"}
                            alt={property.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-medium text-lg">{property.name}</h3>
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <MapPin className="h-4 w-4" />
                                  {property.location}
                                </p>
                              </div>
                              <Badge
                                variant={
                                  booking.status === "confirmed"
                                    ? "default"
                                    : booking.status === "pending"
                                      ? "secondary"
                                      : "destructive"
                                }
                              >
                                {booking.status}
                              </Badge>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Check-in:</span>
                                <p className="font-medium">{new Date(booking.dateFrom).toLocaleDateString()}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Check-out:</span>
                                <p className="font-medium">{new Date(booking.dateTo).toLocaleDateString()}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Total Amount:</span>
                                <p className="font-medium">${booking.totalAmount}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Booked:</span>
                                <p className="font-medium">{new Date(booking.createdAt).toLocaleDateString()}</p>
                              </div>
                            </div>

                            <div className="flex gap-2 mt-4">
                              <Button variant="outline" size="sm">
                                View Details
                              </Button>
                              {booking.status === "pending" && (
                                <Button variant="destructive" size="sm">
                                  Cancel Booking
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No bookings yet</h3>
                <p className="text-muted-foreground mb-4">Start browsing properties to make your first booking.</p>
                <Button onClick={() => setActiveTab("browse")}>Browse Properties</Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Dialog */}
      <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Book {selectedProperty?.name}</DialogTitle>
            <DialogDescription>Complete your booking for this student accommodation.</DialogDescription>
          </DialogHeader>

          {selectedProperty && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedProperty.images[0] || "/placeholder.svg?height=60&width=60"}
                  alt={selectedProperty.name}
                  className="w-15 h-15 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-medium">{selectedProperty.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedProperty.location}</p>
                  <p className="text-lg font-bold">${selectedProperty.price}/month</p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="checkin">Check-in Date</Label>
                  <Input id="checkin" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="checkout">Check-out Date</Label>
                  <Input id="checkout" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="semester">One Semester (4 months)</SelectItem>
                      <SelectItem value="year">Academic Year (9 months)</SelectItem>
                      <SelectItem value="custom">Custom Duration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="border border-border rounded-lg p-4 bg-muted/50">
                <h4 className="font-medium mb-2">Booking Summary</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Monthly Rent:</span>
                    <span>${selectedProperty.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Security Deposit:</span>
                    <span>${selectedProperty.price}</span>
                  </div>
                  <div className="flex justify-between font-medium border-t border-border pt-1 mt-2">
                    <span>Total Due:</span>
                    <span>${selectedProperty.price * 2}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setBookingDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                // Handle booking submission
                setBookingDialogOpen(false)
                // Show success message or redirect
              }}
            >
              Confirm Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
