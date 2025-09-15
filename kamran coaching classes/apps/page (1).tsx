"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Code, Palette, Zap, Users, BookOpen, Star } from "lucide-react"

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skillLevel: "",
  })
  const [skillMessage, setSkillMessage] = useState("")

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSkillLevelChange = (value: string) => {
    setFormData((prev) => ({ ...prev, skillLevel: value }))

    // Dynamic skill level messages
    const messages = {
      Professional: "Welcome Professional! Ready to master advanced techniques? 🚀",
      Intermediate: "Welcome Intermediate learner! Let's take your skills to the next level! 💪",
      Beginner: "Welcome Beginner! Perfect place to start your coding journey! 🌟",
      Kritika: "Even Kritika can learn here 💙 - Everyone starts somewhere!",
    }

    setSkillMessage(messages[value as keyof typeof messages] || "")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.skillLevel) {
      alert("Please fill in all fields!")
      return
    }

    // Success message with form data
    alert(
      `Registration Successful! 🎉\n\nName: ${formData.name}\nEmail: ${formData.email}\nSkill Level: ${formData.skillLevel}\n\nWelcome to Kamran's Coaching Class!`,
    )
    console.log("Form submitted:", formData)

    // Reset form
    setFormData({ name: "", email: "", skillLevel: "" })
    setSkillMessage("")
  }

  const courses = [
    {
      title: "HTML Fundamentals",
      description: "Learn the building blocks of web development with HTML structure and semantics.",
      icon: <Code className="h-8 w-8" />,
      topics: ["HTML5 Elements", "Forms & Validation", "Semantic Markup", "Accessibility"],
    },
    {
      title: "CSS Styling",
      description: "Master the art of styling with CSS, from basics to advanced layouts.",
      icon: <Palette className="h-8 w-8" />,
      topics: ["Flexbox & Grid", "Responsive Design", "Animations", "CSS Variables"],
    },
    {
      title: "JavaScript Programming",
      description: "Bring your websites to life with interactive JavaScript functionality.",
      icon: <Zap className="h-8 w-8" />,
      topics: ["ES6+ Features", "DOM Manipulation", "Async Programming", "APIs & Fetch"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary">{"Kamran's Coaching Class"}</h1>
              <p className="text-muted-foreground text-sm md:text-base">Learn Web Development the Easy Way!</p>
            </div>
            <Badge variant="secondary" className="hidden md:flex items-center gap-2">
              <Star className="h-4 w-4" />
              100% Free Courses
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
            Master Web Development with
            <span className="text-primary"> Expert Guidance</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Join thousands of students learning HTML, CSS, and JavaScript through our comprehensive, beginner-friendly
            courses. All completely free!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>5,000+ Happy Students</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              <span>3 Comprehensive Courses</span>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Free Courses</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Comprehensive curriculum designed to take you from beginner to confident web developer
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {course.icon}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      FREE
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                      What You'll Learn:
                    </h4>
                    <ul className="space-y-2">
                      {course.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-center gap-2 text-sm">
                          <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4">
                      <div className="bg-muted rounded-lg p-4 text-center">
                        <p className="text-sm text-muted-foreground italic">Course Image Coming Soon</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Journey Today</h2>
              <p className="text-lg text-muted-foreground text-balance">
                Join our community of learners and get started with your web development journey
              </p>
            </div>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Registration Form</CardTitle>
                <CardDescription className="text-center">
                  Fill out the form below to get started with our free courses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="transition-all duration-200 focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="transition-all duration-200 focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="skillLevel">Current Skill Level</Label>
                    <Select value={formData.skillLevel} onValueChange={handleSkillLevelChange}>
                      <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-accent">
                        <SelectValue placeholder="Select your current skill level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Professional">Professional</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Kritika">Kritika</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Dynamic skill level message */}
                  {skillMessage && (
                    <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                      <p className="text-sm text-accent-foreground font-medium text-center">{skillMessage}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full text-lg py-6 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Start Learning Now 🚀
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-primary mb-2">{"Kamran's Coaching Class"}</h3>
          <p className="text-muted-foreground text-sm mb-4">Empowering the next generation of web developers</p>
          <div className="flex justify-center items-center gap-4 text-sm text-muted-foreground">
            <span>© 2024 All rights reserved</span>
            <span>•</span>
            <span>Made with ❤️ for learners</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
