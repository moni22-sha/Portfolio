import React, { useState } from "react";
import { motion } from "framer-motion";
 // Correct
// Do NOT use: import styles from "./style.css"; (unless using CSS Modules)
import {
  ShoppingCart,
  Users,
  Package,
  Wallet,
  UserCheck,
  CheckSquare,
  Activity,
  LayoutDashboard,
  ShieldCheck,
  Target,
  CalendarCheck,
  AlertTriangle,
   Search,
  Settings,
Eye,
Sparkles,
  

  Database,
  UserMinus,
  Zap,
  Smile,
} from "lucide-react";

export const erpAudience = [
  "Manufacturing Units",
  "Trading & Distribution Companies",
  "Construction & Project Businesses",
  
  "20–200 Employee Organizations",
];
/* ---------------------------
   ERP core items
----------------------------*/
const coreModules = [
  { icon: ShoppingCart, label: "Sales & Lead Management" },
  { icon: Users, label: "Purchase & Vendor Management" },
  { icon: Package, label: "Inventory & Stock Control" },
  { icon: Wallet, label: "Accounts & Expense Tracking" },
  { icon: UserCheck, label: "HR & Attendance" },
  { icon: CheckSquare, label: "Task & Work Tracking" },
  { icon: Activity, label: "Performance Monitoring" },
];

const founderControls = [
  { icon: LayoutDashboard, label: "Department Dashboards" },
  { icon: ShieldCheck, label: "Role-based Accountability" },
  { icon: Target, label: "KRA & KPI Tracking" },
  { icon: CalendarCheck, label: "Daily / Weekly Clarity" },
  { icon: AlertTriangle, label: "Red-Flag Alerts" },
];
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};
const item = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};
const implementationSteps = [
  {
    title: "Business & Process Audit",
    icon: Search,
    desc: "Deep diagnosis of real workflows, gaps, and ownership",
  },
  {
    title: "ERP Configuration",
    icon: Settings,
    desc: "System aligned to how the business actually runs",
  },
  {
    title: "Team Adoption & Handholding",
    icon: Users,
    desc: "Training, discipline, and daily usage enforcement",
  },
  {
    title: "Review & Stabilisation",
    icon: ShieldCheck,
    desc: "Monitoring, corrections, and long-term stability",
  },
];

const founderBenefits = [
  { label: "Real-time visibility", icon: Eye },
  { label: "Reliable data", icon: Database },
  { label: "Reduced dependency on individuals", icon: UserMinus },
  { label: "Faster decisions", icon: Zap },
  { label: "Peace of mind", icon: Smile },
];

const FAQ_DATA = [
  { question: "1. Is this a standard ERP or custom ERP?", ans: "This is a configurable ERP adapted to your business processes." },
  { question: "2. How is this different from Tally, SAP, Zoho?", ans: "Those focus on data and compliance. Our ERP focuses on clarity, accountability, and founder visibility." },
  { question: "3. Will my team actually use this ERP?", ans: "Yes. The system is simple, role-based, and we support adoption." },
  { question: "4. How long does implementation take?", ans: "2–6 weeks depending on team size and modules." },
  { question: "5. Can the ERP scale as business grows?", ans: "Yes, it scales across departments, users, and locations." },
  { question: "6. Does this ERP include people monitoring?", ans: "Yes. KRA, KPI, and performance tracking can be enabled." },
  { question: "7. Is this ERP cloud-based?", ans: "Yes, with secure role-based access." },
  { question: "8. What support is provided post-implementation?", ans: "Ongoing support, reviews, and improvements are available." },
  { question: "9. Is this suitable for very small businesses?", ans: "Best suited for companies with 20–200 employees." },
  { question: "10. Do you offer a demo?", ans: "We offer a contextual walkthrough, not a generic demo." },
  { question: "11. What is the first step?", ans: "A discussion to understand your business and recommend the right structure." },
];

/* ---------------------------
   Page component
----------------------------*/
export default function ERPPage() {
  // ✅ HOOKS MUST BE HERE
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
  <div className="bg-[#1c1831] text-white min-h-screen">

  {/* HERO */}
  <section className="min-h-screen flex items-center justify-center px-10 md:px-20 lg:px-24">
    <div className="max-w-8xl text-center">

      {/* Top Gradient Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
        ERP Solutions Clarity, Control & Discipline for Growing Businesses
      </h1>

      {/* Main Headline */}
      <h2 className="mt-6 text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
        
      </h2>

      {/* Sub text */}
    

      <p className="mt-6 text-gray-300 max-w-7xl mx-auto text-3xl md:test-6xl">
        Our ERP is built specifically  <span className=" bg-gradient-to-r from-organe-400 to-purple-500  font-semibold">for SMEs that want visibility, accountability, and smooth operations.</span>, 
        This is not a complex corporate ERP. This is a practical, founder-friendly ERP.
      </p>
       {/* <section className="py-20 bg-gradient-to-b from-[#0f172a] to-[#020617] text-white"> */}
      <div className="max-w-8xl mx-auto px-8 text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold mb-10"
        >
          
        </motion.h2>

        {/* Buttons */}
        <div className="mt-8 flex flex-col md:flex-row justify-center gap-8">
          {erpAudience.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                px-10 py-7 rounded-full
                bg-white/10 backdrop-blur
                border border-white/20
                text-white font-bold
                 hover:bg-orange-600 hover:border-pruple-500
                transition-all
                bg-gradient-to-r from-purple-400 to-pink-500 text-white py-10 px-16 font-semibold rounded-xl shadow-lg hover:opacity-100 transition text-2xl
              "
            >
              {item}
            </motion.button>
          ))}
        </div>
      </div>
  <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
     <a
              href="https://calendly.com/harry-thebot/consultation-with-thebot"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-orange-400 to-pink-500 text-white py-10 px-16 font-semibold rounded-xl shadow-lg hover:opacity-90 transition text-3xl"
            >
              Explore ERP Solutions
            </a>

          </div>

      </div>

    
  </section>




      {/* WHAT ERP COVERS */}
      
    <section className="bg-[#1c1831] py-20">
      <div className="max-w-9xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
          
            WHAT OUR ERP COVERS

        </h2>

        
           <div className="grid semimedium:grid-cols-2 lg:grid-cols-5 gap-10">
          {coreModules.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: 6 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="
                  bg-white
                  border border-white/10
                  rounded-xl
                  p-16
                  text-center
                  shadow-lg
                  hover:shadow-white-500/10
                  
                "
              >
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-400 to-purple-500">
                  <Icon className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-2xl font-semibold text-black">
                  {item.label}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
      
      {/* Founder Control Layer – Highlight Box */}
      <section className="bg-[#1c1831] py-20">
      <div className="max-w-9xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
          Founder Control Systems
        </h2>

        <div className="grid semimedium:grid-cols-2 lg:grid-cols-5 gap-10">
          {founderControls.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: 6 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="
                  bg-white
                  border border-white/10
                  rounded-5xl
                  p-15
                  text-center
                  shadow-lg
                  hover:shadow-pink-500/10
                  bg-gradient-to-r from-orange-400 to-pink-500 text-white py-10 px-16 font-semibold rounded-xl shadow-lg hover:opacity-100 transition text-2xl
                "
              >
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-400 to-purple-500">
                  <Icon className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-2xl font-semibold text-white">
                  {item.label}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
        
    

      {/* IMPLEMENTATION TREE */}
     <section className="bg-gradient-to-r from-purple-400 to-pink-500 py-20">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-4xl font-bold text-center mb-16">
      Implementation Approach
    </h2>

    <div className="relative space-y-16">
      {/* Vertical line */}
      <div className="absolute left-1/2 top-0 h-full w-px bg-gray-300 -translate-x-1/2" />

      {implementationSteps.map((step, i) => {
        const Icon = step.icon;
        const isLeft = i % 2 === 0;

        return (
          <div
            key={i}
            className={`relative flex items-center ${
              isLeft ? "justify-start" : "justify-end"
            }`}
          >
            {/* Content */}
            <div
              className={`w-[calc(50%-3rem)] ${
                isLeft ? "text-right pr-10" : "text-left pl-10"
              }`}
            >
              <h3 className="text-3xl font-bold mb-2">
                {step.title}
              </h3>
              <p className="text-2xl text-gray-900">
                {step.desc}
              </p>
            </div>

            {/* Icon */}
            <div className="absolute left-1/2 -translate-x-1/2 z-10">
              <div className="w-16 h-16 rounded-full  bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-md">
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>

       

  {/* Right Column: Founder Benefits (Right to Left) */}

    <section className="relative py-24 bg-gradient-to-br from-[#1b0f2e] via-[#2a1448] to-[#12081f] text-white overflow-hidden">
      
      {/* Heading */}
      <h2 className="text-5xl font-extrabold text-center mb-20 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
        Founder Benefits
      </h2>

      {/* Timeline Wrapper */}
      <div className="relative max-w-8xl mx-auto flex justify-between items-center">
        
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-40" />

        {founderBenefits.map((item, index) => {
          const Icon = item.icon;
          const isUp = index % 2 === 0;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: isUp ? -40 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className={`relative flex flex-col items-center ${
                isUp ? "-translate-y-24" : "translate-y-24"
              }`}
            >
              {/* Circle */}
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-2xl">
                <Icon className="w-12 h-12 text-white" />
              </div>

              {/* Arrow */}
              <div
                className={`w-0 h-0 border-l-8 border-r-8 border-transparent ${
                  isUp
                    ? "border-t-8 border-t-purple-500 mt-3"
                    : "border-b-8 border-b-purple-500 mb-3"
                }`}
              />

              {/* Text */}
              <p className="mt-4 text-center  text-gray-200 font-medium text-2xl">
                {item.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  

<motion.div
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: false }}
className="relative rounded-5xl border border-purple-500 bg-gradient-to-br from-purple-500/50 via-pink-500 to-yellow-400 p-10 md:p-14 text-center"
>
{/* animated ring */}
<motion.div
animate={{ rotate: 360 }}
transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
className="absolute -top-40 left-1/2 -translate-x-1/2 w-100 h-100 rounded-full border border-purple-500/20"
/>


<div className="flex justify-center mb-6">
<Sparkles className="w-15 h-15 text-purple-400" />
</div>


<h3 className="text-4xl md:text-3xl font-bold mb-4">
OUR ERP PHILOSOPHY
</h3>


<p className="text-4xl text-white/80 mb-2">We don’t start with software.</p>
<p className="text-4xl md:text-3xl font-semibold bg-white bg-clip-text text-transparent">
We start with how your business actually works.
</p>
 
</motion.div>

      {/* FAQ */}
        <section className="bg-[#1c1831] py-20">
      <div className="max-w-7xl mx-auto space-y-5 px-5 pb-20">
        <div className="text-center text-4xl font-bold">
          Frequently Asked Questions
        </div>
        {FAQ_DATA.map((faq, i) => (
          <div key={i} className="bg-gradient-to-br from-pink-400 to-purple-600 rounded-xl text-white text-3xl">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between px-6 py-4 font-semibold"
            >
              {faq.question}
              <span>{openIndex === i ? "−" : "+"}</span>
            </button>
            {openIndex === i && (
              <div className="px-6 pb-4 text-white-600">{faq.ans}</div>
            )}
          </div>
        ))}
      </div>
      </section>
</div>

    
  );
}
