import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SunDim,
  MoonStars,
  ArrowRight,
  MapPin,
  Phone,
  Envelope,
  PaperPlaneTilt,
  GlobeSimple,
  Check,
  Quotes,
  Star,
  List,
  X,
  MagnifyingGlass,
  CaretDown,
  CaretRight,
  ArrowUp,
  Buildings,
} from "@phosphor-icons/react";
import { Toaster } from "sonner";
import { cn } from "./lib/utils";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import Services from "./components/Services";
import PortfolioCaseStudies from "./components/PortfolioCaseStudies";
import BlogSection from "./components/BlogSection";

type Mode = "light" | "dark";

const HERO_IMG = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/3fde0515-fb1e-4320-9004-65a468e0a791/ibdhs-hero-5780b325-1784572471812.webp";
const TEAM_IMG = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/3fde0515-fb1e-4320-9004-65a468e0a791/ibdhs-team-cf886835-1784572476026.webp";

const stats = [
  { label: "Digital Hubs", value: "10", icon: Buildings },
  { label: "Years of Impact", value: "5+", icon: Star },
  { label: "Businesses Served", value: "500+", icon: GlobeSimple },
  { label: "Community Events", value: "120+", icon: ArrowRight },
];

const testimonials = [
  {
    name: "Chief Adebayo Ola",
    role: "Traditional Ruler, Ibadan",
    quote: "IBDHS has bridged the gap between our rich cultural heritage and the digital age. A true beacon for Ibadan's future.",
    rating: 5,
  },
  {
    name: "Dr. Funmi Adewale",
    role: "Healthcare Director",
    quote: "The digital health hub transformed how we reach patients across Ibadan. Accessible, efficient, and life-changing.",
    rating: 5,
  },
  {
    name: "Mr. Chidi Okonkwo",
    role: "Tech Entrepreneur",
    quote: "As a startup founder, the IBDHS ecosystem gave me everything I needed to scale — mentorship, funding access, and a thriving community.",
    rating: 5,
  },
];

const navLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Hubs" },
  { id: "portfolio", label: "Portfolio" },
  { id: "blog", label: "Insights" },
  { id: "contact", label: "Contact" },
];

function App() {
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") return stored;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "dark";
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // Scroll spy + scroll-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
      const sections = navLinks.map((l) => document.getElementById(l.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(navLinks[i].id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/20 selection:text-primary-foreground">
      <Toaster position="top-right" richColors closeButton />

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" weight="bold" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <motion.button
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => scrollTo("home")}
              className="flex items-center gap-2.5"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent">
                <GlobeSimple className="w-5 h-5 text-primary-foreground" weight="bold" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base font-bold tracking-tight leading-none">IBDHS</h1>
                <p className="text-[9px] text-muted-foreground tracking-widest uppercase mt-0.5">
                  Ibadan Digital Hubs
                </p>
              </div>
            </motion.button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-all",
                    activeSection === link.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMode}
                className="flex items-center justify-center w-9 h-9 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  {mode === "dark" ? (
                    <motion.span
                      key="sun"
                      initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <SunDim className="w-4 h-4 text-amber-400" weight="bold" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <MoonStars className="w-4 h-4 text-slate-600" weight="bold" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <List className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border/50 overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={cn(
                      "w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                      activeSection === link.id
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section id="home" className="relative min-h-screen flex items-center pt-16 sm:pt-18 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Ibadan cityscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>

        {/* Decorative Orbs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-6 px-4 py-1.5 text-xs font-medium border-primary/20 bg-primary/5 text-primary">
                <Star className="w-3 h-3 mr-1" weight="fill" />
                Ibadan's Premier Digital Ecosystem
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]"
            >
              <span className="text-foreground">Empowering Ibadan's</span>{" "}
              <span className="text-primary">Digital Future</span>
              <br />
              <span className="text-muted-foreground/80 text-2xl sm:text-3xl md:text-4xl font-normal">
                Through 10 Transformative Hubs
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              Ibadan Digital Hubs (IBDHS) is the premier gateway to digital information, trading, and marketing — connecting businesses, government, and communities across Nigeria's largest city by landmass.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Button
                size="lg"
                onClick={() => scrollTo("services")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
              >
                Explore Our Hubs
                <ArrowRight className="w-4 h-4" weight="bold" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo("portfolio")}
                className="border-border/50"
              >
                View Our Impact
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
            >
              {stats.map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <div key={stat.label} className="text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <StatIcon className="w-4 h-4 text-accent" weight="fill" />
                      <span className="text-2xl sm:text-3xl font-bold tracking-tight">{stat.value}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TRUST STRIP ===== */}
      <section className="py-12 border-y border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-center text-muted-foreground tracking-widest uppercase mb-6">
            Trusted by leaders across Ibadan
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
            {["Oyo State Govt", "UI Ibadan", "Ibadan Chamber", "Olubadan Palace", "First Bank", "Lafarge Africa"].map((name) => (
              <span key={name} className="text-sm font-semibold text-muted-foreground tracking-wide">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <Services />

      {/* ===== PORTFOLIO / CASE STUDIES ===== */}
      <PortfolioCaseStudies />

      {/* ===== BLOG / INSIGHTS ===== */}
      <BlogSection />

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 sm:py-28 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-14"
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
              <Quotes className="w-3 h-3 mr-1" />
              Testimonials
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">What Ibadan Says</h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Hear from the leaders and entrepreneurs shaping Ibadan's digital transformation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full bg-card border-border/50 hover:border-primary/20 transition-all">
                  <CardContent className="pt-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 text-accent" weight="fill" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-6 pt-4 border-t border-border/50">
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM SECTION ===== */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
                <Buildings className="w-3 h-3 mr-1" />
                Our Team
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Meet the Minds Behind IBDHS
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A passionate team of technologists, strategists, and community builders
                dedicated to transforming Ibadan into a world-class digital hub. With deep
                roots in the city and global expertise, we bridge tradition with innovation.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Strategy", "Technology", "Community", "Innovation"].map((tag) => (
                  <Badge key={tag} variant="secondary" className="px-3 py-1">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl" />
              <img
                src={TEAM_IMG}
                alt="IBDHS Team"
                className="relative w-full aspect-[4/3] object-cover rounded-2xl shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" className="py-20 sm:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-14"
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
              <PaperPlaneTilt className="w-3 h-3 mr-1" />
              Get in Touch
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Let's Connect</h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Ready to partner with Ibadan's premier digital hub? Reach out to our team.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <Card className="border-border/50">
                <CardContent className="pt-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                      <Input placeholder="Your name" className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">Email</label>
                      <Input type="email" placeholder="you@example.com" className="bg-background" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Subject</label>
                    <Input placeholder="How can we help?" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Message</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your project..."
                      className="w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] placeholder:text-muted-foreground resize-none"
                    />
                  </div>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <PaperPlaneTilt className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Our Location</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Oyo State Secretariat, Ibadan<br />
                    Oyo State, Nigeria
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Phone</h4>
                  <p className="text-sm text-muted-foreground mt-1">+234 800 IBDHS (42347)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Envelope className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Email</h4>
                  <p className="text-sm text-muted-foreground mt-1">info@ibadandigitalhubs.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <GlobeSimple className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Hours</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Mon – Fri: 8:00 AM – 6:00 PM<br />
                    Saturday: 9:00 AM – 2:00 PM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground/5 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent">
                  <GlobeSimple className="w-4 h-4 text-primary-foreground" weight="bold" />
                </div>
                <span className="text-sm font-bold">IBDHS</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Ibadan's premier digital information, trading, and marketing provider. Connecting tradition with innovation.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Hubs</h4>
              <ul className="space-y-2">
                {["Digital Trading", "Market Info", "Health Hub", "Economy", "Energy"].map((item) => (
                  <li key={item}>
                    <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                {["About Us", "Team", "Careers", "Press", "Blog"].map((item) => (
                  <li key={item}>
                    <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Legal</h4>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"].map((item) => (
                  <li key={item}>
                    <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>&copy; {new Date().getFullYear()} Ibadan Digital Hubs (IBDHS). All rights reserved.</span>
            <span className="flex items-center gap-1.5">
              Built with purpose for Ibadan
              <ArrowRight className="w-3 h-3" />
              <span className="font-mono text-primary">v2.0.0</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;