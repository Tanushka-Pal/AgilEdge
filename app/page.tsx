"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, BarChart3, Users, Target, TrendingUp, Zap, CheckCircle, Shield } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Header */}
      <header className="glass-header relative z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center animate-glow">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gradient">AgilEdge</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="hover:bg-white/20 text-black dark:text-white">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="btn-primary">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge className="status-info mb-6 px-4 py-2 text-sm font-medium">
              🚀 Welcome to the Future of Agile Management
            </Badge>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="text-gradient">Transform Your</span>
              <br />
              <span className="text-black dark:text-white">Agile Journey</span>
            </h1>
            <p className="text-xl md:text-2xl text-black dark:text-white opacity-80 mb-12 leading-relaxed">
              Experience the power of AI-driven insights, real-time collaboration, and intelligent sprint planning in
              one beautiful, glassmorphic interface.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/register">
                <Button size="lg" className="btn-primary text-lg px-8 py-4">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="glass border-gradient text-lg px-8 py-4 bg-transparent">
                  Watch Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Powerful Features</h2>
            <p className="text-xl text-black dark:text-white opacity-80 max-w-2xl mx-auto">
              Everything you need to manage agile teams with AI-powered insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart3,
                title: "AI-Powered Analytics",
                description:
                  "Get intelligent insights into team performance, sprint velocity, and burnout prediction with advanced AI algorithms.",
                color: "from-red-500 to-red-700",
              },
              {
                icon: Users,
                title: "Smart Team Management",
                description:
                  "Manage teams efficiently with role-based dashboards, real-time collaboration, and automated task distribution.",
                color: "from-yellow-500 to-yellow-700",
              },
              {
                icon: Target,
                title: "OKR Alignment",
                description:
                  "Align your sprints with company objectives using our intelligent OKR tracking and goal management system.",
                color: "from-red-600 to-yellow-600",
              },
              {
                icon: TrendingUp,
                title: "Performance Tracking",
                description:
                  "Monitor individual and team performance with beautiful visualizations and predictive analytics.",
                color: "from-black to-red-600",
              },
              {
                icon: CheckCircle,
                title: "Sprint Planning",
                description:
                  "Plan sprints intelligently with AI-assisted story point estimation and capacity planning.",
                color: "from-yellow-600 to-red-600",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description:
                  "Bank-level security with role-based access control, audit logs, and compliance reporting.",
                color: "from-red-700 to-black",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="glass-card hover:scale-105 transition-all duration-300 animate-float"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 animate-glow`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-black dark:text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-black dark:text-white opacity-80">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <div className="glass-card p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-12">Trusted by Agile Teams Worldwide</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: "10K+", label: "Active Teams" },
                { number: "500K+", label: "Tasks Completed" },
                { number: "99.9%", label: "Uptime" },
                { number: "4.9/5", label: "User Rating" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.number}</div>
                  <div className="text-black dark:text-white opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="glass-card p-12 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
              Ready to Transform Your Agile Process?
            </h2>
            <p className="text-xl text-black dark:text-white opacity-80 mb-8">
              Join thousands of teams already using AgilEdge to deliver better software faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="btn-primary text-lg px-8 py-4">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="glass border-gradient text-lg px-8 py-4 bg-transparent">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-header relative z-10 mt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">AgilEdge</span>
            </div>
            <div className="text-black dark:text-white opacity-60">© 2024 AgilEdge. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
