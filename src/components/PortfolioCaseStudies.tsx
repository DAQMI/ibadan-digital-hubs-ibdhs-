import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChartBar,
  ChartLineUp,
  Target,
  RocketLaunch,
  Users,
  Star,
  Clock,
  ArrowRight,
  FunnelSimple,
  MagnifyingGlass,
  Check,
  Calendar,
} from "@phosphor-icons/react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { cn } from "../lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const IMG_BASE = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/3fde0515-fb1e-4320-9004-65a468e0a791";

interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  impact: string;
  metrics: { label: string; value: string }[];
  image: string;
  year: string;
}

const projects: Project[] = [
  {
    id: "oyo-digital",
    title: "Oyo State Digital Transformation",
    client: "Oyo State Government",
    category: "government",
    description: "End-to-end digital transformation of government services across 33 local government areas, digitizing permits, tax collection, and citizen engagement.",
    impact: "Reduced processing time by 70% and increased tax revenue by 45%",
    metrics: [
      { label: "LGAs Digitized", value: "33" },
      { label: "Services Online", value: "120+" },
      { label: "Revenue Growth", value: "+45%" },
    ],
    image: `${IMG_BASE}/ibdhs-government-3c59eb83-1784572474555.webp`,
    year: "2024",
  },
  {
    id: "ibadan-trade",
    title: "Ibadan Trade Connect",
    client: "Ibadan Chamber of Commerce",
    category: "commerce",
    description: "Digital marketplace connecting 500+ local businesses to international buyers, with integrated logistics, payment, and trade finance.",
    impact: "Facilitated ₦2.5B in trade transactions in first year",
    metrics: [
      { label: "Businesses Onboarded", value: "500+" },
      { label: "Transactions", value: "₦2.5B" },
      { label: "Export Markets", value: "12" },
    ],
    image: `${IMG_BASE}/ibdhs-trade-e24c45d8-1784572474917.webp`,
    year: "2024",
  },
  {
    id: "health-connect",
    title: "Ibadan Health Connect",
    client: "Oyo State Ministry of Health",
    category: "social",
    description: "Telemedicine platform connecting 50+ primary healthcare centers to specialist hospitals, serving 200,000+ patients across the city.",
    impact: "200K+ patients served with 40% reduction in hospital visits",
    metrics: [
      { label: "Health Centers", value: "50+" },
      { label: "Patients Served", value: "200K+" },
      { label: "Visit Reduction", value: "-40%" },
    ],
    image: `${IMG_BASE}/ibdhs-healthcare-74c354e7-1784572471184.webp`,
    year: "2023",
  },
  {
    id: "energy-solar",
    title: "Ibadan Solar Initiative",
    client: "Ibadan Energy Commission",
    category: "infrastructure",
    description: "Deployment of smart solar microgrids across 20 communities, with real-time monitoring and AI-powered load balancing.",
    impact: "Powered 10,000+ homes with 95% uptime reliability",
    metrics: [
      { label: "Communities", value: "20" },
      { label: "Homes Powered", value: "10K+" },
      { label: "Uptime", value: "95%" },
    ],
    image: `${IMG_BASE}/ibdhs-energy-421c7bb1-1784572475080.webp`,
    year: "2023",
  },
  {
    id: "heritage-digital",
    title: "Olubadan Palace Digital Archive",
    client: "Olubadan Palace Council",
    category: "culture",
    description: "Digital preservation of Ibadan's royal heritage — oral histories, artifacts, and documents, accessible via an interactive web portal.",
    impact: "10,000+ artifacts digitized with global access",
    metrics: [
      { label: "Artifacts", value: "10K+" },
      { label: "Oral Histories", value: "500+" },
      { label: "Global Visitors", value: "50K+" },
    ],
    image: `${IMG_BASE}/ibdhs-ibadan-history-54d28f17-1784572472316.webp`,
    year: "2024",
  },
  {
    id: "market-data",
    title: "Ibadan Market Intelligence",
    client: "Ibadan Traders Association",
    category: "data",
    description: "Real-time market data platform tracking commodity prices, trade volumes, and consumer trends across 15 major markets in Ibadan.",
    impact: "30% better price discovery for farmers and traders",
    metrics: [
      { label: "Markets Tracked", value: "15" },
      { label: "Commodities", value: "200+" },
      { label: "Price Accuracy", value: "+30%" },
    ],
    image: `${IMG_BASE}/ibdhs-economy-4a5421f9-1784572471415.webp`,
    year: "2024",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "government", label: "Government" },
  { id: "commerce", label: "Commerce" },
  { id: "social", label: "Social" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "culture", label: "Culture" },
  { id: "data", label: "Data" },
];

// Chart data
const impactData = [
  { name: "Q1 2023", Revenue: 120, Projects: 8, Reach: 15 },
  { name: "Q2 2023", Revenue: 180, Projects: 12, Reach: 25 },
  { name: "Q3 2023", Revenue: 240, Projects: 18, Reach: 40 },
  { name: "Q4 2023", Revenue: 310, Projects: 22, Reach: 55 },
  { name: "Q1 2024", Revenue: 400, Projects: 28, Reach: 70 },
  { name: "Q2 2024", Revenue: 520, Projects: 35, Reach: 90 },
];

const pieData = [
  { name: "Government", value: 30, color: "#1e3a5f" },
  { name: "Commerce", value: 25, color: "#d4a843" },
  { name: "Social", value: 20, color: "#2d5a8e" },
  { name: "Infrastructure", value: 15, color: "#e8c55a" },
  { name: "Culture", value: 10, color: "#4a7bb5" },
];

export default function PortfolioCaseStudies() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filtered = projects.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.client.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
            <ChartBar className="w-3 h-3 mr-1" />
            Portfolio & Case Studies
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Measurable <span className="text-primary">Impact</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            From government transformation to community empowerment — see how IBDHS projects
            are reshaping Ibadan's digital landscape.
          </p>
        </motion.div>

        {/* Charts Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          {/* Growth Chart */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <ChartLineUp className="w-4 h-4 text-primary" />
                Growth Trajectory
              </CardTitle>
              <CardDescription>Revenue, projects & reach (2023–2024)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={impactData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.85 0.02 85 / 0.5)" />
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="oklch(0.55 0.03 260)" />
                    <YAxis tick={{ fontSize: 10 }} stroke="oklch(0.55 0.03 260)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Line type="monotone" dataKey="Revenue" stroke="#1e3a5f" strokeWidth={2} dot={{ fill: "#1e3a5f" }} />
                    <Line type="monotone" dataKey="Projects" stroke="#d4a843" strokeWidth={2} dot={{ fill: "#d4a843" }} />
                    <Line type="monotone" dataKey="Reach" stroke="#2d5a8e" strokeWidth={2} dot={{ fill: "#2d5a8e" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Sector Distribution */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                Impact by Sector
              </CardTitle>
              <CardDescription>Project distribution across sectors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-56 flex items-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="hidden sm:block space-y-2 text-xs">
                  {pieData.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="text-muted-foreground">{entry.name}</span>
                      <span className="font-medium">{entry.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col sm:flex-row items-center gap-3 mb-8"
        >
          <div className="relative w-full sm:w-72">
            <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects or clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring/50 transition-all"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={cn(
                  "group relative rounded-xl border border-border/50 bg-card overflow-hidden transition-all hover:shadow-lg hover:border-primary/20",
                  selectedProject === project.id && "ring-2 ring-primary/30"
                )}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-[10px] capitalize">
                      {project.category}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold mb-1">{project.title}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{project.client}</p>
                  <p className="text-xs text-muted-foreground/70 leading-relaxed mb-3 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="flex gap-3 mb-3">
                    {project.metrics.slice(0, 3).map((m) => (
                      <div key={m.label} className="text-center">
                        <p className="text-xs font-bold text-primary">{m.value}</p>
                        <p className="text-[9px] text-muted-foreground">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                    className="text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                  >
                    View case study
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  {/* Expanded detail */}
                  <AnimatePresence>
                    {selectedProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-border/50"
                      >
                        <p className="text-xs font-medium mb-2 flex items-center gap-1">
                          <Check className="w-3 h-3 text-green-500" weight="bold" />
                          Impact
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {project.impact}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No projects match your search.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
            >
              Reset filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}