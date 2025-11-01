"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Zap, ArrowRight, Eye, EyeOff, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { toast } from "sonner"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    company: "",
    agreeToTerms: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { register } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match!")
      return
    }
    if (!formData.agreeToTerms) {
      toast.error("Please agree to the terms and conditions")
      return
    }
    setIsLoading(true)

    try {
      const success = await register(
        formData.email,
        formData.password,
        formData.role as "AGILE_MASTER" | "EMPLOYEE"
      )
      
      if (success) {
        toast.success("Account created successfully!")
        router.push("/dashboard")
      } else {
        toast.error("Failed to create account. Please try again.")
      }
    } catch (error) {
      toast.error("An error occurred during registration")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/4 left-1/4 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center animate-glow">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-gradient">AgilEdge</span>
          </Link>
        </div>

        <Card className="glass-card animate-float">
          <CardHeader className="text-center">
            <Badge className="status-success mb-4 mx-auto px-4 py-2">🚀 Join the Revolution</Badge>
            <CardTitle className="text-2xl font-bold text-gradient">Create Your Account</CardTitle>
            <CardDescription className="text-black dark:text-white opacity-80">
              Start your journey with AI-powered agile management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-black dark:text-white font-medium">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                  className="glass border-gradient focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-black dark:text-white font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="glass border-gradient focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-black dark:text-white font-medium">
                  Company
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Enter your company name"
                  value={formData.company}
                  onChange={(e) => handleInputChange("company", e.target.value)}
                  required
                  className="glass border-gradient focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role" className="text-black dark:text-white font-medium">
                  Role
                </Label>
                <Select onValueChange={(value) => handleInputChange("role", value)}>
                  <SelectTrigger className="glass border-gradient focus:ring-2 focus:ring-red-500">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent className="glass border-gradient">
                    <SelectItem value="AGILE_MASTER">Agile Master / Scrum Master</SelectItem>
                    <SelectItem value="EMPLOYEE">Team Member / Developer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-black dark:text-white font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                    className="glass border-gradient focus:ring-2 focus:ring-red-500 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-black dark:text-white opacity-60" />
                    ) : (
                      <Eye className="h-4 w-4 text-black dark:text-white opacity-60" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-black dark:text-white font-medium">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    required
                    className="glass border-gradient focus:ring-2 focus:ring-red-500 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-black dark:text-white opacity-60" />
                    ) : (
                      <Eye className="h-4 w-4 text-black dark:text-white opacity-60" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                  className="border-red-500 data-[state=checked]:bg-red-500"
                />
                <Label htmlFor="terms" className="text-sm text-black dark:text-white opacity-80">
                  I agree to the{" "}
                  <Link href="/terms" className="text-red-600 hover:text-red-700 font-medium">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-red-600 hover:text-red-700 font-medium">
                    Privacy Policy
                  </Link>
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full btn-primary text-lg py-3"
                disabled={isLoading || !formData.agreeToTerms}
              >
                {isLoading ? (
                  "Creating Account..."
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-black dark:text-white opacity-80">
                Already have an account?{" "}
                <Link href="/login" className="text-red-600 hover:text-red-700 font-medium">
                  Sign in here
                </Link>
              </p>
            </div>

            {/* Features Preview */}
            <div className="mt-6 p-4 glass rounded-lg">
              <p className="text-sm font-medium text-black dark:text-white mb-3">What you'll get:</p>
              <div className="space-y-2">
                {[
                  "AI-powered sprint planning",
                  "Real-time team analytics",
                  "Burnout prediction & prevention",
                  "Intelligent task distribution",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-black dark:text-white opacity-80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
