"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Bell, CalendarDays } from "lucide-react"
import Image from "next/image"

type Step = "landing" | "appointment" | "user-info" | "topics" | "contact" | "confirmation"

interface FormData {
  preferredDate: string
  preferredTime: "morning" | "afternoon" | "evening" | ""
  ageGroup: "18-64" | "turning-65" | "65-plus" | ""
  zipCode: string
  selectedTopics: string[]
  firstName: string
  lastName: string
  phoneNumber: string
  emailAddress: string
}

export default function InsuranceConsultationForm() {
  const [currentStep, setCurrentStep] = useState<Step>("landing")
  const [formData, setFormData] = useState<FormData>({
    preferredDate: "",
    preferredTime: "",
    ageGroup: "",
    zipCode: "",
    selectedTopics: [],
    firstName: "",
    lastName: "",
    phoneNumber: "",
    emailAddress: "",
  })

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const toggleTopic = (topic: string) => {
    const newTopics = formData.selectedTopics.includes(topic)
      ? formData.selectedTopics.filter((t) => t !== topic)
      : [...formData.selectedTopics, topic]
    updateFormData({ selectedTopics: newTopics })
  }

  const getProgressSteps = () => {
    const steps = [
      { key: "appointment", label: "YOUR APPOINTMENT", active: ["appointment"].includes(currentStep) },
      { key: "user-info", label: "YOU", active: ["user-info", "topics"].includes(currentStep) },
      { key: "contact", label: "YOUR NEEDS", active: ["contact"].includes(currentStep) },
    ]
    return steps
  }

  if (currentStep === "landing") {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Avatar%20profile%20photo-HOY7L2S4oVCCZAtde2tb5giUV4r5Sc.png"
                alt="Licensed Insurance Agent"
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              A SIMPLER PATH
              <br />
              <span className="text-teal-600">WITH A REAL GUIDE</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Skip the robo-research. Chat one-on-one with a licensed broker who'll clarify insurance rules—free of
              charge.
            </p>
            <Button
              onClick={() => setCurrentStep("appointment")}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg rounded-full"
            >
              Get My Questions Answered <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-gray-500 mt-4">Free • 15 min • No obligation</p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-center mb-6">Why choose licensed agent guidance?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%282%29-cofZrKIkrmX5SgYrxJnYAwy2tTeCTW.png"
                    alt="Shield icon"
                    width={32}
                    height={32}
                    className="mt-1"
                  />
                  <div>
                    <h3 className="font-semibold mb-2">Scam Protection</h3>
                    <p className="text-gray-600 text-sm">
                      Avoid misleading sales tactics and unsuitable plans. Our licensed agents are regulated and
                      committed to your best interests, not just making a sale.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%283%29-09hzOvOIiVD6KkWdLmmEj3YoT4Fq4C.png"
                    alt="Scale icon"
                    width={32}
                    height={32}
                    className="mt-1"
                  />
                  <div>
                    <h3 className="font-semibold mb-2">Industry Expertise</h3>
                    <p className="text-gray-600 text-sm">
                      Get honest comparisons of available plans. We'll tell you exactly which companies we work with and
                      help you understand all your options.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%285%29-9keeM54fA6iwgVKdPCn0b9S6c7PUJM.png"
                    alt="Clock icon"
                    width={32}
                    height={32}
                    className="mt-1"
                  />
                  <div>
                    <h3 className="font-semibold mb-2">Time-Saving Guidance</h3>
                    <p className="text-gray-600 text-sm">
                      Skip the confusion of comparing dozens of plans alone. Get personalized recommendations in just
                      15-30 minutes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%284%29-2yMpZGbSLlQ9xEOUC26FfMiluUHmcr.png"
                    alt="Handshake icon"
                    width={32}
                    height={32}
                    className="mt-1"
                  />
                  <div>
                    <h3 className="font-semibold mb-2">Ongoing Support</h3>
                    <p className="text-gray-600 text-sm">
                      Your agent relationship doesn't end after enrollment. Get continued support for questions,
                      changes, and annual reviews.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-6 text-center">
              <h3 className="font-semibold text-blue-800 mb-2">READY TO FIND YOUR PERFECT COVERAGE?</h3>
              <p className="text-blue-700 text-sm">
                Schedule a free consultation now and take the first step toward better Medicare Advantage Plans with
                trusted, licensed guidance.
              </p>
            </CardContent>
          </Card>

          <div className="mt-8 text-xs text-gray-500 space-y-2">
            <p>
              <strong>Disclosures</strong>
            </p>
            <p>By continuing, you agree to let a licensed agent contact you with tailored options.</p>
            <p>
              The licensed agents do not offer every plan available in your area. When you speak to them or they contact
              you, the licensed agent will tell you the number of organizations and products they represent in your
              area. Please contact Medicare.gov or 1-800-MEDICARE (TTY users should call 1-877-486-2048) 24 hours a
              day/7 days a week, or call your local State Health Insurance Program to get information on all of your
              options.
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "appointment") {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              {getProgressSteps().map((step, index) => (
                <div key={step.key} className="flex items-center">
                  <div
                    className={`px-4 py-2 text-sm font-medium ${
                      step.active ? "text-teal-600 border-b-2 border-teal-600" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </div>
                  {index < getProgressSteps().length - 1 && <div className="w-8 h-px bg-gray-300 mx-2" />}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Avatar%20profile%20photo-HOY7L2S4oVCCZAtde2tb5giUV4r5Sc.png"
                alt="Licensed Insurance Agent"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Ready to see your options with a pro?</h1>
            <p className="text-gray-600 max-w-lg mx-auto">
              In one free, 15-minute call, a state-licensed agent will translate insurance rules and compare plans you
              may qualify for.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <Label htmlFor="preferred-date" className="text-base font-medium">
                Preferred Date *
              </Label>
              <Input
                id="preferred-date"
                type="date"
                value={formData.preferredDate}
                onChange={(e) => updateFormData({ preferredDate: e.target.value })}
                className="mt-2"
              />
            </div>

            <div>
              <Label className="text-base font-medium">Preferred Time*</Label>
              <div className="grid grid-cols-3 gap-4 mt-2">
                {[
                  { value: "morning", label: "Morning" },
                  { value: "afternoon", label: "Afternoon" },
                  { value: "evening", label: "Evening" },
                ].map((time) => (
                  <Card
                    key={time.value}
                    className={`cursor-pointer transition-all ${
                      formData.preferredTime === time.value
                        ? "border-2 border-teal-500 bg-teal-50"
                        : "border border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => updateFormData({ preferredTime: time.value as any })}
                  >
                    <CardContent className="p-6 text-center">
                      <div className="font-medium">{time.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="absolute top-4 right-4">
              <div className="bg-red-50 border-2 border-red-200 border-dashed rounded-lg px-4 py-2 text-red-600 font-medium text-sm">
                ONLY 3 APPOINTMENTS LEFT!
              </div>
            </div>

            <Card className="border border-gray-300">
              <CardContent className="p-4">
                <h3 className="font-medium mb-3">What to expect during your consultation</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                      1
                    </div>
                    <div>Review your current coverage situation and specific needs</div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                      2
                    </div>
                    <div>Explore available Medicare Advantage Plans in your area</div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                      3
                    </div>
                    <div>Compare costs, benefits, and coverage details side-by-side</div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                      4
                    </div>
                    <div>Get answers to your questions and next steps (if you choose to proceed)</div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                      5
                    </div>
                    <div>Answers in under 15 minutes</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-between mt-8">
            <Button variant="ghost" onClick={() => setCurrentStep("landing")} className="flex items-center">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous Step
            </Button>
            <Button
              onClick={() => setCurrentStep("user-info")}
              className="bg-teal-600 hover:bg-teal-700 text-white flex items-center"
              disabled={!formData.preferredDate || !formData.preferredTime}
            >
              Continue Journey
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "user-info") {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              {getProgressSteps().map((step, index) => (
                <div key={step.key} className="flex items-center">
                  <div
                    className={`px-4 py-2 text-sm font-medium ${
                      step.active ? "text-teal-600 border-b-2 border-teal-600" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </div>
                  {index < getProgressSteps().length - 1 && <div className="w-8 h-px bg-gray-300 mx-2" />}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Avatar%20profile%20photo-HOY7L2S4oVCCZAtde2tb5giUV4r5Sc.png"
                alt="Licensed Insurance Agent"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{"Let's tailor your conversation"}</h1>
            <p className="text-gray-600 max-w-lg mx-auto">
              Age and ZIP tell us which enrollment rules & local programs your broker should prepare—so you {"don't"}{" "}
              waste a minute on irrelevant info.
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-6">What age group do you belong to?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    value: "18-64",
                    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%286%29-vR8B3WnGLtGLDeJueU7zWYX5Fi9vYB.png",
                    label: "I'm between 18 & 64",
                  },
                  {
                    value: "turning-65",
                    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%288%29-NtQTWqUXuWz6ygm834X5xlqruE8nuG.png",
                    label: "I'm turning 65 in 3 months",
                  },
                  {
                    value: "65-plus",
                    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%289%29-Ul4lFAQwn05fuIchYGjZ7F3FjB4IAx.png",
                    label: "I'm 65 and up",
                  },
                ].map((age) => (
                  <Card
                    key={age.value}
                    className={`cursor-pointer transition-all ${
                      formData.ageGroup === age.value
                        ? "border-2 border-teal-500 bg-teal-50"
                        : "border border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => updateFormData({ ageGroup: age.value as any })}
                  >
                    <CardContent className="p-6 text-center">
                      <Image
                        src={age.icon || "/placeholder.svg"}
                        alt={`${age.label} icon`}
                        width={32}
                        height={32}
                        className="mx-auto mb-3"
                      />
                      <div className="font-medium">{age.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-4 bg-yellow-50 border-yellow-200">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mt-0.5">
                      <span className="text-xs font-bold">!</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-yellow-800 mb-1">Why we ask</h3>
                      <p className="text-sm text-yellow-700">
                        Deadlines and benefits change after 65. Picking an age group helps your broker flag savings you
                        might miss.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">What is your home ZIP code?</h2>
              <div>
                <Label htmlFor="zip-code" className="text-base font-medium">
                  ZIP Code *
                </Label>
                <Input
                  id="zip-code"
                  type="text"
                  placeholder="11102"
                  value={formData.zipCode}
                  onChange={(e) => updateFormData({ zipCode: e.target.value })}
                  className="mt-2 max-w-xs"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between mt-8">
            <Button variant="ghost" onClick={() => setCurrentStep("appointment")} className="flex items-center">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous Step
            </Button>
            <Button
              onClick={() => setCurrentStep("topics")}
              className="bg-teal-600 hover:bg-teal-700 text-white flex items-center"
              disabled={!formData.ageGroup || !formData.zipCode}
            >
              Continue Journey
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "topics") {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              {getProgressSteps().map((step, index) => (
                <div key={step.key} className="flex items-center">
                  <div
                    className={`px-4 py-2 text-sm font-medium ${
                      step.active ? "text-teal-600 border-b-2 border-teal-600" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </div>
                  {index < getProgressSteps().length - 1 && <div className="w-8 h-px bg-gray-300 mx-2" />}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Avatar%20profile%20photo-HOY7L2S4oVCCZAtde2tb5giUV4r5Sc.png"
                alt="Licensed Insurance Agent"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-center space-x-4 mb-4">
              <h1 className="text-3xl font-bold text-gray-900">Tell us what {"you'd"} like to cover in your call</h1>
              <div className="bg-orange-50 border-2 border-orange-200 border-dashed rounded-lg px-3 py-1 text-orange-600 font-medium text-sm">
                {formData.selectedTopics.length}/5 TOPICS SELECTED
              </div>
            </div>
            <p className="text-gray-600 max-w-lg mx-auto">
              Pick any topics—skip the rest. Your broker will focus on what matters to you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {[
              {
                id: "medicare-options",
                icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%282%29-cofZrKIkrmX5SgYrxJnYAwy2tTeCTW.png",
                title: "I want to learn about my Medicare options",
                description: "Get comprehensive information about Medicare plans",
                selected: formData.selectedTopics.includes("medicare-options"),
              },
              {
                id: "medicare-comparison",
                icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%2813%29-mI0dkN9VJAz1ls6jFNDJmLDvUN9aM4.png",
                title: "I need help understanding Medicare Advantage vs. Original Medicare",
                description: "Compare the different Medicare program options",
                selected: formData.selectedTopics.includes("medicare-comparison"),
              },
              {
                id: "current-coverage",
                icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%286%29-vR8B3WnGLtGLDeJueU7zWYX5Fi9vYB.png",
                title: "I'm looking for a plan that covers my current doctors and medications",
                description: "Maintain your existing healthcare relationships",
                selected: formData.selectedTopics.includes("current-coverage"),
              },
              {
                id: "supplemental-coverage",
                icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%2811%29-TSuI8MGIjLtqPy5ptx4lidCZNRZb2f.png",
                title: "I'm looking for supplemental coverage (e.g., dental, vision, hearing)",
                description: "Additional coverage beyond basic Medicare",
                selected: formData.selectedTopics.includes("supplemental-coverage"),
              },
              {
                id: "financial-security",
                icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mask%20group%20%2812%29-DGx8JxyqL8X0BddUouZrecRgGTouNN.png",
                title: "I am looking to ensure my financial security",
                description: "Protect your financial future and peace of mind",
                selected: formData.selectedTopics.includes("financial-security"),
              },
            ].map((topic) => (
              <Card
                key={topic.id}
                className={`cursor-pointer transition-all ${
                  topic.selected
                    ? "border-2 border-teal-500 bg-teal-50"
                    : "border border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => toggleTopic(topic.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Image
                      src={topic.icon || "/placeholder.svg"}
                      alt={`${topic.title} icon`}
                      width={32}
                      height={32}
                      className="mt-1 flex-shrink-0"
                    />
                    <div>
                      <h3 className="font-semibold mb-2">{topic.title}</h3>
                      <p className="text-sm text-gray-600">{topic.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setCurrentStep("user-info")} className="flex items-center">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous Step
            </Button>
            <Button
              onClick={() => setCurrentStep("contact")}
              className="bg-teal-600 hover:bg-teal-700 text-white flex items-center"
            >
              Continue Journey
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "contact") {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              {getProgressSteps().map((step, index) => (
                <div key={step.key} className="flex items-center">
                  <div
                    className={`px-4 py-2 text-sm font-medium ${
                      step.active ? "text-teal-600 border-b-2 border-teal-600" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </div>
                  {index < getProgressSteps().length - 1 && <div className="w-8 h-px bg-gray-300 mx-2" />}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Avatar%20profile%20photo-HOY7L2S4oVCCZAtde2tb5giUV4r5Sc.png"
                alt="Licensed Insurance Agent"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Almost there! {"Let's"} get your contact information
            </h1>
            <p className="text-gray-600 max-w-lg mx-auto">
              {"We'll"} use this information to confirm your appointment and send you any relevant materials.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="first-name" className="text-base font-medium">
                  First Name *
                </Label>
                <Input
                  id="first-name"
                  type="text"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => updateFormData({ firstName: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="last-name" className="text-base font-medium">
                  Last Name *
                </Label>
                <Input
                  id="last-name"
                  type="text"
                  placeholder="Smith"
                  value={formData.lastName}
                  onChange={(e) => updateFormData({ lastName: e.target.value })}
                  className="mt-2"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone-number" className="text-base font-medium">
                Phone Number *
              </Label>
              <Input
                id="phone-number"
                type="tel"
                placeholder="(555) 123-4567"
                value={formData.phoneNumber}
                onChange={(e) => updateFormData({ phoneNumber: e.target.value })}
                className="mt-2"
              />
              <p className="text-sm text-gray-500 mt-1">{"We'll"} call you at this number for your consultation.</p>
            </div>

            <div>
              <Label htmlFor="email-address" className="text-base font-medium">
                Email Address *
              </Label>
              <Input
                id="email-address"
                type="email"
                placeholder="john.smith@email.com"
                value={formData.emailAddress}
                onChange={(e) => updateFormData({ emailAddress: e.target.value })}
                className="mt-2"
              />
              <p className="text-sm text-gray-500 mt-1">
                {"We'll"} send appointment confirmation and any helpful resources to this email.
              </p>
            </div>

            <Card className="border-2 border-teal-200 border-dashed bg-teal-50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-teal-800 mb-2">Your privacy is protected</h3>
                <p className="text-sm text-teal-700">
                  We never sell your information. Your contact details are only used to facilitate your consultation and
                  provide ongoing support if needed.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-between mt-8">
            <Button variant="ghost" onClick={() => setCurrentStep("topics")} className="flex items-center">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous Step
            </Button>
            <Button
              onClick={() => setCurrentStep("confirmation")}
              className="bg-teal-600 hover:bg-teal-700 text-white flex items-center"
              disabled={!formData.firstName || !formData.lastName || !formData.phoneNumber || !formData.emailAddress}
            >
              Book my free call
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "confirmation") {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Jul%2025%2C%202025%2C%2012_26_07%20AM%20%281%29%201-SHfmeANEUDrQL0HqUoaz23uUdKELs6.png"
                alt="Scenic landscape with hot air balloon and winding path"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="order-1 md:order-2 text-center md:text-left">
              <h1 className="text-4xl font-bold text-gray-900 mb-6">Your consultation is confirmed!</h1>
              <div className="space-y-2 text-lg text-gray-700 mb-8">
                <p>Thank you, {formData.firstName}, for scheduling your insurance consultation.</p>
                <p>
                  A licensed agent will call you at <strong>{formData.phoneNumber}</strong> on{" "}
                  <strong>2025-07-26</strong> at <strong>10:00 AM</strong>.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white flex items-center">
                  <CalendarDays className="mr-2 h-4 w-4" />
                  Add to calendar
                </Button>
                <Button
                  variant="outline"
                  className="border-teal-600 text-teal-600 hover:bg-teal-50 flex items-center bg-transparent"
                >
                  <Bell className="mr-2 h-4 w-4" />
                  Send a reminder
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
