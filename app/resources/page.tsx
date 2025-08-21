"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Video, BookOpen, Wrench, Users, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { BrochureModal } from "@/components/brochure-modal"

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl mb-6">Educational Resources</h1>
          <p className="font-sans text-lg opacity-90 max-w-2xl leading-relaxed">
            Comprehensive materials to support your engineering education journey and enhance workshop experiences.
          </p>
          <div className="mt-8">
            <BrochureModal />
          </div>
        </div>
      </header>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="mb-12 bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h3 className="font-heading font-bold text-2xl mb-2">
                    Electrical Installation Certification Program
                  </h3>
                  <p className="font-sans text-muted-foreground mb-4 max-w-2xl">
                    Download our comprehensive brochure for the 90-day Electrical Installation, Wiring and Maintenance
                    Certification program. Perfect for secondary schools and technical institutions.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-orange-500 text-white">90 Days</Badge>
                    <Badge variant="outline" className="border-orange-500 text-orange-700">
                      Certification
                    </Badge>
                    <Badge variant="outline" className="border-orange-500 text-orange-700">
                      Hands-on Training
                    </Badge>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <BrochureModal />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Curriculum Guides */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <FileText className="h-8 w-8 text-orange-500" />
                  <Badge variant="secondary">Free</Badge>
                </div>
                <CardTitle className="font-heading font-bold text-xl">Curriculum Guides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-muted-foreground mb-4 leading-relaxed">
                  Comprehensive lesson plans and curriculum guides aligned with STEM standards for grades 6-12.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• Robotics Curriculum (Grades 6-8)</li>
                  <li>• Engineering Design Process Guide</li>
                  <li>• 3D Printing Lesson Plans</li>
                  <li>• Renewable Energy Activities</li>
                </ul>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <Download className="mr-2 h-4 w-4" />
                  Download Guides
                </Button>
              </CardContent>
            </Card>

            {/* Video Library */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Video className="h-8 w-8 text-orange-500" />
                  <Badge variant="secondary">Premium</Badge>
                </div>
                <CardTitle className="font-heading font-bold text-xl">Video Library</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-muted-foreground mb-4 leading-relaxed">
                  Access our extensive collection of instructional videos and workshop recordings.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• 50+ Workshop Recordings</li>
                  <li>• Step-by-step Tutorials</li>
                  <li>• Expert Interviews</li>
                  <li>• Student Project Showcases</li>
                </ul>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <Video className="mr-2 h-4 w-4" />
                  Access Videos
                </Button>
              </CardContent>
            </Card>

            {/* Teacher Training */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-8 w-8 text-orange-500" />
                  <Badge className="bg-orange-100 text-orange-800">Popular</Badge>
                </div>
                <CardTitle className="font-heading font-bold text-xl">Teacher Training</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-muted-foreground mb-4 leading-relaxed">
                  Professional development programs to help educators deliver engaging STEM experiences.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• Online Certification Courses</li>
                  <li>• Workshop Facilitation Training</li>
                  <li>• Equipment Usage Guides</li>
                  <li>• Ongoing Support Community</li>
                </ul>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Start Training
                </Button>
              </CardContent>
            </Card>

            {/* Equipment Rental */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Wrench className="h-8 w-8 text-orange-500" />
                  <Badge variant="outline">On Request</Badge>
                </div>
                <CardTitle className="font-heading font-bold text-xl">Equipment Rental</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-muted-foreground mb-4 leading-relaxed">
                  Rent professional-grade equipment and tools for your engineering workshops and projects.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• 3D Printers & Filaments</li>
                  <li>• Robotics Kits & Components</li>
                  <li>• Electronics & Circuit Boards</li>
                  <li>• Measurement & Testing Tools</li>
                </ul>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <Wrench className="mr-2 h-4 w-4" />
                  Request Quote
                </Button>
              </CardContent>
            </Card>

            {/* Project Templates */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <FileText className="h-8 w-8 text-orange-500" />
                  <Badge variant="secondary">Free</Badge>
                </div>
                <CardTitle className="font-heading font-bold text-xl">Project Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-muted-foreground mb-4 leading-relaxed">
                  Ready-to-use project templates and worksheets for hands-on engineering activities.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• Bridge Design Challenges</li>
                  <li>• Robot Programming Worksheets</li>
                  <li>• 3D Design Templates</li>
                  <li>• Engineering Journal Pages</li>
                </ul>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <Download className="mr-2 h-4 w-4" />
                  Get Templates
                </Button>
              </CardContent>
            </Card>

            {/* Assessment Tools */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="h-8 w-8 text-orange-500" />
                  <Badge variant="secondary">Free</Badge>
                </div>
                <CardTitle className="font-heading font-bold text-xl">Assessment Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-muted-foreground mb-4 leading-relaxed">
                  Evaluation rubrics and assessment tools to measure student learning and engagement.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li>• Project Evaluation Rubrics</li>
                  <li>• Skills Assessment Checklists</li>
                  <li>• Student Reflection Forms</li>
                  <li>• Progress Tracking Sheets</li>
                </ul>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <Download className="mr-2 h-4 w-4" />
                  Download Tools
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-black text-3xl sm:text-4xl mb-6">Need Custom Resources?</h2>
          <p className="font-sans text-lg text-muted-foreground mb-8 leading-relaxed">
            We can create customized educational materials tailored to your specific curriculum needs and learning
            objectives.
          </p>
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3">
            Contact Our Team
          </Button>
        </div>
      </section>
    </div>
  )
}
