"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Users, Award, Lightbulb, Cog, Zap, ArrowRight, Menu, X } from "lucide-react"
import Link from "next/link"
import { BrochureModal } from "@/components/brochure-modal"

export default function EngineeringWorkshopPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isBrochureOpen, setIsBrochureOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll(".scroll-reveal")
      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top
        const elementVisible = 150

        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add("revealed")
        }
      })

      // Parallax effect for hero background
      const hero = document.querySelector(".parallax-bg")
      if (hero) {
        const scrolled = window.pageYOffset
        const rate = scrolled * -0.5
        ;(hero as HTMLElement).style.transform = `translateY(${rate}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Cog className="h-8 w-8 text-orange-500" />
              <Link href="/" className="font-heading font-black text-xl">
                {"CephusTech"}
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#workshops" className="font-sans text-sm font-medium hover:text-orange-500 transition-colors">
                Workshops
              </Link>
              <Link href="/resources" className="font-sans text-sm font-medium hover:text-orange-500 transition-colors">
                Resources
              </Link>
              <Link href="/about" className="font-sans text-sm font-medium hover:text-orange-500 transition-colors">
                About
              </Link>
              <Link href="/contact" className="font-sans text-sm font-medium hover:text-orange-500 transition-colors">
                Contact
              </Link>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">Join Our Workshops</Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="#workshops" className="block px-3 py-2 text-base font-medium hover:text-orange-500">
                Workshops
              </Link>
              <Link href="/resources" className="block px-3 py-2 text-base font-medium hover:text-orange-500">
                Resources
              </Link>
              <Link href="/about" className="block px-3 py-2 text-base font-medium hover:text-orange-500">
                About
              </Link>
              <Link href="/contact" className="block px-3 py-2 text-base font-medium hover:text-orange-500">
                Contact
              </Link>
              <div className="px-3 py-2">
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">Join Our Workshops</Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{
            backgroundImage: `url('/modern-robotics-workshop.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/70" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in-up">
            <Badge className="mb-6 bg-orange-100 text-orange-800 border-orange-200">Empowering Future Innovators</Badge>
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-7xl mb-6 leading-tight">
              Ignite Curiosity Through <span className="text-orange-500">Engineering</span>
            </h1>
            <p className="font-sans text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Explore, engage, and empower future innovators with hands-on engineering workshops designed for schools
              and organizations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3">
                Join Our Workshops
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Schools Served", icon: Users },
              { number: "10K+", label: "Students Engaged", icon: Lightbulb },
              { number: "50+", label: "Workshop Programs", icon: Cog },
              { number: "95%", label: "Satisfaction Rate", icon: Award },
            ].map((stat, index) => (
              <div key={index} className="text-center scroll-reveal">
                <stat.icon className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                <div className="font-heading font-black text-3xl text-foreground mb-1">{stat.number}</div>
                <div className="font-sans text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section id="workshops" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl mb-6">
              See Engineering in <span className="text-orange-500">Action</span>
            </h2>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the possibilities through our immersive workshop experiences that bring engineering concepts to
              life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Robotics Workshop",
                description: "Students build and program autonomous robots",
                duration: "2 hours",
                level: "Beginner",
                image: "/engineering-workshop-robots.png",
              },
              {
                title: "3D Design & Printing",
                description: "Create and manufacture custom engineering solutions",
                duration: "3 hours",
                level: "Intermediate",
                image: "/3d-printing-workshop.png",
              },
              {
                title: "Renewable Energy",
                description: "Explore sustainable engineering through solar and wind projects",
                duration: "2.5 hours",
                level: "All Levels",
                image: "/renewable-energy-workshop.png",
              },
              {
                title: "Bridge Engineering",
                description: "Design and test structural engineering principles",
                duration: "2 hours",
                level: "Beginner",
                image: "/placeholder-1go46.png",
              },
              {
                title: "Electronics & Circuits",
                description: "Hands-on experience with electrical engineering basics",
                duration: "2.5 hours",
                level: "Intermediate",
                image: "/placeholder-i9xm8.png",
              },
              {
                title: "Aerospace Engineering",
                description: "Build and launch model rockets and aircraft",
                duration: "3 hours",
                level: "Advanced",
                image: "/placeholder-83r5i.png",
              },
            ].map((workshop, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 scroll-reveal overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={workshop.image || "/placeholder.svg"}
                    alt={workshop.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button size="sm" className="bg-white text-black hover:bg-gray-100">
                      <Play className="mr-2 h-4 w-4" />
                      Watch Preview
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {workshop.level}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {workshop.duration}
                    </Badge>
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">{workshop.title}</h3>
                  <p className="font-sans text-muted-foreground text-sm leading-relaxed">{workshop.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl mb-6">
              Why Choose Our <span className="text-orange-500">Workshops</span>
            </h2>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
              Empower your students with hands-on learning experiences that inspire the next generation of engineers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Lightbulb,
                title: "Hands-On Learning",
                description:
                  "Students learn by doing, building real projects that demonstrate engineering principles in action.",
              },
              {
                icon: Users,
                title: "Expert Instructors",
                description:
                  "Our team of professional engineers and educators bring real-world experience to every workshop.",
              },
              {
                icon: Cog,
                title: "Modern Equipment",
                description:
                  "Access to cutting-edge tools and technology including 3D printers, robotics kits, and more.",
              },
              {
                icon: Award,
                title: "Curriculum Aligned",
                description:
                  "All workshops are designed to complement STEM curriculum standards and learning objectives.",
              },
              {
                icon: Zap,
                title: "Flexible Scheduling",
                description:
                  "We work with your schedule to provide workshops that fit your academic calendar and needs.",
              },
              {
                icon: ArrowRight,
                title: "Ongoing Support",
                description:
                  "Comprehensive resources and follow-up materials to continue learning beyond the workshop.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="text-center p-8 hover:shadow-lg transition-shadow duration-300 scroll-reveal"
              >
                <feature.icon className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">{feature.title}</h3>
                <p className="font-sans text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-reveal">
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl mb-6">
            Ready to Inspire Your Students?
          </h2>
          <p className="font-sans text-lg mb-8 opacity-90 leading-relaxed">
            Join hundreds of schools and organizations that have transformed their STEM education with our engaging
            engineering workshops.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 py-3">
              Schedule a Workshop
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 font-semibold px-8 py-3 bg-transparent"
              onClick={() => setIsBrochureOpen(true)}
            >
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      {/* Brochure Modal */}
      <BrochureModal isOpen={isBrochureOpen} onClose={() => setIsBrochureOpen(false)} />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Cog className="h-8 w-8 text-orange-400" />
                <span className="font-heading font-black text-xl">{"CephusTech"}</span>
              </div>
              <p className="font-sans text-gray-400 text-sm leading-relaxed">
                Empowering the next generation of engineers through hands-on learning experiences.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-bold text-lg mb-4">Workshops</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Robotics
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    3D Design
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Renewable Energy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Electronics
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-lg mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Curriculum Guides
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Video Library
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Teacher Training
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Equipment Rental
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-lg mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+2347088275681</li>
                <li>cephustech@gmail.com</li>
                <li>19A Kinvic Close,Oxley Estate,Eko-Akete,Abijo,Lekki Epe-Expessway ,lagos State.</li>
                <li>Lagos,Nigeria</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="font-sans text-gray-400 text-sm">
              © 2025 CephusTech. All rights reserved. Inspiring innovation through education.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
