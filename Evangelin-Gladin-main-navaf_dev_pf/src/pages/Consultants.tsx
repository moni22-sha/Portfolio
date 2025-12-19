"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  
  Settings,
  Users,
  BarChart2,
  FileSpreadsheet,
  Workflow,
  Building,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  TrendingUp,
  LineChart,
  Gauge,
  Lightbulb,
  CheckCircle,
  
} from "lucide-react";

/* ---------------------------
   ServiceItem component
----------------------------*/
type MethodItem = {
  step: string;
  title: string;
  description: string;
};

interface ServiceItemProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  list?: string[];
  outcome?: string;
}

function ServiceItem({ icon, title, description, list, outcome }: ServiceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 5, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="
        bg-[#241f3e]
        border border-purple-600/30
        rounded-2xl
        p-10 md:p-15
        shadow-lg
        hover:shadow-purple-500/30
        transition-all
      "
    >
      <div className="flex items-center gap-8 mb-8">
        {icon}
        <h2 className="text-3xl font-bold text-white-300">{title}</h2>
      </div>

      <p className="text-gray-300 text-2xl ">{description}</p>

      {list && (
        <ul className="mt-4 space-y-2 text-pink-700">
          {list.map((item, i) => (
            <li key={i} className="flex gap-2 items-start text-2xl">
              <span className="text-pink-500">✔</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {outcome && (
        <p className="mt-4 font-semibold text-white-300 text-1xl">Outcome: {outcome}</p>
      )}
    </motion.div>
  );
}

/* ---------------------------
   WhatYouGet items (icons as components)
----------------------------*/
const WhatYouGet = [
  { text: "Clear SOPs, KRAs & KPIs", icon: ClipboardCheck },
  { text: "Improved team performance", icon: Users },
  { text: "Accountability-driven culture", icon: Settings },
  { text: "Streamlined operations", icon: Workflow },
  { text: "Strong sales systems", icon: TrendingUp },
  { text: "Real-time dashboards", icon: LineChart },
  { text: "Clarity for the founder & leadership team", icon: Lightbulb },
  { text: "A business that runs on systems — not guesswork", icon: Gauge },
];

/* ---------------------------
   Services
----------------------------*/
const SERVICES = [
  {
    icon: <ClipboardCheck className="w-10 h-10 text-blue-400" />,
    
    title: "30-Day Business Operations Audit (Most Popular)",
    description:
      "A complete audit of your sales, operations, HR, admin, accounts, and reporting systems.",
    list: [
      "Department analysis",
      "Team performance review",
      "Sales engine diagnosis",
      "Process mapping",
      "Systems & reporting review",
      "Growth recommendations",
    ],
    outcome: "You receive a clear roadmap to strengthen your entire organisation.",
  },
  {
    icon: <Users className="w-10 h-10 text-green-400" />,
    title: "SOP, KRA & KPI Development for Teams",
    description: "We create SOPs and measurable KRAs/KPIs for every role.",
    list: [
      "Clear responsibilities",
      "Measurable performance",
      "Reduced confusion",
      "Less dependency on founder",
      "Consistent delivery",
    ],
  },
  {
    icon: <Settings className="w-10 h-10 text-purple-400" />,
    title: "Sales Team Setup & Sales System Consulting",
    description:
      "We help you build or restructure your sales team, define daily targets & reporting.",
    list: [
      "More enquiries",
      "Better conversion",
      "Strong pipeline",
      "Predictable revenue",
      "High-performance culture",
    ],
  },
  {
    icon: <Workflow className="w-10 h-10 text-orange-400" />,
    title: "Operations & Process Consulting",
    description: "We streamline business operations to reduce delays.",
    list: [
      "Workflow optimisation",
      "Process design",
      "Service/production flow mapping",
      "Coordination systems",
    ],
  },
  {
    icon: <BarChart2 className="w-10 h-10 text-red-400" />,
    title: "Performance Dashboards & Reporting Systems",
    description: "Dashboards for sales, HR, operations, finance.",
    list: ["Transparency", "Faster decisions", "Accountability", "Zero guesswork"],
  },
  {
    icon: <FileSpreadsheet className="w-10 h-10 text-teal-400" />,
    title: "ERP & HRMS Implementation Consulting",
    description: "We help you choose and implement ERP & HRMS systems.",
  },
  {
    icon: <Building className="w-10 h-10 text-indigo-400" />,
    title: "Organisational Structure & Team Clarity",
    description:
      "We design reporting lines, org charts, review systems & governance structures.",
  },
];


/* ---------------------------
   process steps
----------------------------*/
const methodology = [
  {
    step: "01",
    title: "Initial Clarity Call",
    description:
      "Understand your business goals, challenges, and expectations to set a clear strategic direction.",
  },
  {
    step: "02",
    title: "Business Audit & System Diagnosis",
    description:
      "In-depth analysis of current processes, systems, and workflows to identify gaps and opportunities.",
  },
  {
    step: "03",
    title: "SOP, KRA/KPI & Reporting Structure Design",
    description:
      "Creation of clear SOPs, role-based KRAs & KPIs, and transparent reporting systems for accountability.",
  },
  {
    step: "04",
    title: "Team Alignment & Implementation",
    description:
      "Align your team with new systems and ensure smooth execution through guided implementation.",
  },
  {
    step: "05",
    title: "Monitoring & Performance Adjustments",
    description:
      "Continuous tracking, reviews, and optimization to drive consistent performance improvements.",
  },
];

/* ---------------------------
   We work with
----------------------------*/
const clients = [
  "SMEs with ₹1 Cr – ₹100 Cr turnover",
  "Manufacturing, trading, service, and tech companies",
  "Founder-led businesses facing daily firefighting",
  "Teams struggling with unclear responsibilities",
  "Companies wanting structured, system-driven growth",
  "Businesses preparing for ERP/HRMS implementation",
];

/* ------------------------------
   FAQ
-------------------------------*/

const FAQ_DATA = [
  {
    question: "What does your 30-day audit include?",
    ans: "Our audit covers people, processes, reporting systems, role clarity, KRAs/KPIs, communication flow, team performance, sales structure, and operational efficiency,We identify growth blockers and provide a clear action plan."

  },
  {
    question: "Can you work with our existing team?",
    ans: "Yes. In many cases, external hiring is not required.We help your current team perform better through structure, clarity, and accountability systems."

  },
  {
    question: "How soon can we see results?",
    ans: "Most clients see visible improvements within 30–60 days, including fewer escalations, better team performance, improved sales pipeline, and more structured operations.SEO Keywords: SME growth consultant, business transformation India",
  },
  {
    question: "Do you work with clients across India and the Gulf?",
    ans: "Yes. We work with SMEs in India, UAE, Qatar, Oman, Bahrain, and Saudi Arabia.",
  },
  {
    question:" What size of companies do you work with?",
    ans:"We focus on companies between ₹1 Cr to ₹100 Cr turnover that want to scale using systems and discipline.",
  },
  {
    question:"What business problems do you solve?",
    ans:"We help fix:unclear roles & responsibilities weak sales systems operational delays poor performance tracking missing SOPs scattered reporting dependence on the founder",
  },
  {
    question:"What happens after the audit?",
    ans:"You receive a detailed report, system roadmap, and department-wise recommendations.",
  },
  {
    question:" Do you help with ERP or HRMS setup?",
    ans:"Yes. We guide selection, customisation, and implementation of ERP/HRMS tools.",
  },
  {
    question:"Are your services coaching or consulting?",
    ans:"We offer hands-on consulting — creating and implementing systems inside your organisation.",
  },
  {
    question:"How do we get started?",
    ans:"Book a Clarity Consultation to discuss your current challenges and the right consulting plan for your business.",
  },
];

/* ---------------------------
   Page component
----------------------------*/
export default function ConsultingPage() {
   const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  return (
    <div className="bg-[#1c1831] text-white min-h-screen">

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-16 lg:px-24">
        <div className="max-w-10xl text-center">

          {/* <h1 className="text-pink-400 to organe-500 text-6xl md:text-8xl font-bold tracking-wide">
            Consulting Services for SMEs
          </h1> */}
          <h1 className="text-5xl md:text-8xl font-extrabold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
  Consulting Services for SMEs  
</h1>

          <h2 className="text-5xl md:text-7xl font-extrabold mt-8 leading-tight">
            Scale with Clarity, Systems & Discipline
          </h2>

          <p className="mt-6 text-lg text-gray-300">
            Most businesses fail because of confusion, weak systems & firefighting.
          </p>

          <p className="mt-4 text-lg text-gray-300">
            At <span className="font-semibold text-white">Bot Digital Solutions Pvt. Ltd.</span>,
            we help SMEs bring structure so your business grows without chaos.
          </p>

          <p className="mt-4 text-lg font-semibold text-pink-300">
            Ideal for companies between ₹1 Cr to ₹100 Cr.
          </p>

          {/* Social Icons */}
          {/* <div className="flex justify-center gap-4 mt-8">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <button
                key={i}
                className="p-3 border border-pink-400 rounded-full hover:bg-pink-500 transition"
              >
                <Icon className="w-5 h-5" />
              </button>
            ))}
          </div> */}

          {/* CTA */}
          <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
              <button className="bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 px-6 font-semibold rounded-xl shadow-lg hover:opacity-90 transition text-3xl">
              Download My 90-Day Growth Checklist
            </button>
            <a
              href="https://calendly.com/harry-thebot/consultation-with-thebot"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-orange-400 to-pink-500 text-white py-10 px-16 font-semibold rounded-xl shadow-lg hover:opacity-90 transition text-3xl"
            >
              Book for Consultation
            </a>

          </div>

        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="px-8 md:px-18 lg:px-28 py-14">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          ⭐ Why Founders Choose Our Consulting Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WhatYouGet.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-10 p-10 bg-white rounded-xl shadow"
              >
                <Icon className="w-15 h-18 text-blue-600" />
                <p className="text-gray-900 font-medium text-3xl">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-8 md:px-18 lg:px-28 py-14">
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-10">
          ⭐ Our Core Consulting Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
           
            <ServiceItem key={i} {...service} />
            
            
          ))}
          
        </div>
      </section>
       <section className="px-8 md:px-18 lg:px-28 py-14">
        {/* <div className="max-w-7xl mx-auto px-6"> */}
      
      <h1 className="text-5xl md:text-6xl font-bold text-center mb-10">
          ⭐ Our Process
        </h1>
       
        <div className="   grid grid-cols-1 md:grid-cols-3 gap-12 ">
  
          {methodology.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-4xl shadow-md p-10 hover:5xl transition-small"
            >
              <div className="flex items-center gap-5 mb-4">
                <span className="text-3xl font-bold text-purple-600">
                  {item.step}
                </span>
                <CheckCircle className="text-pink-500 w-5 h-5" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {item.title}
              </h2>
              <p className="text-gray-600 text-2xl">
                {item.description}
              </p>
             </div>
  ))}
</div>
</section>
        
      {/* FAQ */}
      <section className="px-6 md:px-16 lg:px-24 py-16">
        <div className="max-w-7xl mx-auto space-y-5 px-5 pb-20">
        <div className="text-center text-4xl font-bold">
          Frequently Asked Questions
        </div>
        {FAQ_DATA.map((faq, i) => (
          <div key={i} className="bg-white rounded-xl text-black text-3xl">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between px-6 py-4 font-semibold"
            >
              {faq.question}
              <span>{openIndex === i ? "−" : "+"}</span>
            </button>
            {openIndex === i && (
              <div className="px-6 pb-4 text-gray-600">{faq.ans}</div>
            )}
          </div>
        ))}
      </div>
      </section>

    </div>
  );
}
