"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Award, Target, Heart, ArrowLeft, Lightbulb, Cog, Zap } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl mb-6">About CephusTech</h1>
          <p className="font-sans text-lg opacity-90 max-w-2xl leading-relaxed">
            Empowering the next generation of engineers through innovative, hands-on learning experiences that inspire
            creativity and problem-solving.
          </p>
        </div>
      </header>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-black text-3xl sm:text-4xl mb-6">
                Our <span className="text-orange-500">Mission</span>
              </h2>
              <p className="font-sans text-lg text-muted-foreground mb-6 leading-relaxed">
                To bridge the gap between theoretical knowledge and practical application by providing immersive
                engineering workshops that ignite curiosity, foster innovation, and prepare students for the challenges
                of tomorrow.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-orange-500" />
                  <span className="font-sans text-sm font-medium">Innovation-Focused</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-orange-500" />
                  <span className="font-sans text-sm font-medium">Student-Centered</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/modern-robotics-workshop.png"
                alt="Students working on robotics project"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-4 rounded-lg">
                <div className="font-heading font-black text-2xl">500+</div>
                <div className="font-sans text-sm">Schools Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-3xl sm:text-4xl mb-6">
              Our <span className="text-orange-500">Values</span>
            </h2>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do in our mission to transform engineering education.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Lightbulb,
                title: "Innovation",
                description:
                  "We constantly evolve our methods and materials to stay at the forefront of engineering education, incorporating the latest technologies and pedagogical approaches.",
              },
              {
                icon: Users,
                title: "Collaboration",
                description:
                  "We believe in the power of teamwork, fostering environments where students, educators, and industry professionals work together to solve real-world challenges.",
              },
              {
                icon: Award,
                title: "Excellence",
                description:
                  "We maintain the highest standards in our workshops, materials, and instruction, ensuring every participant receives a world-class learning experience.",
              },
              {
                icon: Heart,
                title: "Accessibility",
                description:
                  "We're committed to making quality engineering education accessible to all students, regardless of their background or school's resources.",
              },
              {
                icon: Zap,
                title: "Impact",
                description:
                  "We measure our success by the lasting impact we have on students' lives, inspiring them to pursue STEM careers and become tomorrow's innovators.",
              },
              {
                icon: Cog,
                title: "Authenticity",
                description:
                  "Our workshops reflect real-world engineering practices, giving students genuine insights into what it means to be a professional engineer.",
              },
            ].map((value, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-lg transition-shadow duration-300">
                <value.icon className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">{value.title}</h3>
                <p className="font-sans text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-3xl sm:text-4xl mb-6">
              Meet Our <span className="text-orange-500">Team</span>
            </h2>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
              Our diverse team of engineers, educators, and innovators brings decades of combined experience to every
              workshop.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Johnson",
                role: "Founder & Lead Engineer",
                expertise: "Robotics & AI",
                image: "/professional-woman-engineer.png",
              },
              {
                name: "Michael Chen",
                role: "Workshop Director",
                expertise: "3D Design & Manufacturing",
                image: "/professional-engineer.png",
              },
              {
                name: "Emily Rodriguez",
                role: "Education Specialist",
                expertise: "Curriculum Development",
                image: "/professional-woman-educator.png",
              },
            ].map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-heading font-bold text-xl mb-2">{member.name}</h3>
                  <p className="font-sans text-orange-500 font-medium mb-2">{member.role}</p>
                  <Badge variant="secondary" className="text-xs">
                    {member.expertise}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-black text-3xl sm:text-4xl mb-6">Our Impact in Numbers</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Schools Served" },
              { number: "10,000+", label: "Students Engaged" },
              { number: "50+", label: "Workshop Programs" },
              { number: "95%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading font-black text-4xl mb-2">{stat.number}</div>
                <div className="font-sans text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-black text-3xl sm:text-4xl mb-6">Ready to Transform Your STEM Program?</h2>
          <p className="font-sans text-lg text-muted-foreground mb-8 leading-relaxed">
            Join the hundreds of schools and organizations that have already discovered the power of hands-on
            engineering education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3">
              Schedule a Workshop
            </Button>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="font-semibold px-8 py-3 bg-transparent">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
