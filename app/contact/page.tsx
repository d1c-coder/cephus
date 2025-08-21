"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock, ArrowLeft, Users, Award, CreditCard } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl mb-6">Get in Touch</h1>
          <p className="font-sans text-lg opacity-90 max-w-2xl leading-relaxed">
            Ready to bring innovative engineering workshops to your school or organization? Let's start the
            conversation.
          </p>
        </div>
      </header>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="font-heading font-bold text-2xl mb-2">Send us a Message</CardTitle>
                <p className="font-sans text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="font-sans font-medium">
                        First Name
                      </Label>
                      <Input id="firstName" placeholder="Enter your first name" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="font-sans font-medium">
                        Last Name
                      </Label>
                      <Input id="lastName" placeholder="Enter your last name" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-sans font-medium">
                      Email
                    </Label>
                    <Input id="email" type="email" placeholder="Enter your email" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="organization" className="font-sans font-medium">
                      School/Organization
                    </Label>
                    <Input id="organization" placeholder="Enter your school or organization name" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="font-sans font-medium">
                      Phone Number
                    </Label>
                    <Input id="phone" placeholder="Enter your phone number" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="message" className="font-sans font-medium">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your workshop needs, number of students, preferred dates, etc."
                      className="mt-1 min-h-[120px]"
                    />
                  </div>

                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="p-6">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="font-heading font-bold text-xl mb-4">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="px-0 pb-0 space-y-4">
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-orange-500 mt-1" />
                    <div>
                      <p className="font-sans font-medium">Phone</p>
                      <p className="font-sans text-muted-foreground">+234 (0) 7088275681</p>
                      <p className="font-sans text-sm text-muted-foreground">WhatsApp available</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-orange-500 mt-1" />
                    <div>
                      <p className="font-sans font-medium">Email</p>
                      <p className="font-sans text-muted-foreground">cephusoj@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-orange-500 mt-1" />
                    <div>
                      <p className="font-sans font-medium">Address</p>
                      <p className="font-sans text-muted-foreground">
                        19A Kinvic Close, Oxley Estate
                        <br />
                        Eko-Akete, Abijo, Lekki Epe-Expressway
                        <br />
                        Lagos State, Nigeria
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-orange-500 mt-1" />
                    <div>
                      <p className="font-sans font-medium">Business Hours</p>
                      <p className="font-sans text-muted-foreground">
                        Monday - Friday: 9:00 AM - 6:00 PM
                        <br />
                        Saturday: 10:00 AM - 4:00 PM
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="font-heading font-bold text-xl mb-4">Quick Response</CardTitle>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <p className="font-sans text-muted-foreground mb-4">
                    Need immediate assistance? We typically respond to inquiries within 2-4 hours during business hours.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full border-orange-500 text-orange-500 hover:bg-orange-50 bg-transparent"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now: +234 7088275681
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Details */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-3xl sm:text-4xl mb-6">
              Registration & <span className="text-orange-500">Certification</span>
            </h2>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about registering for our workshops and earning your certification.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Registration Methods */}
            <Card className="p-6">
              <CardHeader className="px-0 pt-0">
                <div className="flex items-center space-x-2 mb-4">
                  <Users className="h-6 w-6 text-orange-500" />
                  <CardTitle className="font-heading font-bold text-xl">4 Ways to Register</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <ul className="space-y-3 font-sans text-sm">
                  <li className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-orange-500" />
                    <span>Tel: +234 (0) 7088275681</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-orange-500" />
                    <span>Mobile: +234 (0) 7088275681 (WhatsApp)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-orange-500" />
                    <span>Email: cephusoj@gmail.com</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    <span>Website: www.cephustech.com</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Certification */}
            <Card className="p-6">
              <CardHeader className="px-0 pt-0">
                <div className="flex items-center space-x-2 mb-4">
                  <Award className="h-6 w-6 text-orange-500" />
                  <CardTitle className="font-heading font-bold text-xl">Certification</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <p className="font-sans text-muted-foreground mb-4">
                  Successful participants will receive a <strong>Certificate of Completion</strong> upon finishing the
                  entire workshop program.
                </p>
                <p className="font-sans text-sm text-muted-foreground">
                  Certificates include applicable Continuing Professional Education Units/Hours and are awarded only to
                  delegates who complete the full seminar.
                </p>
              </CardContent>
            </Card>

            {/* Payment Options */}
            <Card className="p-6">
              <CardHeader className="px-0 pt-0">
                <div className="flex items-center space-x-2 mb-4">
                  <CreditCard className="h-6 w-6 text-orange-500" />
                  <CardTitle className="font-heading font-bold text-xl">Payment Options</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <ul className="space-y-2 font-sans text-sm text-muted-foreground">
                  <li>• Bank Transfer</li>
                  <li>• PayPal</li>
                  <li>• Cash payments</li>
                  <li>• Company invoicing available</li>
                </ul>
                <p className="font-sans text-xs text-muted-foreground mt-4">
                  All fees must be paid in full 14 days prior to course start. Course includes documentation and
                  training materials.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Terms and Conditions */}
          <Card className="mt-12 p-8">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="font-heading font-bold text-2xl mb-4">Terms and Conditions</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="grid md:grid-cols-2 gap-8 font-sans text-sm text-muted-foreground">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Fees & Payment</h4>
                  <p className="mb-4">
                    All course fees/invoices must be paid in full no later than 14 days prior to the start of the
                    course. Your course is NOT confirmed until payment has been received. Each fee is inclusive of
                    documentation and training courseware used during the entire seminar.
                  </p>

                  <h4 className="font-semibold text-foreground mb-2">Cancellation & Substitution</h4>
                  <p>
                    Request for seminar cancellation must be made in writing & received 8 days prior to the seminar
                    date. A ₦50,000.00 processing fee will be charged per delegate for each cancellation. Thereafter, we
                    regret that we are unable to refund any fees due, although in such cases we would be happy to
                    welcome a colleague who would substitute for you.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Course Changes</h4>
                  <p className="mb-4">
                    CephusTech reserves the right to cancel or amend a course without penalty or compensation; we will
                    provide you with 14 days written notice. Where possible, we will offer you an alternative
                    course/date/location, should the alternatives not be satisfactory you will be entitled to a full
                    refund.
                  </p>

                  <h4 className="font-semibold text-foreground mb-2">Force Majeure</h4>
                  <p>
                    Any circumstances beyond the control of the Company may necessitate postponement, change of seminar
                    venue or substitution of assigned Instructor. The Company reserves the right to exercise this clause
                    and implement such amendments.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
