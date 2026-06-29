import React, { useState, useEffect, useRef } from "react";
import { 
  Briefcase, 
  MapPin, 
  PoundSterling, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  FileText, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Clock, 
  ArrowRight, 
  Upload, 
  X, 
  Building, 
  Filter, 
  ShieldCheck, 
  HelpCircle, 
  Menu
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
interface Job {
  id: string;
  title: string;
  reference: string;
  department: "Accountancy" | "Legal";
  category: string;
  location: string;
  salary: string;
  type: string;
  description: string;
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  firm: string;
}

// Full Dataset of 20 high-quality positions
const JOBS_DATA: Job[] = [
  {
    id: "job-1",
    title: "Senior Audit Manager",
    reference: "TH-8101",
    department: "Accountancy",
    category: "Audit & Assurance",
    location: "London (City)",
    salary: "£75,000 - £85,000",
    type: "Full-time, Permanent",
    description: "Lead a prestigious audit portfolio of mid-tier and FTSE 250 corporate clients for a leading national firm. Involves key advisory work and team management."
  },
  {
    id: "job-2",
    title: "Insolvency Specialist",
    reference: "TH-4402",
    department: "Accountancy",
    category: "Insolvency & Restructuring",
    location: "Manchester",
    salary: "£60,000 - £70,000",
    type: "Full-time, Permanent",
    description: "Manage complex corporate recovery cases, advisory assignments, and formal administrations under SRA and IPA regulatory standards."
  },
  {
    id: "job-3",
    title: "Legal Counsel (Commercial Contracts)",
    reference: "TH-9203",
    department: "Legal",
    category: "Corporate Legal",
    location: "Bristol",
    salary: "£85,000 - £95,000",
    type: "Full-time, Permanent",
    description: "Join an international in-house legal team, advising on high-value technology licensing, strategic supply chain contracts, and corporate governance."
  },
  {
    id: "job-4",
    title: "Private Client Tax Senior",
    reference: "TH-5104",
    department: "Accountancy",
    category: "Tax",
    location: "London (West End)",
    salary: "£55,000 - £65,000",
    type: "Full-time, Permanent",
    description: "Provide comprehensive tax planning, advisory, and compliance services to an elite portfolio of high-net-worth individuals, trusts, and estates."
  },
  {
    id: "job-5",
    title: "Forensic Accountant (Senior Manager)",
    reference: "TH-6305",
    department: "Accountancy",
    category: "Forensic Finance",
    location: "Birmingham",
    salary: "£68,000 - £78,000",
    type: "Full-time, Permanent",
    description: "Direct expert witness testimonies, fraud investigation, and commercial corporate dispute services for an established national advisory team."
  },
  {
    id: "job-6",
    title: "Corporate Finance Director",
    reference: "TH-2206",
    department: "Accountancy",
    category: "Corporate Finance",
    location: "London (City)",
    salary: "£120,000 - £140,000",
    type: "Full-time, Permanent",
    description: "Spearhead mid-market advisory buy-side and sell-side transactions, management buyouts, and strategic capital raising projects."
  },
  {
    id: "job-7",
    title: "Senior Trust & Estates Administrator",
    reference: "TH-7107",
    department: "Legal",
    category: "Private Client",
    location: "Edinburgh",
    salary: "£45,000 - £55,000",
    type: "Full-time, Permanent",
    description: "Manage complex trust structures, family estates, court of protection cases, and multi-generational tax planning frameworks."
  },
  {
    id: "job-8",
    title: "Real Estate Solicitor (5+ PQE)",
    reference: "TH-8808",
    department: "Legal",
    category: "Real Estate Law",
    location: "Manchester",
    salary: "£80,000 - £95,000",
    type: "Full-time, Permanent",
    description: "Advise institutional property developers, commercial landlords, and major asset managers on premium UK-wide acquisitions and disposals."
  },
  {
    id: "job-9",
    title: "In-house Senior Legal Counsel",
    reference: "TH-1909",
    department: "Legal",
    category: "Corporate Legal",
    location: "London (Mayfair)",
    salary: "£100,000 - £120,000",
    type: "Full-time, Permanent",
    description: "Strategic general counsel position with a prominent private equity house, overseeing fund formations, portfolio compliance, and corporate transactions."
  },
  {
    id: "job-10",
    title: "Transfer Pricing Manager",
    reference: "TH-3310",
    department: "Accountancy",
    category: "Tax",
    location: "London (City)",
    salary: "£85,000 - £100,000",
    type: "Full-time, Permanent",
    description: "Develop cross-border transfer pricing strategies, BEPS compliance structures, and commercial economic models for Fortune 500 corporations."
  },
  {
    id: "job-11",
    title: "Corporate Tax Senior",
    reference: "TH-5511",
    department: "Accountancy",
    category: "Tax",
    location: "Leeds",
    salary: "£50,000 - £60,000",
    type: "Full-time, Permanent",
    description: "Oversee corporate tax compliance, R&D credit claims, and high-level structure advisory for rapidly expanding entrepreneurial entities."
  },
  {
    id: "job-12",
    title: "Commercial Litigation Associate",
    reference: "TH-7012",
    department: "Legal",
    category: "Litigation",
    location: "Bristol",
    salary: "£70,000 - £85,000",
    type: "Full-time, Permanent",
    description: "Join an elite, top-tier dispute resolution team, managing multi-jurisdictional contractual claims, shareholder disputes, and asset recoveries."
  },
  {
    id: "job-13",
    title: "Indirect Tax Director (VAT)",
    reference: "TH-1313",
    department: "Accountancy",
    category: "Tax",
    location: "London (City)",
    salary: "£110,000 - £130,000",
    type: "Full-time, Permanent",
    description: "Provide exceptional technical leadership on international VAT implications, corporate restructuring, and transaction advisory."
  },
  {
    id: "job-14",
    title: "Management Accountant (Corporate)",
    reference: "TH-5014",
    department: "Accountancy",
    category: "Corporate Finance",
    location: "Southampton",
    salary: "£50,000 - £58,000",
    type: "Full-time, Permanent",
    description: "Direct management reporting, corporate budget formulation, and deep commercial analysis for a highly distinguished international law firm."
  },
  {
    id: "job-15",
    title: "Insolvency & Restructuring Partner",
    reference: "TH-1515",
    department: "Accountancy",
    category: "Insolvency & Restructuring",
    location: "London (City)",
    salary: "£150,000 - £180,000",
    type: "Full-time, Partner-track",
    description: "Provide outstanding strategic direction to expand the restructuring advisory footprint. Exceptional career potential within an award-winning firm."
  },
  {
    id: "job-16",
    title: "Employment Law Solicitor",
    reference: "TH-6516",
    department: "Legal",
    category: "Employment Law",
    location: "Manchester",
    salary: "£65,000 - £78,000",
    type: "Full-time, Permanent",
    description: "Advise institutional employers on trade union issues, TUPE compliance, executive severance, and complex high-value tribunal litigation."
  },
  {
    id: "job-17",
    title: "Audit & Accounts Semi-Senior",
    reference: "TH-3817",
    department: "Accountancy",
    category: "Audit & Assurance",
    location: "Reading",
    salary: "£38,000 - £45,000",
    type: "Full-time, Permanent",
    description: "Excellent training contract opportunity supporting audit delivery, planning, and draft account preparations for dynamic corporate clients."
  },
  {
    id: "job-18",
    title: "Family Law Solicitor (Associate)",
    reference: "TH-6018",
    department: "Legal",
    category: "Family Law",
    location: "Birmingham",
    salary: "£60,000 - £72,000",
    type: "Full-time, Permanent",
    description: "Manage sensitive and complex matrimonial files, cohabitation agreements, and pre-nuptial arrangements for high-net-worth clients."
  },
  {
    id: "job-19",
    title: "Risk & Legal Compliance Manager",
    reference: "TH-7019",
    department: "Legal",
    category: "Risk & Compliance",
    location: "Leeds",
    salary: "£70,000 - £82,000",
    type: "Full-time, Permanent",
    description: "Ensure SRA compliance, anti-money laundering auditing, conflict checks, and firm-wide regulatory risk assessments."
  },
  {
    id: "job-20",
    title: "Private Client Tax Partner",
    reference: "TH-2020",
    department: "Accountancy",
    category: "Tax",
    location: "London (Mayfair)",
    salary: "£140,000 - £170,000",
    type: "Full-time, Partner",
    description: "A prestigious equity-partner opportunity directing advisory structures for landed estates, family offices, and complex international trusts."
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The partners at Taylor Hawkes Practice operate with a level of discretion and commercial acumen that is exceedingly rare. They secured our new Group Tax Director within weeks, demonstrating unmatched knowledge of the global accounting landscape.",
    author: "Julian Vance-Smythe",
    role: "Senior Partner",
    firm: "Vance-Smythe & Co LLP"
  },
  {
    quote: "As a legal practitioner seeking a highly strategic move, I found Taylor Hawkes to be an exceptional advocate. They understood the fine nuances of my corporate practice and guided me to an equity role with absolute professionalism.",
    author: "Eleanor Thorne KC",
    role: "Corporate Legal Partner",
    firm: "Thorne & Redcliffe Legal"
  },
  {
    quote: "We have partnered with Taylor Hawkes for over two decades for our audit and forensic appointments. Their candidate placement retention rate is near perfect, a testament to their rigorous screening and meticulous appreciation of cultural alignment.",
    author: "Alistair Sterling FCA",
    role: "Executive Finance Director",
    firm: "Sterling Corporate Holdings"
  }
];

export default function App() {
  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Testimonials Carousel State
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Job Filtering States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<"All" | "Accountancy" | "Legal">("All");
  const [selectedLoc, setSelectedLoc] = useState<string>("All");

  // Modal form states
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Registration Form Fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regExpertise, setRegExpertise] = useState("Audit & Assurance");
  const [regCV, setRegCV] = useState<File | null>(null);
  const [regMessage, setRegMessage] = useState("");
  const [cvDragOver, setCvDragOver] = useState(false);

  // General Contact Form States
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("Job Seekers Advisory");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter lists
  const locations = ["All", "London", "Manchester", "Bristol", "Birmingham", "Leeds", "Edinburgh", "Reading", "Southampton"];

  // Filter Logic
  const filteredJobs = JOBS_DATA.filter((job) => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDept = selectedDept === "All" || job.department === selectedDept;
    
    const matchesLoc = 
      selectedLoc === "All" || 
      (selectedLoc === "London" && job.location.includes("London")) ||
      job.location.toLowerCase().includes(selectedLoc.toLowerCase());

    return matchesSearch && matchesDept && matchesLoc;
  });

  // Carousel auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleTestimonialPrev = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleTestimonialNext = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  // Register Form Handlers
  const handleRegisterClick = (job: Job) => {
    setSelectedJob(job);
    setRegExpertise(job.category);
    setIsRegistering(true);
    setRegisterSuccess(false);
    setSubmitting(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setCvDragOver(true);
  };

  const handleDragLeave = () => {
    setCvDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setCvDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setRegCV(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setRegCV(e.target.files[0]);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPhone) {
      return;
    }
    setSubmitting(true);
    // Simulate high-end backend processing
    setTimeout(() => {
      setSubmitting(false);
      setRegisterSuccess(true);
      // Reset form fields
      setRegName("");
      setRegEmail("");
      setRegPhone("");
      setRegCV(null);
      setRegMessage("");
    }, 1500);
  };

  // General Contact Form Handler
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) {
      return;
    }
    setContactSubmitting(true);
    setTimeout(() => {
      setContactSubmitting(false);
      setContactSuccess(true);
      // Reset fields
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    }, 1200);
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-cream text-charcoal flex flex-col font-serif selection:bg-burgundy selection:text-cream border-[6px] md:border-[12px] border-burgundy">
      
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-burgundy text-cream py-2 px-4 md:px-8 text-xs font-mono tracking-widest text-center md:flex md:justify-between border-b border-burgundy-dark/30">
        <div>TAYLOR HAWKES PRACTICE • ESTABLISHED 1994</div>
        <div className="hidden md:flex gap-6">
          <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-cream-dark" /> +44 203 887 1110</span>
          <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-cream-dark" /> info@taylorhawkes.com</span>
          <span className="flex items-center gap-1.5 text-cream-dark">UNITED KINGDOM HEAD OFFICE</span>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-burgundy/10 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          
          {/* Logo Crest & Typography */}
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => scrollToSection("home")}>
            {/* Heraldic Crest SVG */}
            <svg id="header-crest-logo" className="w-12 h-12 text-burgundy" viewBox="0 0 100 100" fill="currentColor">
              {/* Outer shield frame */}
              <path d="M50 8C65 8 78 15 82 28C84 35 84 45 80 58C74 76 56 89 50 92C44 89 26 76 20 58C16 45 16 35 18 28C22 15 35 8 50 8Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
              {/* Inner shield border */}
              <path d="M50 13C62 13 73 19 76 30C78 36 78 44 74 55C69 70 54 82 50 85C46 82 31 70 26 55C22 44 22 36 24 30C27 19 38 13 50 13Z" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
              {/* Interlocking Monogram TH */}
              <text x="32" y="58" fontFamily="Georgia, serif" fontSize="32" fontWeight="bold" fill="currentColor">T</text>
              <text x="46" y="63" fontFamily="Georgia, serif" fontSize="32" fontWeight="bold" fill="currentColor">H</text>
              {/* Small crown on top */}
              <path d="M42 22 L45 27 L50 24 L55 27 L58 22 L53 20 L50 22 L47 20 Z" fill="currentColor" />
            </svg>
            <div>
              <h1 className="font-display text-xl md:text-2xl font-bold tracking-wider text-burgundy uppercase leading-none">Taylor Hawkes</h1>
              <p className="text-[10px] md:text-xs font-mono tracking-[0.25em] text-charcoal-light uppercase">Recruitment Practice</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-mono text-xs tracking-wider uppercase">
            <button onClick={() => scrollToSection("heritage")} className="text-charcoal hover:text-burgundy transition-colors cursor-pointer py-2 border-b border-transparent hover:border-burgundy">Our Heritage</button>
            <button onClick={() => scrollToSection("vacancies")} className="text-charcoal hover:text-burgundy transition-colors cursor-pointer py-2 border-b border-transparent hover:border-burgundy">Current Vacancies</button>
            <button onClick={() => scrollToSection("offices")} className="text-charcoal hover:text-burgundy transition-colors cursor-pointer py-2 border-b border-transparent hover:border-burgundy">Offices</button>
            <button onClick={() => scrollToSection("contact")} className="text-charcoal hover:text-burgundy transition-colors cursor-pointer py-2 border-b border-transparent hover:border-burgundy">Contact</button>
            <button onClick={() => scrollToSection("vacancies")} className="bg-burgundy text-cream px-5 py-2.5 hover:bg-burgundy-light transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer">
              Register Credentials
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-burgundy focus:outline-none p-1.5 border border-burgundy/20 rounded hover:bg-cream-dark/30 transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-cream border-b border-burgundy/10 shadow-lg absolute top-[85px] left-0 w-full z-30 font-mono text-xs tracking-widest uppercase p-6 flex flex-col gap-4"
          >
            <button onClick={() => scrollToSection("heritage")} className="text-left text-charcoal py-2 hover:text-burgundy">Our Heritage</button>
            <button onClick={() => scrollToSection("vacancies")} className="text-left text-charcoal py-2 hover:text-burgundy">Current Vacancies</button>
            <button onClick={() => scrollToSection("offices")} className="text-left text-charcoal py-2 hover:text-burgundy">Offices</button>
            <button onClick={() => scrollToSection("contact")} className="text-left text-charcoal py-2 hover:text-burgundy">Contact</button>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToSection("vacancies");
              }} 
              className="bg-burgundy text-cream text-center py-3 mt-2 hover:bg-burgundy-light transition-colors"
            >
              Browse 20+ Roles
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="home" className="relative py-16 lg:py-24 px-4 md:px-8 max-w-7xl mx-auto w-full flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Editorial Column (Left) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="inline-flex items-center gap-3 bg-burgundy/5 border border-burgundy/15 px-4 py-1.5 rounded-full self-start">
                <span className="w-2 h-2 rounded-full bg-burgundy animate-pulse" />
                <span className="text-xs font-mono tracking-widest text-burgundy uppercase">Strategic Recruitment Excellence</span>
              </div>
              <span className="text-xs font-mono tracking-wide text-charcoal-light/90">
                A subsidiary of <a href="https://taylorhawkesglobal.com" target="_blank" rel="noopener noreferrer" className="text-burgundy hover:text-burgundy-light underline font-semibold transition-all">Taylor Hawkes Global</a>
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-burgundy tracking-tight leading-[1.08] text-balance">
              Distinguished Counsel.<br />
              <span className="italic font-normal font-display">Unrivalled Placement.</span>
            </h2>

            <div className="space-y-4 max-w-xl text-charcoal-light text-base md:text-lg leading-relaxed">
              <p>
                For over three decades, Taylor Hawkes has remained the trusted partner for elite accountancy and legal appointments across the United Kingdom and global financial hubs. As a premier subsidiary of our mother company <a href="https://taylorhawkesglobal.com" target="_blank" rel="noopener noreferrer" className="text-burgundy font-semibold hover:underline">Taylor Hawkes Global</a>, we preserve an exceptional international standard of search integrity.
              </p>
              <p className="text-sm md:text-base italic">
                We connect outstanding partners, directors, and specialists with preeminent regional and international firms through a process defined by absolute discretion, technical rigour, and heritage.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => scrollToSection("vacancies")}
                className="bg-burgundy text-cream hover:bg-burgundy-light px-8 py-4 text-xs font-mono tracking-widest uppercase transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
              >
                Browse Vacancies 
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button 
                onClick={() => scrollToSection("heritage")}
                className="border border-burgundy/30 hover:border-burgundy hover:bg-burgundy/5 text-burgundy px-8 py-4 text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center cursor-pointer"
              >
                Our Founding Story
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-burgundy/10 max-w-lg">
              <div>
                <p className="font-display text-3xl font-bold text-burgundy">30+</p>
                <p className="text-[11px] font-mono tracking-widest uppercase text-charcoal-light">Years Est.</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-burgundy">92%</p>
                <p className="text-[11px] font-mono tracking-widest uppercase text-charcoal-light">Partner Retention</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-burgundy">100%</p>
                <p className="text-[11px] font-mono tracking-widest uppercase text-charcoal-light">Confidentiality</p>
              </div>
            </div>
          </div>

          {/* Premium Framed Hero Image Column (Right) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-3 bg-cream-light border border-burgundy/10 shadow-2xl rounded-sm max-w-md lg:max-w-full w-full">
              {/* Traditional Double Frame Overlay */}
              <div className="absolute inset-4 border border-burgundy/20 pointer-events-none z-10" />
              <div className="absolute inset-5 border border-burgundy/5 pointer-events-none z-10" />
              
              <img 
                src="/src/assets/images/taylor_hawkes_hero_1782301136474.jpg" 
                alt="Taylor Hawkes Executive Recruitment Office" 
                className="w-full h-[400px] object-cover rounded-sm grayscale-[15%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute bottom-6 left-6 right-6 bg-cream/90 backdrop-blur-sm border border-burgundy/15 p-4 z-20 shadow-lg">
                <p className="font-mono text-[10px] tracking-widest text-burgundy uppercase">The Mayfair Library</p>
                <h3 className="font-display text-base font-semibold text-charcoal leading-tight">Private consultation suites for Senior Partner discussions.</h3>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* OUR HERITAGE SECTION */}
      <section id="heritage" className="bg-cream-light border-y border-burgundy/10 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual seal and decorative lines */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-8 bg-cream border border-burgundy/15 shadow-md relative overflow-hidden">
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-burgundy/5 rounded-full" />
              
              {/* Heraldic Medallion Seal */}
              <div className="w-24 h-24 rounded-full border-2 border-burgundy/30 flex items-center justify-center text-burgundy mb-6 bg-cream relative">
                <div className="absolute inset-1.5 border border-dashed border-burgundy/20 rounded-full" />
                <svg className="w-12 h-12" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 15 L52 28 L59 28 L52 34 L56 45 L50 38 L44 45 L48 34 L41 28 L48 28 Z" />
                  <text x="35" y="68" fontFamily="Georgia, serif" fontSize="26" fontWeight="bold">T</text>
                  <text x="48" y="73" fontFamily="Georgia, serif" fontSize="26" fontWeight="bold">H</text>
                </svg>
              </div>
              
              <h4 className="font-display text-xl font-bold text-burgundy tracking-wider uppercase">Vetted by History</h4>
              <p className="text-xs font-mono uppercase tracking-widest text-charcoal-light mt-2 mb-4">A Legacy of Placement Trust</p>
              <div className="w-16 h-px bg-burgundy/30 mx-auto my-2" />
              <p className="text-sm text-charcoal-light italic max-w-xs mt-2">
                "Our reputation is built on the quiet, rigorous, and completely discreet union of professionals and practices."
              </p>
            </div>

            {/* Historical Narrative */}
            <div className="lg:col-span-8 space-y-6">
              <span className="text-xs font-mono tracking-[0.3em] text-burgundy uppercase block">ESTABLISHED 1994</span>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-burgundy tracking-tight">
                The Pillars of Our Practice
              </h3>
              
              <div className="w-24 h-1 bg-burgundy" />

              <div className="space-y-4 text-charcoal-light text-base md:text-lg leading-relaxed font-serif">
                <p>
                  Founded in 1994 in the heart of Mayfair, London, Taylor Hawkes Practice began as a boutique advisory for City of London partners in accounting and corporate finance. Recognizing a profound gap in specialized recruitment that understands both corporate law and complex taxation, we integrated our Legal Counsel search in 1999.
                </p>
                <p>
                  recruitment is not a transaction; it is a stewardship. We recognize that introducing a Senior Audit Partner, an Insolvency Specialist, or a lead Corporate Solicitor is a decision that alters the growth trajectory of a firm and shapes the heritage of a career.
                </p>
                <p className="text-sm md:text-base italic bg-cream/50 p-4 border-l-4 border-burgundy">
                  “We do not merely match curriculum vitaes; we study partner cultures, financial frameworks, and structural synergies. This meticulous method yields a partner retention rate exceeding 92% over three decades.”
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS CAROUSEL */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto w-full text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-burgundy uppercase block mb-3">CLIENT & CANDIDATE DISCOURSES</span>
        <h3 className="font-display text-3xl font-bold text-burgundy mb-12 tracking-tight">Our Testimonials</h3>
        
        {/* Testimonial Box */}
        <div className="bg-cream-light border border-burgundy/15 p-8 md:p-16 relative shadow-lg rounded-sm overflow-hidden min-h-[320px] flex flex-col justify-between">
          <div className="absolute top-4 left-6 text-burgundy/10 font-serif text-8xl leading-none font-bold select-none">“</div>
          
          <div className="relative z-10 flex-grow flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <p className="text-lg md:text-xl md:leading-relaxed text-charcoal italic font-serif">
                  {TESTIMONIALS[activeTestimonial].quote}
                </p>
                
                <div>
                  <h4 className="font-display text-lg font-bold text-burgundy">
                    {TESTIMONIALS[activeTestimonial].author}
                  </h4>
                  <p className="text-xs font-mono uppercase tracking-widest text-charcoal-light mt-1">
                    {TESTIMONIALS[activeTestimonial].role} • <span className="italic font-serif font-normal lowercase text-burgundy-light">{TESTIMONIALS[activeTestimonial].firm}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel controls */}
          <div className="flex justify-between items-center mt-10 border-t border-burgundy/10 pt-6">
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${idx === activeTestimonial ? "bg-burgundy scale-125" : "bg-burgundy/25"}`}
                />
              ))}
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={handleTestimonialPrev} 
                className="p-2 border border-burgundy/25 hover:border-burgundy hover:bg-burgundy/5 text-burgundy rounded-full transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={handleTestimonialNext} 
                className="p-2 border border-burgundy/25 hover:border-burgundy hover:bg-burgundy/5 text-burgundy rounded-full transition-colors cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VACANCIES / JOBS SECTION */}
      <section id="vacancies" className="bg-cream-light py-20 px-4 md:px-8 border-y border-burgundy/10">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-mono tracking-[0.3em] text-burgundy uppercase block">QUALIFIED PROFESSIONALS & FIRMAMENT</span>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-burgundy tracking-tight">Current Mandates</h3>
            <p className="text-sm md:text-base text-charcoal-light max-w-xl mx-auto font-serif">
              Our active assignments encompass elite legal councils, accounting managers, and specialist partners. Filter our curated live database of 20 secure placements below.
            </p>
            <div className="w-24 h-1 bg-burgundy mx-auto mt-4" />
          </div>

          {/* FILTERING INTERFACE */}
          <div className="bg-cream border border-burgundy/15 p-6 rounded-sm shadow-md mb-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-burgundy w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search Title, Category, Reference Code..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm text-charcoal placeholder:text-charcoal-light/60"
              />
            </div>

            {/* Department Filter */}
            <div className="md:col-span-3 flex items-center gap-2">
              <Filter className="text-burgundy w-4 h-4 shrink-0 hidden lg:block" />
              <select 
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value as any)}
                className="w-full py-3 px-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm text-charcoal cursor-pointer"
              >
                <option value="All">All Disciplines</option>
                <option value="Accountancy">Accountancy & Tax</option>
                <option value="Legal">Legal Counsel</option>
              </select>
            </div>

            {/* Location Filter */}
            <div className="md:col-span-3">
              <select 
                value={selectedLoc}
                onChange={(e) => setSelectedLoc(e.target.value)}
                className="w-full py-3 px-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm text-charcoal cursor-pointer"
              >
                <option value="All">All Office Regions</option>
                {locations.filter(loc => loc !== "All").map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters / Total count */}
            <div className="md:col-span-1 text-center font-mono text-xs text-burgundy font-semibold">
              {filteredJobs.length} Found
            </div>

          </div>

          {/* JOBS LIST / ROWS */}
          <div className="hidden lg:grid lg:grid-cols-12 text-[10px] uppercase tracking-widest font-bold text-burgundy opacity-60 px-8 mb-3">
            <span className="col-span-4">Position & Reference</span>
            <span className="col-span-2">Specialism</span>
            <span className="col-span-2">Location</span>
            <span className="col-span-2">Remuneration</span>
            <span className="col-span-2 text-right">Action</span>
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredJobs.map((job) => (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white hover:bg-cream-light border border-burgundy/10 hover:border-burgundy/30 border-l-4 border-l-burgundy p-6 lg:px-8 lg:py-5 flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-4 lg:gap-6 shadow-sm hover:shadow-md transition-all duration-300 rounded-sm relative overflow-hidden group"
                >
                  {/* Job metadata / Title column */}
                  <div className="space-y-1.5 lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[9px] tracking-wider text-burgundy font-bold bg-burgundy/5 px-2 py-0.5 rounded border border-burgundy/10">
                        {job.reference}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal-light">
                        {job.department}
                      </span>
                    </div>

                    <h4 className="font-display text-lg md:text-xl font-bold text-charcoal group-hover:text-burgundy transition-colors leading-tight">
                      {job.title}
                    </h4>

                    <p className="text-xs text-charcoal-light font-serif leading-relaxed line-clamp-1 lg:max-w-md">
                      {job.description}
                    </p>
                  </div>

                  {/* Specialism column */}
                  <div className="lg:col-span-2 font-mono text-[11px] tracking-wider text-charcoal-light">
                    <span className="lg:hidden font-bold text-burgundy uppercase block text-[9px] mb-0.5">Specialism</span>
                    {job.category}
                  </div>

                  {/* Location column */}
                  <div className="lg:col-span-2 font-mono text-[11px] tracking-wider text-charcoal-light flex items-center gap-1.5">
                    <span className="lg:hidden font-bold text-burgundy uppercase block text-[9px] mb-0.5">Location</span>
                    <MapPin className="w-3.5 h-3.5 text-burgundy shrink-0" /> {job.location}
                  </div>

                  {/* Salary column */}
                  <div className="lg:col-span-2 font-mono text-xs text-charcoal font-semibold flex items-center gap-1.5">
                    <span className="lg:hidden font-bold text-burgundy uppercase block text-[9px] mb-0.5">Remuneration</span>
                    <PoundSterling className="w-3.5 h-3.5 text-burgundy shrink-0" /> {job.salary}
                  </div>

                  {/* Apply / Register Action column */}
                  <div className="lg:col-span-2 text-right pt-2 lg:pt-0">
                    <button 
                      onClick={() => handleRegisterClick(job)}
                      className="w-full lg:w-auto bg-burgundy hover:bg-burgundy-light text-cream px-6 py-3 text-xs font-mono tracking-widest uppercase transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                    >
                      Register Interest
                    </button>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>

            {/* No Jobs Found Fallback */}
            {filteredJobs.length === 0 && (
              <div className="text-center py-16 bg-cream border border-burgundy/10 rounded-sm space-y-4">
                <Briefcase className="w-12 h-12 text-burgundy/30 mx-auto" />
                <h4 className="font-display text-xl font-bold text-burgundy">No Matching Positions Found</h4>
                <p className="text-sm text-charcoal-light max-w-md mx-auto">
                  We are continually managing confidential mandates. Please clear your search or select "All Disciplines" to view broader roles, or contact our Mayfair office directly.
                </p>
                <button 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedDept("All");
                    setSelectedLoc("All");
                  }} 
                  className="bg-burgundy text-cream px-5 py-2.5 text-xs font-mono uppercase tracking-widest hover:bg-burgundy-light transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* REGISTRATION MODAL FORM */}
      <AnimatePresence>
        {isRegistering && selectedJob && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Dark glass backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRegistering(false)}
              className="fixed inset-0 bg-burgundy-dark/60 backdrop-blur-sm"
            />

            {/* Modal Card content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-cream border-2 border-burgundy p-6 md:p-10 max-w-2xl w-full rounded-sm shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsRegistering(false)}
                className="absolute top-4 right-4 text-burgundy hover:text-burgundy-light p-1 cursor-pointer transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Main content split: Input vs Success states */}
              {!registerSuccess ? (
                <form onSubmit={handleRegisterSubmit} className="space-y-6">
                  
                  {/* Decorative Heraldry on Modal Header */}
                  <div className="text-center space-y-1.5 pb-4 border-b border-burgundy/15">
                    <p className="font-mono text-[10px] tracking-[0.25em] text-burgundy uppercase">CONFIDENTIAL REGISTER OF INTEREST</p>
                    <h3 className="font-display text-2xl font-bold text-burgundy">Taylor Hawkes Practice</h3>
                    
                    {/* Selected job credentials header */}
                    <div className="bg-burgundy/5 border border-burgundy/10 p-3 mt-3 rounded text-left flex justify-between items-center gap-4">
                      <div>
                        <span className="font-mono text-[9px] text-burgundy uppercase font-semibold">{selectedJob.reference}</span>
                        <h4 className="font-display text-base font-bold text-charcoal leading-tight">{selectedJob.title}</h4>
                        <p className="text-xs text-charcoal-light font-mono mt-0.5">{selectedJob.location} • {selectedJob.salary}</p>
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-burgundy uppercase font-semibold bg-cream border border-burgundy/20 px-2.5 py-1 shrink-0">
                        {selectedJob.department}
                      </span>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Full Name <span className="text-burgundy">*</span></label>
                      <input 
                        type="text" 
                        required 
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="e.g. Alistair Sterling FCA" 
                        className="w-full p-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Email Address <span className="text-burgundy">*</span></label>
                      <input 
                        type="email" 
                        required 
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="e.g. sterling@co.co.uk" 
                        className="w-full p-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Telephone <span className="text-burgundy">*</span></label>
                      <input 
                        type="tel" 
                        required 
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="e.g. +44 7911 123456" 
                        className="w-full p-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Area of Expertise <span className="text-burgundy">*</span></label>
                      <select 
                        value={regExpertise}
                        onChange={(e) => setRegExpertise(e.target.value)}
                        className="w-full p-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm text-charcoal cursor-pointer"
                      >
                        <option value="Audit & Assurance">Audit & Assurance</option>
                        <option value="Insolvency & Restructuring">Insolvency & Restructuring</option>
                        <option value="Corporate Tax">Corporate Tax</option>
                        <option value="Private Client Tax">Private Client Tax</option>
                        <option value="Corporate Legal">Corporate/Commercial Law</option>
                        <option value="Real Estate Law">Real Estate Law</option>
                        <option value="Family Law">Family Law</option>
                        <option value="Employment Law">Employment Law</option>
                        <option value="Risk & Compliance">Risk & Compliance</option>
                        <option value="Other Advisory">Other Advisory</option>
                      </select>
                    </div>
                  </div>

                  {/* CV Upload - Styled Drag and Drop Area */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Curriculum Vitae (PDF/Docx)</label>
                    <div 
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-sm p-6 text-center cursor-pointer transition-all ${
                        cvDragOver ? "border-burgundy bg-burgundy/5 scale-[0.99]" : "border-burgundy/20 hover:border-burgundy/50 hover:bg-burgundy/5"
                      }`}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                        className="hidden" 
                      />
                      <Upload className="w-8 h-8 text-burgundy/40 mx-auto mb-2" />
                      {regCV ? (
                        <div className="space-y-1">
                          <p className="font-mono text-sm text-burgundy font-semibold flex items-center justify-center gap-1.5">
                            <FileText className="w-4 h-4" /> {regCV.name}
                          </p>
                          <p className="text-xs text-charcoal-light">{(regCV.size / 1024 / 1024).toFixed(2)} MB • Click to replace file</p>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-charcoal">Drag & Drop CV or <span className="text-burgundy underline">Browse Files</span></p>
                          <p className="text-xs text-charcoal-light">Secure sandbox transmission. Direct upload to Senior Advisory partner.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message box */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Cover Message (Optional)</label>
                    <textarea 
                      rows={3}
                      value={regMessage}
                      onChange={(e) => setRegMessage(e.target.value)}
                      placeholder="Outline any key client achievements or notice periods..."
                      className="w-full p-3 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm resize-none"
                    />
                  </div>

                  {/* Submission actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button 
                      type="submit" 
                      disabled={submitting}
                      className="flex-1 bg-burgundy text-cream py-3.5 text-xs font-mono tracking-widest uppercase hover:bg-burgundy-light transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                          Securing Connection...
                        </>
                      ) : (
                        <>
                          Submit Credentials
                          <ShieldCheck className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setIsRegistering(false)}
                      className="border border-burgundy/30 hover:border-burgundy hover:bg-burgundy/5 text-burgundy px-6 py-3.5 text-xs font-mono tracking-widest uppercase transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                </form>
              ) : (
                /* Success screen */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center space-y-6"
                >
                  {/* Wax-seal Checkmark styling */}
                  <div className="w-20 h-20 bg-burgundy rounded-full mx-auto flex items-center justify-center text-cream relative shadow-lg">
                    <div className="absolute inset-1.5 border border-dashed border-cream/30 rounded-full" />
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-2xl font-bold text-burgundy uppercase tracking-wider">Credentials Lodged Successfully</h3>
                    <div className="w-16 h-px bg-burgundy/30 mx-auto" />
                    <p className="text-base text-charcoal max-w-md mx-auto leading-relaxed">
                      Thank you for registering your interest. You have been subscribed to the Taylor Hawkes Global newsletter.
                    </p>
                    <p className="text-xs text-charcoal-light max-w-sm mx-auto font-mono uppercase tracking-wider">
                      Reference: {selectedJob.reference} • Safe custody established.
                    </p>
                  </div>

                  <div className="pt-6">
                    <button 
                      type="button"
                      onClick={() => setIsRegistering(false)}
                      className="bg-burgundy text-cream hover:bg-burgundy-light px-8 py-3 text-xs font-mono tracking-widest uppercase transition-colors shadow-md hover:shadow-lg cursor-pointer"
                    >
                      Return to Portal
                    </button>
                  </div>
                </motion.div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* OFFICE LOCATIONS SECTION */}
      <section id="offices" className="py-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-burgundy uppercase block">GLOBAL FINANCIAL HUBS</span>
          <h3 className="font-display text-3xl font-bold text-burgundy tracking-tight">Our Offices</h3>
          <p className="text-sm md:text-base text-charcoal-light max-w-lg mx-auto font-serif">
            Consultation with senior partners is available strictly by prior arrangement at our primary national offices.
          </p>
          <div className="w-24 h-1 bg-burgundy mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Office London */}
          <div className="bg-cream-light border border-burgundy/15 p-8 relative rounded-sm shadow-md hover:shadow-lg transition-shadow overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Building className="w-32 h-32 text-burgundy" />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-burgundy font-bold block mb-2">HEADQUARTERS</span>
            <h4 className="font-display text-xl font-bold text-charcoal mb-4">United Kingdom</h4>
            <div className="space-y-3 text-sm text-charcoal-light font-serif">
              <p>3rd Floor, Vantage House<br />6-7 Claydons Ln, Rayleigh<br />SS6 7UP, UK</p>
              <div className="pt-4 space-y-1.5 font-mono text-xs">
                <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-burgundy" /> +44 203 887 1110</p>
                <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-burgundy" /> info@taylorhawkes.com</p>
                <p className="flex items-center gap-2 text-[11px]"><Clock className="w-3.5 h-3.5 text-burgundy" /> Mon - Fri: 08:30 - 18:00</p>
              </div>
            </div>
          </div>

          {/* Office Manchester */}
          <div className="bg-cream-light border border-burgundy/15 p-8 relative rounded-sm shadow-md hover:shadow-lg transition-shadow overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Building className="w-32 h-32 text-burgundy" />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-burgundy font-bold block mb-2">MIDLANDS & NORTH</span>
            <h4 className="font-display text-xl font-bold text-charcoal mb-4">Manchester</h4>
            <div className="space-y-3 text-sm text-charcoal-light font-serif">
              <p>82 Deansgate<br />Manchester<br />M3 2ER</p>
              <div className="pt-4 space-y-1.5 font-mono text-xs">
                <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-burgundy" /> +44 (0) 161 956 0412</p>
                <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-burgundy" /> manchester@taylorhawkes.co.uk</p>
                <p className="flex items-center gap-2 text-[11px]"><Clock className="w-3.5 h-3.5 text-burgundy" /> Mon - Fri: 08:30 - 18:00</p>
              </div>
            </div>
          </div>

          {/* Office Bristol */}
          <div className="bg-cream-light border border-burgundy/15 p-8 relative rounded-sm shadow-md hover:shadow-lg transition-shadow overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Building className="w-32 h-32 text-burgundy" />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-burgundy font-bold block mb-2">WEST & SOUTH WALES</span>
            <h4 className="font-display text-xl font-bold text-charcoal mb-4">Bristol</h4>
            <div className="space-y-3 text-sm text-charcoal-light font-serif">
              <p>11 Colston Avenue<br />Bristol<br />BS1 4UA</p>
              <div className="pt-4 space-y-1.5 font-mono text-xs">
                <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-burgundy" /> +44 (0) 117 904 0281</p>
                <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-burgundy" /> bristol@taylorhawkes.co.uk</p>
                <p className="flex items-center gap-2 text-[11px]"><Clock className="w-3.5 h-3.5 text-burgundy" /> Mon - Fri: 08:30 - 18:00</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section id="contact" className="bg-cream-light border-t border-burgundy/10 py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center space-y-4 mb-12">
            <span className="text-xs font-mono tracking-[0.3em] text-burgundy uppercase block">SECURE ENQUIRY FOR DISCREET INITIATIVES</span>
            <h3 className="font-display text-3xl font-bold text-burgundy tracking-tight">Initiate Consultation</h3>
            <p className="text-sm md:text-base text-charcoal-light max-w-md mx-auto font-serif">
              Connect with a senior lead partner regarding corporate scaling requirements or direct representation.
            </p>
            <div className="w-24 h-1 bg-burgundy mx-auto mt-4" />
          </div>

          <div className="bg-cream border border-burgundy/15 p-8 md:p-12 rounded-sm shadow-lg relative">
            
            {!contactSuccess ? (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Your Full Name <span className="text-burgundy">*</span></label>
                    <input 
                      type="text" 
                      required 
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Eleanor Thorne KC" 
                      className="w-full p-3.5 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Your Email Address <span className="text-burgundy">*</span></label>
                    <input 
                      type="email" 
                      required 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="e.g. eleanor@thorne.co.uk" 
                      className="w-full p-3.5 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Subject of Enquiry <span className="text-burgundy">*</span></label>
                  <select 
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full p-3.5 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm text-charcoal cursor-pointer"
                  >
                    <option value="Job Seekers Advisory">Job Seekers Advisory (Confidential Career Move)</option>
                    <option value="Client Partnership Enquiry">Client Partnership Enquiry (Firm Scaling)</option>
                    <option value="Regulatory Audits Enquiries">Regulatory Compliance & Audits Inquiry</option>
                    <option value="Other Advisory Projects">Other General Advisory Enquiries</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-charcoal">Your Message <span className="text-burgundy">*</span></label>
                  <textarea 
                    rows={5}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Provide a discrete synopsis of your query. Do not transmit sensitive proprietary client material here."
                    className="w-full p-3.5 bg-cream-light border border-burgundy/15 focus:outline-none focus:border-burgundy font-serif text-sm transition-colors rounded-sm resize-none"
                  />
                </div>

                <div className="text-center pt-2">
                  <button 
                    type="submit" 
                    disabled={contactSubmitting}
                    className="w-full sm:w-auto bg-burgundy hover:bg-burgundy-light text-cream px-10 py-4 text-xs font-mono tracking-widest uppercase transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:pointer-events-none inline-flex items-center justify-center gap-2"
                  >
                    {contactSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        Initiate Secure Contact
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-charcoal-light mt-4">
                    Strict privacy controls enforced. Direct routing to Managing Partner.
                  </p>
                </div>

              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-6"
              >
                <div className="w-16 h-16 bg-burgundy rounded-full mx-auto flex items-center justify-center text-cream relative shadow-md">
                  <div className="absolute inset-1 border border-dashed border-cream/30 rounded-full" />
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-3">
                  <h4 className="font-display text-2xl font-bold text-burgundy uppercase tracking-wider">Enquiry Dispatched</h4>
                  <div className="w-12 h-px bg-burgundy/30 mx-auto" />
                  <p className="text-base text-charcoal max-w-md mx-auto leading-relaxed">
                    Thank you for contacting Taylor Hawkes Practice. Our senior partners will review your enquiry and respond within 24 hours. You have also been subscribed to the Taylor Hawkes Global newsletter.
                  </p>
                </div>

                <div className="pt-4">
                  <button 
                    type="button" 
                    onClick={() => setContactSuccess(false)}
                    className="border border-burgundy hover:bg-burgundy/5 text-burgundy px-6 py-2.5 text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-burgundy text-cream pt-16 pb-8 px-4 md:px-8 border-t-2 border-burgundy-dark relative overflow-hidden">
        
        {/* Subtle decorative crest watermark */}
        <div className="absolute -right-24 -bottom-24 w-80 h-80 opacity-5 pointer-events-none">
          <svg className="w-full h-full text-cream" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 8C65 8 78 15 82 28C84 35 84 45 80 58C74 76 56 89 50 92C44 89 26 76 20 58C16 45 16 35 18 28C22 15 35 8 50 8Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-cream/10">
          
          {/* Logo & Intro column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <svg className="w-10 h-10 text-cream-dark" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 8C65 8 78 15 82 28C84 35 84 45 80 58C74 76 56 89 50 92C44 89 26 76 20 58C16 45 16 35 18 28C22 15 35 8 50 8Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <text x="32" y="58" fontFamily="Georgia, serif" fontSize="32" fontWeight="bold">T</text>
                <text x="46" y="63" fontFamily="Georgia, serif" fontSize="32" fontWeight="bold">H</text>
              </svg>
              <div>
                <h4 className="font-display text-lg font-bold tracking-wider text-cream uppercase">Taylor Hawkes</h4>
                <p className="text-[10px] font-mono tracking-widest text-cream-dark uppercase">Recruitment Practice</p>
              </div>
            </div>

            <p className="text-sm text-cream-dark max-w-sm leading-relaxed">
              Established in 1994, Taylor Hawkes Practice is a subsidiary of <a href="https://taylorhawkesglobal.com" target="_blank" rel="noopener noreferrer" className="text-cream hover:underline font-semibold">Taylor Hawkes Global</a>, operating as the preeminent advisory firm connecting qualified accounting, taxation, and legal professionals with UK and international corporate partnerships.
            </p>

            <div className="font-mono text-[11px] tracking-wider text-cream-dark space-y-1">
              <p>Registered Office: 3rd Floor, Vantage House, 6-7 Claydons Ln, Rayleigh, SS6 7UP</p>
              <p>Company Registration No: 02910394 • ICO Register: Z4910281</p>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-mono text-xs uppercase tracking-widest text-cream-dark font-bold">Client Advisory</h5>
            <ul className="space-y-2 text-sm text-cream-dark/85">
              <li><button onClick={() => scrollToSection("heritage")} className="hover:text-cream hover:underline text-left transition-colors">Our History & Legacy</button></li>
              <li><button onClick={() => scrollToSection("vacancies")} className="hover:text-cream hover:underline text-left transition-colors">Partner Representation Search</button></li>
              <li><button onClick={() => scrollToSection("offices")} className="hover:text-cream hover:underline text-left transition-colors">National Corporate Hubs</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="hover:text-cream hover:underline text-left transition-colors">Discreet Consultation Request</button></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-mono text-xs uppercase tracking-widest text-cream-dark font-bold">Regulatory & Legals</h5>
            <ul className="space-y-2 text-sm text-cream-dark/85 font-serif">
              <li><a href="#privacy" className="hover:text-cream hover:underline block">Privacy & GDPR Safeguards</a></li>
              <li><a href="#terms" className="hover:text-cream hover:underline block">Terms of Business Engagements</a></li>
              <li><a href="#diversity" className="hover:text-cream hover:underline block">Diversity & Equal Opportunities Policy</a></li>
              <li><a href="#anti-bribery" className="hover:text-cream hover:underline block">Anti-Bribery & Corruption Compliance</a></li>
              <li><a href="#slavery" className="hover:text-cream hover:underline block">Modern Slavery Act Disclosures</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-cream-dark tracking-wider gap-4">
          <p>© 2026 Taylor Hawkes Practice. All rights reserved. Managed globally.</p>
          <div className="flex gap-6">
            <a href="#cookies" className="hover:text-cream transition-colors">Cookie Preferences</a>
            <a href="#disclaimer" className="hover:text-cream transition-colors">SRA & Regulatory Disclaimer</a>
          </div>
        </div>

      </footer>

    </div>
  );
}
