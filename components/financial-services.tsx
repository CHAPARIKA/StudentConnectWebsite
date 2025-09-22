"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  CreditCard,
  TrendingUp,
  DollarSign,
  PiggyBank,
  AlertCircle,
  CheckCircle,
  Clock,
  Calculator,
  Wallet,
  Building2,
  FileText,
  Calendar,
  Target,
} from "lucide-react"
import type { Student, FinancialInstitution, LoanProduct, Transaction } from "@/lib/database"

interface LoanApplication {
  id: string
  studentId: string
  loanProductId: string
  institutionId: string
  amount: number
  purpose: string
  status: "pending" | "approved" | "rejected" | "disbursed"
  appliedAt: Date
  monthlyPayment?: number
  totalPayment?: number
}

export function FinancialServices() {
  const [student, setStudent] = useState<Student | null>(null)
  const [institutions, setInstitutions] = useState<FinancialInstitution[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loanApplications, setLoanApplications] = useState<LoanApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedLoanProduct, setSelectedLoanProduct] = useState<LoanProduct | null>(null)
  const [loanDialogOpen, setLoanDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Mock loan applications
  const mockLoanApplications: LoanApplication[] = [
    {
      id: "1",
      studentId: "1",
      loanProductId: "1",
      institutionId: "1",
      amount: 500,
      purpose: "Emergency medical expenses",
      status: "approved",
      appliedAt: new Date("2024-03-01"),
      monthlyPayment: 87.5,
      totalPayment: 525,
    },
    {
      id: "2",
      studentId: "1",
      loanProductId: "2",
      institutionId: "1",
      amount: 1500,
      purpose: "Tuition fee payment",
      status: "pending",
      appliedAt: new Date("2024-03-15"),
    },
  ]

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch student data
        const studentRes = await fetch("/api/students/1")
        const studentData = await studentRes.json()
        setStudent(studentData)

        // Fetch financial institutions
        const institutionsRes = await fetch("/api/financial")
        const institutionsData = await institutionsRes.json()
        setInstitutions(institutionsData)

        // Fetch transactions
        const transactionsRes = await fetch("/api/students/1/transactions")
        const transactionsData = await transactionsRes.json()
        setTransactions(transactionsData)

        // Set mock loan applications
        setLoanApplications(mockLoanApplications)

        setLoading(false)
      } catch (error) {
        console.error("Error fetching financial data:", error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const calculateLoanPayment = (amount: number, rate: number, termMonths: number) => {
    const monthlyRate = rate / 100 / 12
    const monthlyPayment =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1)
    return {
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      totalPayment: Math.round(monthlyPayment * termMonths * 100) / 100,
    }
  }

  const getCreditScoreColor = (score: number) => {
    if (score >= 750) return "text-green-500"
    if (score >= 700) return "text-blue-500"
    if (score >= 650) return "text-yellow-500"
    return "text-red-500"
  }

  const getCreditScoreLabel = (score: number) => {
    if (score >= 750) return "Excellent"
    if (score >= 700) return "Good"
    if (score >= 650) return "Fair"
    return "Poor"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading financial services...</p>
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
            <div className="flex items-center gap-2">
              <CreditCard className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-balance">Financial Services</h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary">Credit Score: {student.creditScore}</Badge>
              <Badge variant="outline">Wallet: ${student.walletBalance.toFixed(2)}</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Financial Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Credit Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getCreditScoreColor(student.creditScore)}`}>
                {student.creditScore}
              </div>
              <p className="text-xs text-muted-foreground">{getCreditScoreLabel(student.creditScore)} Credit</p>
              <Progress value={(student.creditScore / 850) * 100} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Wallet Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${student.walletBalance.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Available funds</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loanApplications.filter((app) => app.status === "approved" || app.status === "disbursed").length}
              </div>
              <p className="text-xs text-muted-foreground">Current loans</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Payments</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                $
                {loanApplications
                  .filter((app) => app.status === "approved" || app.status === "disbursed")
                  .reduce((sum, app) => sum + (app.monthlyPayment || 0), 0)
                  .toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">Due monthly</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="loans">Loan Products</TabsTrigger>
            <TabsTrigger value="applications">My Applications</TabsTrigger>
            <TabsTrigger value="credit">Credit Score</TabsTrigger>
            <TabsTrigger value="wallet">Wallet</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Recent Financial Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transactions.slice(0, 5).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            {transaction.type === "loan_payment" ? (
                              <CreditCard className="h-4 w-4" />
                            ) : transaction.type === "wallet_topup" ? (
                              <PiggyBank className="h-4 w-4" />
                            ) : (
                              <DollarSign className="h-4 w-4" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{transaction.description}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(transaction.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-sm">
                            {transaction.type === "wallet_topup" ? "+" : "-"}${transaction.amount.toFixed(2)}
                          </p>
                          <Badge
                            variant={transaction.status === "completed" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Credit Score Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Credit Score Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <div className={`text-4xl font-bold ${getCreditScoreColor(student.creditScore)}`}>
                        {student.creditScore}
                      </div>
                      <p className="text-sm text-muted-foreground">{getCreditScoreLabel(student.creditScore)}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Payment History</span>
                        <div className="flex items-center gap-2">
                          <Progress value={95} className="w-20" />
                          <span className="text-sm font-medium">95%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Credit Utilization</span>
                        <div className="flex items-center gap-2">
                          <Progress value={23} className="w-20" />
                          <span className="text-sm font-medium">23%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Credit History Length</span>
                        <div className="flex items-center gap-2">
                          <Progress value={60} className="w-20" />
                          <span className="text-sm font-medium">2 years</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Credit Mix</span>
                        <div className="flex items-center gap-2">
                          <Progress value={80} className="w-20" />
                          <span className="text-sm font-medium">Good</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="loans" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {institutions.map((institution) =>
                institution.loanProducts.map((product) => (
                  <Card key={product.id} className="relative">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{product.name}</CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <Building2 className="h-4 w-4" />
                            {institution.name}
                          </CardDescription>
                        </div>
                        <Badge variant="outline">{product.interestRate}% APR</Badge>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Max Amount:</span>
                            <p className="font-medium">${product.maxAmount}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Term:</span>
                            <p className="font-medium">{product.termMonths} months</p>
                          </div>
                        </div>

                        <div>
                          <span className="text-sm text-muted-foreground">Requirements:</span>
                          <ul className="mt-1 space-y-1">
                            {product.requirements.map((req, index) => (
                              <li key={index} className="text-xs flex items-center gap-1">
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border border-border rounded-lg p-3 bg-muted/50">
                          <div className="text-sm space-y-1">
                            <div className="flex justify-between">
                              <span>Est. Monthly Payment:</span>
                              <span className="font-medium">
                                $
                                {
                                  calculateLoanPayment(product.maxAmount, product.interestRate, product.termMonths)
                                    .monthlyPayment
                                }
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Total Repayment:</span>
                              <span className="font-medium">
                                $
                                {
                                  calculateLoanPayment(product.maxAmount, product.interestRate, product.termMonths)
                                    .totalPayment
                                }
                              </span>
                            </div>
                          </div>
                        </div>

                        <Button
                          className="w-full"
                          onClick={() => {
                            setSelectedLoanProduct(product)
                            setLoanDialogOpen(true)
                          }}
                        >
                          Apply Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )),
              )}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            {loanApplications.length > 0 ? (
              <div className="space-y-4">
                {loanApplications.map((application) => {
                  const institution = institutions.find((inst) => inst.id === application.institutionId)
                  const product = institution?.loanProducts.find((prod) => prod.id === application.loanProductId)

                  return (
                    <Card key={application.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-medium text-lg">{product?.name}</h3>
                              <Badge
                                variant={
                                  application.status === "approved"
                                    ? "default"
                                    : application.status === "pending"
                                      ? "secondary"
                                      : application.status === "rejected"
                                        ? "destructive"
                                        : "outline"
                                }
                              >
                                {application.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{institution?.name}</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Amount:</span>
                                <p className="font-medium">${application.amount}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Purpose:</span>
                                <p className="font-medium">{application.purpose}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Applied:</span>
                                <p className="font-medium">{new Date(application.appliedAt).toLocaleDateString()}</p>
                              </div>
                              {application.monthlyPayment && (
                                <div>
                                  <span className="text-muted-foreground">Monthly Payment:</span>
                                  <p className="font-medium">${application.monthlyPayment}</p>
                                </div>
                              )}
                            </div>

                            {application.status === "approved" && (
                              <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                                <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                                  <CheckCircle className="h-4 w-4" />
                                  <span className="text-sm font-medium">Loan Approved!</span>
                                </div>
                                <p className="text-xs text-green-600 dark:text-green-500 mt-1">
                                  Funds will be disbursed to your wallet within 2-3 business days.
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            {application.status === "approved" ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : application.status === "pending" ? (
                              <Clock className="h-5 w-5 text-yellow-500" />
                            ) : application.status === "rejected" ? (
                              <AlertCircle className="h-5 w-5 text-red-500" />
                            ) : null}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No loan applications</h3>
                <p className="text-muted-foreground mb-4">You haven't applied for any loans yet.</p>
                <Button onClick={() => setActiveTab("loans")}>Browse Loan Products</Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="credit" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Credit Score History</CardTitle>
                  <CardDescription>Track your credit score improvement over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <TrendingUp className="h-16 w-16 mx-auto mb-4" />
                      <p>Credit score chart would be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Improve Your Score</CardTitle>
                  <CardDescription>Tips to boost your creditworthiness</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-medium">Make payments on time</h4>
                        <p className="text-sm text-muted-foreground">
                          Payment history is the most important factor in your credit score.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-medium">Keep balances low</h4>
                        <p className="text-sm text-muted-foreground">
                          Try to use less than 30% of your available credit.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-medium">Build credit history</h4>
                        <p className="text-sm text-muted-foreground">
                          Keep older accounts open to maintain a longer credit history.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="wallet" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wallet className="h-5 w-5" />
                    Wallet Balance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold mb-2">${student.walletBalance.toFixed(2)}</div>
                    <p className="text-sm text-muted-foreground">Available Balance</p>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full">
                      <PiggyBank className="h-4 w-4 mr-2" />
                      Top Up Wallet
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <FileText className="h-4 w-4 mr-2" />
                      Transaction History
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Calculator className="h-4 w-4 mr-2" />
                      Loan Calculator
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <FileText className="h-4 w-4 mr-2" />
                      Financial Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Credit Monitoring
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Loan Application Dialog */}
      <Dialog open={loanDialogOpen} onOpenChange={setLoanDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Apply for {selectedLoanProduct?.name}</DialogTitle>
            <DialogDescription>Complete your loan application below.</DialogDescription>
          </DialogHeader>

          {selectedLoanProduct && (
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 bg-muted/50">
                <h4 className="font-medium mb-2">Loan Details</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Max Amount:</span>
                    <p className="font-medium">${selectedLoanProduct.maxAmount}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Interest Rate:</span>
                    <p className="font-medium">{selectedLoanProduct.interestRate}% APR</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Term:</span>
                    <p className="font-medium">{selectedLoanProduct.termMonths} months</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Est. Monthly:</span>
                    <p className="font-medium">
                      $
                      {
                        calculateLoanPayment(
                          selectedLoanProduct.maxAmount,
                          selectedLoanProduct.interestRate,
                          selectedLoanProduct.termMonths,
                        ).monthlyPayment
                      }
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="amount">Loan Amount ($)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder={`Up to ${selectedLoanProduct.maxAmount}`}
                    max={selectedLoanProduct.maxAmount}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="purpose">Purpose of Loan</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tuition">Tuition Fees</SelectItem>
                      <SelectItem value="books">Books & Supplies</SelectItem>
                      <SelectItem value="housing">Housing Expenses</SelectItem>
                      <SelectItem value="emergency">Emergency Expenses</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Additional Details</Label>
                  <Textarea id="description" placeholder="Provide more details about your loan purpose..." />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setLoanDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                // Handle loan application submission
                setLoanDialogOpen(false)
                // Show success message
              }}
            >
              Submit Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
