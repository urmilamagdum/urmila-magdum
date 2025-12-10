"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Building2, ExternalLink } from "lucide-react"
import Image from "next/image"

const timelineData = [
  {
    id: 1,
    company: "Southwestern National Bank",
    role: "Technical Project Manager",
    period: "Oct 2024 - Present",
    location: "Houston, TX",
    type: "Full-time",
    skills: ["DevOps", "AWS", "Jenkins", "Terraform", "Kubernetes", "Ansible"],
  },
  {
    id: 2,
    company: "TEKsystems (Cisco)",
    role: "Project Manager",
    period: "Apr 2022 - Sep 2024",
    location: "Remote",
    type: "Contract",
    skills: ["Agile", "Release Management", "AI/Co-Pilot", "Tableau", "Oracle Projects"],
  },
  {
    id: 3,
    company: "Talentployer (Infosys)",
    role: "Project Manager",
    period: "Apr 2021 - Apr 2022",
    location: "India",
    type: "Contract",
    skills: ["Agile", "Sprint Planning", "Stakeholder Management", "KPI Tracking"],
  },
  {
    id: 4,
    company: "Thermax Ltd",
    role: "Service Delivery Manager",
    period: "Feb 2020 - Apr 2021",
    location: "India",
    type: "Full-time",
    skills: ["ITIL", "SCADA", "Power BI", "Azure", "AWS"],
  },
  {
    id: 5,
    company: "Experis IT (Volkswagen)",
    role: "Service Delivery Manager",
    period: "Jun 2019 - Dec 2019",
    location: "Pune, India",
    type: "Contract",
    skills: ["Incident Management", "ServiceNow", "JIRA", "SLA/KPI"],
  },
  {
    id: 6,
    company: "IBM India (Vodafone)",
    role: "Project Manager",
    period: "May 2016 - Jun 2019",
    location: "Pune, India",
    type: "Full-time",
    skills: ["Data Center Migration", "AWS", "Cloud Migration", "Verint WFM"],
  },
  {
    id: 7,
    company: "Infosys (Telstra)",
    role: "Project Manager",
    period: "May 2014 - Jun 2016",
    location: "Pune, India",
    type: "Full-time",
    skills: ["Telecom", "Project Delivery", "Budget Management", "SLA Compliance"],
  },
  {
    id: 8,
    company: "Infosys (British Telecom)",
    role: "Technology Support Executive",
    period: "Aug 2010 - Aug 2014",
    location: "Pune, India",
    type: "Full-time",
    skills: ["Technical Support", "Telecom Operations", "RCA", "Stakeholder Communication"],
  },
]

const skillsData = {
  "Project Management": [
    { name: "Agile/Scrum", proficiency: 95 },
    { name: "Waterfall", proficiency: 90 },
    { name: "Risk Management", proficiency: 92 },
    { name: "Stakeholder Management", proficiency: 95 },
    { name: "Budget & Cost Control", proficiency: 88 },
  ],
  "Cloud & DevOps": [
    { name: "AWS", proficiency: 90 },
    { name: "Jenkins/CI-CD", proficiency: 85 },
    { name: "Terraform", proficiency: 80 },
    { name: "Kubernetes/Docker", proficiency: 82 },
    { name: "Ansible/Chef", proficiency: 78 },
  ],
  "Tools & Platforms": [
    { name: "JIRA/ServiceNow", proficiency: 95 },
    { name: "MS Project/Smartsheet", proficiency: 92 },
    { name: "Tableau/Power BI", proficiency: 85 },
    { name: "Oracle Projects", proficiency: 80 },
    { name: "Confluence", proficiency: 88 },
  ],
}

const certifications = [
  {
    name: "PMP",
    fullName: "Project Management Professional",
    issuer: "PMI",
    badgeUrl: "/images/image.png",
    credentialUrl: "https://www.pmi.org/certifications/project-management-pmp",
    description: "Gold standard in project management",
  },
  {
    name: "PRINCE2",
    fullName: "PRINCE2 Practitioner",
    issuer: "AXELOS",
    badgeUrl: "/images/image.png",
    credentialUrl: "https://www.axelos.com/certifications/prince2",
    description: "Structured project management methodology",
  },
  {
    name: "ITIL v3",
    fullName: "ITIL Foundation",
    issuer: "AXELOS",
    badgeUrl: "/images/image.png",
    credentialUrl: "https://www.axelos.com/certifications/itil-service-management",
    description: "IT service management best practices",
  },
  {
    name: "Gen AI",
    fullName: "Generative AI Overview for Project Managers",
    issuer: "PMI",
    badgeUrl: "/images/gen-ai-badge.svg",
    credentialUrl: "https://www.pmi.org/learning/courses/generative-ai-overview-for-project-managers",
    description: "PMI course on applying generative AI techniques to improve project management",
  },
  {
    name: "Lean Six Sigma",
    fullName: "Lean Six Sigma Yellow Belt",
    issuer: "LeanIZ",
    badgeUrl: "/images/image.png",
    credentialUrl: "https://asq.org/cert/six-sigma-yellow-belt",
    description: "Process improvement & quality management",
  },
]

export default function AboutMe() {
  return (
    <section id="about" className="py-12 bg-gradient-to-b from-black to-slate-900">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">About Me</span>
          </h2>
          {/* Profile Section - Updated for Urmila */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-16">
            <div className="md:w-1/3">
              <div className="relative w-64 h-64 mx-auto bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <span className="text-7xl font-bold text-white">UM</span>
              </div>
            </div>
            <div className="md:w-2/3">
              <div className="prose prose-invert max-w-none text-center md:text-left">
                {/* Mobile description */}
                <p className="text-lg leading-relaxed md:hidden">
                  PMP certified Technical Project Manager with 14+ years in IT. Expert in Agile, DevOps, Cloud
                  migrations, and digital transformation.
                </p>
                {/* Desktop description */}
                <div className="hidden md:block">
                  <p className="text-xl mb-4">
                    <strong>Hello, I'm Urmila Magdum!</strong>
                  </p>
                  <p className="mb-4">
                    A <strong>PMP Certified Technical Project Manager</strong> with <strong>14+ years</strong> of
                    professional IT experience at leading global companies. I specialize in delivering digital solutions
                    using <strong>Scrum, Waterfall, and Agile methodologies</strong> across the full project lifecycle.
                  </p>
                  <p className="mb-4">
                    My expertise spans <strong>DevOps, Cloud Architecture (AWS), Data Center Migrations</strong>, and{" "}
                    <strong>Digital Transformation</strong>. I've led cross-functional teams, managed multi-million
                    dollar budgets, and driven successful implementations for clients like{" "}
                    <strong>Cisco, Vodafone, Volkswagen, and Telstra</strong>.
                  </p>
                  <p>
                    I'm passionate about <strong>proactively identifying challenges</strong>, optimizing processes, and
                    leveraging <strong>Generative AI</strong> to enhance project management efficiency. Let's connect
                    and discuss how I can drive your next initiative to success!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications Section - Completely redesigned Certifications Section with badge images, hover effects, and credential links */}
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">
                Professional Certifications
              </span>
            </h3>
            <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
              Industry-recognized credentials demonstrating expertise in project management, cloud architecture, and
              process optimization
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {certifications.map((cert, index) => (
                <motion.a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={cert.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative p-6 bg-gradient-to-b from-slate-900/80 to-slate-800/50 rounded-2xl backdrop-blur-sm border border-slate-700/50 hover:border-teal-500/70 transition-all duration-300 flex flex-col items-center text-center cursor-pointer overflow-hidden"
                >
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-teal-500/0 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Badge Image */}
                  <div className="relative w-24 h-24 mb-4 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 p-1 group-hover:from-teal-500/20 group-hover:to-cyan-500/20 transition-all duration-300">
                    <div className="w-full h-full rounded-full overflow-hidden bg-slate-800 flex items-center justify-center">
                      <Image
                        src={cert.badgeUrl || "/placeholder.svg"}
                        alt={`${cert.fullName} certification badge`}
                        width={120}
                        height={120}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Certification Name */}
                  <h4 className="text-xl font-bold text-white mb-1 group-hover:text-teal-300 transition-colors duration-300">
                    {cert.name}
                  </h4>

                  {/* Full Name */}
                  <p className="text-sm text-teal-400 font-medium mb-2">{cert.fullName}</p>

                  {/* Issuer */}
                  <p className="text-xs text-gray-500 mb-3">Issued by {cert.issuer}</p>

                  {/* Description */}
                  <p className="text-xs text-gray-400 leading-relaxed mb-3">{cert.description}</p>

                  {/* View Credential Link */}
                  <div className="flex items-center gap-1 text-xs text-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-auto">
                    <span>View Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Timeline Section */}
          <div className="mb-20">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">
                Career Journey
              </span>
            </h3>
            <div className="relative">
              {/* Vertical Line (only visible on larger screens) */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-teal-500 to-cyan-500 hidden md:block"></div>

              {/* Timeline Items */}
              <div className="space-y-8">
                {timelineData.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 relative`}
                  >
                    {/* Content */}
                    <div className="md:w-1/2 p-6 bg-slate-900/50 rounded-xl backdrop-blur-sm border border-slate-800">
                      <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="w-16 h-16 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center mb-4 md:mb-0 mx-auto md:mx-0">
                          <span className="text-white font-bold text-sm">
                            {item.company
                              .split(" ")
                              .map((w) => w[0])
                              .join("")
                              .slice(0, 2)}
                          </span>
                        </div>
                        <div className="text-center md:text-left">
                          <h3 className="text-xl font-bold text-white">{item.role}</h3>
                          <h4 className="text-lg text-teal-400">{item.company}</h4>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400 mt-1">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{item.period}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">{item.location}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                            <Building2 className="w-4 h-4" />
                            <span className="text-sm">{item.type}</span>
                          </div>
                        </div>
                      </div>
                      {item.skills.length > 0 && (
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
                          {item.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-3 py-1 text-sm rounded-full bg-gradient-to-r from-teal-500/10 to-cyan-500/10 text-teal-300 border border-teal-500/20"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Timeline Point (hidden on mobile) */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full hidden md:block"></div>

                    {/* Timeline Connector (hidden on mobile) */}
                    {index < timelineData.length - 1 && (
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
                        className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-teal-500 to-cyan-500 hidden md:block"
                        style={{ top: "100%", height: "100px" }}
                      ></motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">
                Core Competencies
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.entries(skillsData).map(([category, skills]) => (
                <div key={category} className="p-6 bg-slate-900/50 rounded-xl backdrop-blur-sm border border-slate-800">
                  <h4 className="text-xl font-bold mb-4 text-teal-400 text-center md:text-left">{category}</h4>
                  {skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} proficiency={skill.proficiency} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SkillBar({ name, proficiency }: { name: string; proficiency: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-gray-300">{name}</span>
        <span className="text-gray-400">{proficiency}%</span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-teal-500 to-cyan-500"
        />
      </div>
    </div>
  )
}
