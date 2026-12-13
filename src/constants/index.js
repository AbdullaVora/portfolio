import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  nestjs,
  mongodb,
  aws,
  git,
} from "../assets";

import rw from "../assets/rw.png"
import bootstrap from "../assets/tech/bootstrap.png"
import firebase from "../assets/tech/firebase.png"
import github from "../assets/tech/github.png"
import jQuery from "../assets/tech/jQuery.png"
import photoshop from "../assets/tech/photoshop.png"
import nextjs from "../assets/tech/nextjs.svg"
import expressjs from "../assets/tech/express.svg"
import laravel from "../assets/tech/laravel.svg"
import mysql from "../assets/tech/mysql.svg"
import vercel from "../assets/tech/vercel.svg"
import render from "../assets/tech/render.svg"
import postman from "../assets/tech/postman.svg"
import MSWolrd from "../assets/tech/msWord.png"
import MSExcel from "../assets/tech/msExcel.png"
import MSPower from "../assets/tech/msPowerpoint.png"
import awesome from "../assets/company/awesome.png"
import News from "../assets/projects/News.png"
import rolexRings from "../assets/projects/rolexRings.jpg"
import taxibook from "../assets/projects/taxibook.png"
import tourpilots from "../assets/projects/tourpilots.png"
import streetgains from "../assets/projects/streetgains.png"
import streetfolio from "../assets/projects/streetfolio.png"
import recruitmitra from "../assets/projects/recruitmitra.png"

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "AI & Real-Time Apps",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next.js",
    icon: nextjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Bootstrap",
    icon: bootstrap,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express.js",
    icon: expressjs,
  },
  {
    name: "NestJS",
    icon: nestjs,
  },
  {
    name: "PHP Laravel",
    icon: laravel,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "Firebase",
    icon: firebase,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "GitHub",
    icon: github,
  },
  {
    name: "Render",
    icon: render,
  },
  {
    name: "Vercel",
    icon: vercel,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "Postman",
    icon: postman,
  },
];

const experiences = [
  {
    title: "Full Stack Developer",
    company_name: "Awesome Infosys, Rajkot (Remote)",
    icon: awesome,
    iconBg: "#E6DEDD",
    date: "July 2025 - Present",
    points: [
      "Built websites and CRMs for multiple clients using React.js, Next.js, Tailwind CSS, Node.js, Express.js, NestJS and PHP Laravel, with MySQL, MongoDB and Firebase.",
      "Worked on an HR recruitment CRM, stock market analysis websites and CRMs, and booking management systems (scheduling, customers, reporting).",
      "Added AI features using Gemini, Claude and other LLM APIs to automate workflows and boost productivity.",
      "Implemented real-time features with WebSockets for live data, instant notifications and synchronized user interactions.",
      "Built AI calling agents with Sarvam AI and a Claude-powered WhatsApp auto-reply system for customers.",
      "Built and integrated RESTful APIs for seamless communication between frontend and backend systems.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Streetgains",
    description:
      "SEBI-registered fintech platform for credits-based stock & F&O research calls, featuring a centralized CRM, bidirectional WebSockets for live trade & target/stop-loss updates, credit wallet billing, and a multilingual AI voice call agent (Sarvam AI + Exotel).",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "Next.js",
        color: "green-text-gradient",
      },
      {
        name: "TailwindCSS",
        color: "pink-text-gradient",
      },
      {
        name: "WebSockets",
        color: "blue-text-gradient",
      },
    ],
    image: streetgains,
    live_link: "https://streetgains.in",
  },
  {
    name: "Streetfolio",
    description:
      "Philosophy-based model portfolios platform with one-click broker execution, real-time portfolio rebalancing alerts via bidirectional WebSockets, subscription billing, and seamless integration with the centralized CRM.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "React.js",
        color: "green-text-gradient",
      },
      {
        name: "TailwindCSS",
        color: "pink-text-gradient",
      },
      {
        name: "REST APIs",
        color: "blue-text-gradient",
      },
    ],
    image: streetfolio,
    live_link: "https://folio.streetgains.in",
  },
  {
    name: "RecruitMitra",
    description:
      "Architected a multi-tenant HR CRM & ATS SaaS with Admin, Agency, Client, and Candidate portals, JWT-based tenant DB switching, AI-assisted resume parsing, drag-and-drop pipelines, and automated billing.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "Laravel",
        color: "green-text-gradient",
      },
      {
        name: "MySQL",
        color: "pink-text-gradient",
      },
      {
        name: "Bootstrap",
        color: "blue-text-gradient",
      },
    ],
    image: recruitmitra,
    live_link: "https://recruitmitra.com",
  },
  {
    name: "The Taxi Book CRM",
    description:
      "Full-stack Taxi & Travel Booking SaaS CRM built with React, TypeScript, NestJS, and MySQL, featuring booking & driver dispatch, fleet management, quotations, invoices, WhatsApp automation, Gemini AI integration, and subscription billing.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "NestJS",
        color: "pink-text-gradient",
      },
      {
        name: "MySQL",
        color: "blue-text-gradient",
      },
    ],
    image: taxibook,
    live_link: "https://app.thetaxibook.com/",
  },
  {
    name: "TourPilots CRM",
    description:
      "Full-stack Tour & Travel Booking SaaS CRM built with React, TypeScript, NestJS, and MySQL, featuring itinerary & package management, customer inquiries, quotations, bookings, invoices, vouchers, AI chatbot, and subscription billing.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "NestJS",
        color: "pink-text-gradient",
      },
      {
        name: "MySQL",
        color: "blue-text-gradient",
      },
    ],
    image: tourpilots,
    live_link: "https://tourpilots.com/",
  },
  {
    name: "Rolex Rings — Skill Matrix & HRMS",
    description:
      "Enterprise Skill Matrix, Training & HRMS platform built for Rolex Rolled Rings to track 1,750+ employees across certification levels, featuring interactive skill matrix heatmaps, TNI reports, training schedules, and automated Excel/PDF reporting.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "NestJS",
        color: "pink-text-gradient",
      },
      {
        name: "MySQL",
        color: "blue-text-gradient",
      },
    ],
    image: rolexRings,
  },
  {
    name: "News AI Agent",
    description:
      "Architected a 6-agent multi-agent news aggregation system on Google Gemini 2.5 Flash (query, Google News, RSS, ranking, content extraction, and summary agents) with a FastAPI backend, Pydantic validation, per-agent observability, and a conversational React + TypeScript UI.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "Gemini 2.5",
        color: "pink-text-gradient",
      },
      {
        name: "Multi-Agent",
        color: "blue-text-gradient",
      },
    ],
    image: News,
    source_code_link: "https://github.com/AbdullaVora/News_Agent.git",
  },
];

export { services, technologies, experiences, testimonials, projects };