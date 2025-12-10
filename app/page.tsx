"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Linkedin, Mail, Cloud, GitBranch, Users, Shield, BarChart3, Workflow, Phone } from "lucide-react"
import { Link as ScrollLink } from "react-scroll"
import CustomCursor from "@/components/custom-cursor"
import Navbar from "@/components/navbar"
import SocialIcon from "@/components/social-icon"
import { Button } from "@/components/ui/button"
import AboutMe from "@/components/about-me"
import Loading from "@/components/loading"
import InteractiveShapes from "@/components/InteractiveShapes"
import AnimatedBoxes from "@/components/AnimatedBoxes"

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!mounted) return null
  if (loading) return <Loading />

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Form submission prevented")
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <CustomCursor />
      <Navbar />
      <InteractiveShapes />

      {/* Hero Section with Animated Boxes */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatedBoxes />
        <div className="container relative z-10 px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-cyan-500 to-teal-600">
              Urmila Magdum
            </h1>
            <h2 className="text-xl md:text-2xl mb-8 text-gray-300">
              Technical Project Manager | PMP Certified | Cloud & DevOps Expert
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              14+ Years Driving Digital Transformation & IT Excellence
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <ScrollLink to="about" smooth={true} duration={500}>
                <Button className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white">
                  About Me
                </Button>
              </ScrollLink>
              <ScrollLink to="contact" smooth={true} duration={500}>
                <Button
                  variant="outline"
                  className="bg-transparent border-2 border-teal-500 text-white hover:bg-teal-500 hover:text-white transition-all duration-300"
                >
                  Contact Me
                </Button>
              </ScrollLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-black to-slate-900">
        <div className="container px-4 mx-auto">
          <AboutMe />
        </div>
      </section>

      {/* Services/Expertise Section */}
      <section id="services" className="py-20 bg-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">
                My Expertise
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard
                icon={<Workflow className="w-10 h-10 text-teal-500" />}
                title="Agile & Scrum Leadership"
                description="Expert in Agile transformation, sprint planning, release management, and driving cross-functional team collaboration."
              />
              <ServiceCard
                icon={<Cloud className="w-10 h-10 text-cyan-500" />}
                title="Cloud & DevOps"
                description="AWS Solutions Architect with hands-on experience in Terraform, Jenkins, Kubernetes, and CI/CD pipeline automation."
              />
              <ServiceCard
                icon={<GitBranch className="w-10 h-10 text-teal-500" />}
                title="Digital Transformation"
                description="Leading data center migrations, cloud adoptions, and enterprise-wide digital initiatives for Fortune 500 clients."
              />
              <ServiceCard
                icon={<Users className="w-10 h-10 text-cyan-500" />}
                title="Stakeholder Management"
                description="Strong track record in executive communication, vendor management, and cross-functional team leadership."
              />
              <ServiceCard
                icon={<Shield className="w-10 h-10 text-teal-500" />}
                title="ITIL & Service Delivery"
                description="ITIL certified with extensive experience in incident management, SLA compliance, and continuous improvement."
              />
              <ServiceCard
                icon={<BarChart3 className="w-10 h-10 text-cyan-500" />}
                title="Risk & Budget Management"
                description="Proficient in risk mitigation, financial planning, KPI tracking, and delivering projects within budget constraints."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work/Experience Section */}
      <section id="work" className="py-20 bg-gradient-to-b from-slate-900 to-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">
                Key Projects & Achievements
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProjectCard
                title="DevOps Platform Architecture"
                description="Led DevOps platform and cloud solutions architecture at Southwestern National Bank, implementing end-to-end CI/CD automation."
                tags={["Jenkins", "AWS", "Terraform", "Kubernetes"]}
              />
              <ProjectCard
                title="Vodafone Data Center Migration"
                description="Managed end-to-end data center migration from on-premises to AWS cloud with zero business disruption."
                tags={["AWS", "Data Center", "Cloud Migration", "VPC"]}
              />
              <ProjectCard
                title="Cisco Agile Transformation"
                description="Drove Agile transformation across team, program, and enterprise levels, coordinating multi-team release management."
                tags={["Agile", "SAFe", "Release Management", "AI/Co-Pilot"]}
              />
              <ProjectCard
                title="Volkswagen IT Operations"
                description="Led 24x7 IT operations for network and infrastructure, managing 60+ professionals across Incident, Problem & Change towers."
                tags={["ITIL", "ServiceNow", "Incident Management", "SLA"]}
              />
              <ProjectCard
                title="Thermax SCADA Implementation"
                description="Implemented SCADA systems for real-time data collection and proactive decision-making across India and international locations."
                tags={["SCADA", "IoT", "Power BI", "Azure"]}
              />
              <ProjectCard
                title="Telstra Telecom Delivery"
                description="Managed multi-disciplinary teams for telecom project delivery, ensuring SLA compliance and governance adherence."
                tags={["Telecom", "Project Governance", "Budget Management"]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">
                Let's Connect
              </span>
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="mt-1 block w-full rounded-md bg-slate-800 border-slate-700 text-white px-4 py-3"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="mt-1 block w-full rounded-md bg-slate-800 border-slate-700 text-white px-4 py-3"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="mt-1 block w-full rounded-md bg-slate-800 border-slate-700 text-white px-4 py-3"
                    ></textarea>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600"
                  >
                    Send Message
                  </Button>
                </form>
                <div className="mt-6 text-center">
                  <p className="text-gray-400 mb-4">Or reach out directly:</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                      href="tel:+19713475791"
                      className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700"
                    >
                      <Phone className="mr-2 h-4 w-4" />
                      +1 (971) 347-5791
                    </a>
                    <a
                      href="mailto:urmila.m1008@gmail.com"
                      className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-slate-600 hover:bg-slate-700"
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      Email Me
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer with Social Links */}
      <footer className="py-12 bg-gradient-to-t from-slate-900 to-black">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <SocialIcon
              icon={<Linkedin />}
              href="https://www.linkedin.com/in/urmila-magdum-177481123"
              label="LinkedIn"
            />
            <SocialIcon icon={<Mail />} href="mailto:urmila.m1008@gmail.com" label="Email" />
          </div>
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Urmila Magdum. All rights reserved.</p>
            <ContactEmail />
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-lg bg-slate-900 border border-slate-800 hover:border-teal-500 transition-all duration-300 text-center md:text-left">
      <div className="mb-4 flex justify-center md:justify-start">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  )
}

function ProjectCard({ title, description, tags }: { title: string; description: string; tags: string[] }) {
  return (
    <div className="p-6 rounded-lg bg-slate-900 border border-slate-800 hover:border-teal-500 transition-all duration-300">
      <h3 className="text-xl font-bold mb-3 text-white text-center md:text-left">{title}</h3>
      <p className="text-gray-400 mb-4 text-center md:text-left">{description}</p>
      <div className="flex flex-wrap justify-center md:justify-start gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

function ContactEmail() {
  return (
    <div className="mt-2">
      <a href="mailto:urmila.m1008@gmail.com" className="text-teal-400 hover:text-teal-300">
        urmila.m1008@gmail.com
      </a>
    </div>
  )
}
