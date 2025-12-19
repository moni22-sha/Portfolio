import React from 'react';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    title: "People Management System",
    description: "Streamline HR, employee tracking, and performance management in one unified platform.",
    route: "/services/people-management",
    icon: "bx-group"
  },
  {
    title: "Business Strategy & Growth Consulting",
    description: "For startups, small businesses, and founders aiming for scale.",
    route: "/services/business-strategy",
    icon: "bx-line-chart"
  },
  {
    title: "Branding & Positioning Services",
    description: "Helping brands become memorable and sales-ready.",
    route: "/services/branding",
    icon: "bx-palette"
  },
  {
    title: "Digital Presence Setup",
    description: "For founders or businesses starting from scratch.",
    route: "/services/digital-presence",
    icon: "bx-globe"
  },
  {
    title: "Sales Funnel & Lead Engine Creation",
    description: "Set up scalable lead systems via digital channels.",
    route: "/services/sales-funnel",
    icon: "bx-target-lock"
  },
  {
    title: "Content & Thought Leadership",
    description: "Positioning yourself as an expert across platforms.",
    route: "/services/content-leadership",
    icon: "bx-pencil"
  },
  {
    title: "Mentorship & One-on-One Coaching",
    description: "For founders, consultants, or agency owners looking to scale.",
    route: "/services/mentorship",
    icon: "bx-user-voice"
  }
];

const Services: React.FC = () => {
  return (
    <>
      <section className="services" id="services">
        <h2 className="heading">
          My <span>Services</span>
        </h2>

        <div className="services-container">
          {servicesData.map((service, index) => (
            <div className="services-box" key={index}>
              <i className={`bx ${service.icon}`}></i>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to={service.route} className="btn">
                Read More
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;