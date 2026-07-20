import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GlobeSimple,
  Buildings,
  FirstAidKit,
  CurrencyNgn,
  Lightning,
  ShoppingCart,
  Tree,
  Crown,
  Handshake,
  MapPin,
  ArrowRight,
  CaretDown,
  MagnifyingGlass,
  FunnelSimple,
  Star,
} from "@phosphor-icons/react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

interface Hub {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  color: string;
  category: string;
  features: string[];
  image: string;
}

const IMG_BASE = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/3fde0515-fb1e-4320-9004-65a468e0a791";

const hubs: Hub[] = [
  {
    id: "digital-trading",
    title: "Digital Trading Hub",
    subtitle: "Trade Smarter",
    description: "A state-of-the-art digital marketplace connecting Ibadan's traders to global opportunities. Real-time market data, secure transactions, and AI-powered analytics.",
    icon: GlobeSimple,
    color: "from-blue-600 to-indigo-600",
    category: "commerce",
    features: ["Real-time pricing", "Secure escrow", "AI analytics", "Global reach"],
    image: `${IMG_BASE}/ibdhs-digital-trading-77e87852-1784572471346.webp`,
  },
  {
    id: "market-info",
    title: "Market Information Hub",
    subtitle: "Know Your Market",
    description: "Comprehensive market intelligence platform offering data on commodity prices, trade volumes, and economic indicators across Oyo State and beyond.",
    icon: Buildings,
    color: "from-emerald-600 to-teal-600",
    category: "data",
    features: ["Commodity prices", "Trade volumes", "Economic data", "Weekly reports"],
    image: `${IMG_BASE}/ibdhs-economy-4a5421f9-1784572471415.webp`,
  },
  {
    id: "ibadan-history",
    title: "Ibadan History & Heritage Hub",
    subtitle: "Preserve & Celebrate",
    description: "Digital archive and interactive museum celebrating Ibadan's rich cultural heritage, from its founding to its modern transformation as a digital powerhouse.",
    icon: Crown,
    color: "from-amber-600 to-orange-600",
    category: "culture",
    features: ["Digital archives", "Virtual tours", "Oral histories", "Cultural events"],
    image: `${IMG_BASE}/ibdhs-ibadan-history-54d28f17-1784572472316.webp`,
  },
  {
    id: "health",
    title: "Health & Wellness Hub",
    subtitle: "Healthy City",
    description: "Digital health platform connecting residents to healthcare services, telemedicine, wellness programs, and real-time health alerts across Ibadan.",
    icon: FirstAidKit,
    color: "from-red-500 to-rose-600",
    category: "social",
    features: ["Telemedicine", "Health alerts", "Appointments", "Wellness programs"],
    image: `${IMG_BASE}/ibdhs-healthcare-74c354e7-1784572471184.webp`,
  },
  {
    id: "economy",
    title: "Economy & Investment Hub",
    subtitle: "Invest in Ibadan",
    description: "Your gateway to investment opportunities in Ibadan. Featuring business registration, investor matching, incentive tracking, and economic zone mapping.",
    icon: CurrencyNgn,
    color: "from-green-600 to-emerald-600",
    category: "commerce",
    features: ["Investor matching", "Business registration", "Incentive tracking", "Zone maps"],
    image: `${IMG_BASE}/ibdhs-economy-4a5421f9-1784572471415.webp`,
  },
  {
    id: "energy",
    title: "Energy & Infrastructure Hub",
    subtitle: "Power Forward",
    description: "Monitoring and optimizing Ibadan's energy infrastructure. Solar initiatives, grid management, and sustainable energy solutions for businesses and homes.",
    icon: Lightning,
    color: "from-yellow-500 to-amber-600",
    category: "infrastructure",
    features: ["Solar tracking", "Grid monitoring", "Sustainability", "Energy analytics"],
    image: `${IMG_BASE}/ibdhs-energy-421c7bb1-1784572475080.webp`,
  },
  {
    id: "trade",
    title: "Trade & Commerce Hub",
    subtitle: "Trade Globally",
    description: "International trade facilitation hub connecting Ibadan businesses to export markets. Documentation, logistics, and trade finance support.",
    icon: ShoppingCart,
    color: "from-purple-600 to-violet-600",
    category: "commerce",
    features: ["Export support", "Trade docs", "Logistics", "Trade finance"],
    image: `${IMG_BASE}/ibdhs-trade-e24c45d8-1784572474917.webp`,
  },
  {
    id: "government",
    title: "Government Services Hub",
    subtitle: "Digital Governance",
    description: "One-stop digital portal for government services, permits, licenses, and civic engagement. Making government accessible to every Ibadan resident.",
    icon: Buildings,
    color: "from-slate-700 to-slate-900",
    category: "governance",
    features: ["Permits online", "Digital IDs", "Civic engagement", "Service tracking"],
    image: `${IMG_BASE}/ibdhs-government-3c59eb83-1784572474555.webp`,
  },
  {
    id: "traditional",
    title: "Traditional Institution Hub",
    subtitle: "Heritage Meets Innovation",
    description: "Bridging Ibadan's traditional institutions with digital tools. Connecting the Olubadan Palace, chiefs, and community leaders to modern governance platforms.",
    icon: Crown,
    color: "from-amber-700 to-yellow-800",
    category: "culture",
    features: ["Palace portal", "Chiefs network", "Community events", "Heritage tech"],
    image: `${IMG_BASE}/ibdhs-traditional-8c584fd8-1784572475392.webp`,
  },
  {
    id: "partnerships",
    title: "Partnerships & Collaboration Hub",
    subtitle: "Together We Grow",
    description: "Collaboration platform connecting businesses, NGOs, academia, and government for impactful partnerships that drive Ibadan's digital transformation.",
    icon: Handshake,
    color: "from-cyan-600 to-blue-600",
    category: "community",
    features: ["Partner matching", "Project space", "Funding access", "Impact tracking"],
    image: `${IMG_BASE}/ibdhs-team-cf886835-1784572476026.webp`,
  },
];

const categories = [
  { id: "all", label: "All Hubs" },
  { id: "commerce", label: "Commerce" },
  { id: "culture", label: "Culture & Heritage" },
  { id: "data", label: "Data & Intelligence" },
  { id: "social", label: "Social Services" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "governance", label: "Governance" },
  { id: "community", label: "Community" },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedHub, setExpandedHub] = useState<string | null>(null);

  const filtered = hubs.filter((hub) => {
    const matchesCategory = activeCategory === "all" || hub.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      hub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hub.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
            <GlobeSimple className="w-3 h-3 mr-1" />
            Our Digital Hubs
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            10 Hubs, One <span className="text-primary">Digital Ecosystem</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Each hub is a dedicated vertical — combining technology, data, and human expertise
            to transform a key sector of Ibadan's economy and society.
          </p>
        </motion.div>

        {/* Search & Filter */}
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
              placeholder="Search hubs..."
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

        {/* Hub Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((hub, i) => {
              const HubIcon = hub.icon;
              const isExpanded = expandedHub === hub.id;
              return (
                <motion.div
                  key={hub.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className={cn(
                    "group relative rounded-xl border border-border/50 bg-card overflow-hidden transition-all hover:shadow-lg hover:border-primary/20",
                    isExpanded && "sm:col-span-2 lg:col-span-2"
                  )}
                >
                  {/* Gradient top bar */}
                  <div className={cn("h-1.5 bg-gradient-to-r", hub.color)} />

                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br text-white", hub.color)}>
                        <HubIcon className="w-5 h-5" weight="bold" />
                      </div>
                      <Badge variant="outline" className="text-[10px] capitalize">
                        {hub.category}
                      </Badge>
                    </div>

                    <h3 className="text-base font-bold tracking-tight mb-1">{hub.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                      {hub.description}
                    </p>

                    {/* Feature tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {hub.features.slice(0, isExpanded ? hub.features.length : 2).map((f) => (
                        <span key={f} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/5 text-[10px] font-medium text-primary/80">
                          {f}
                        </span>
                      ))}
                      {!isExpanded && hub.features.length > 2 && (
                        <span className="text-[10px] text-muted-foreground">+{hub.features.length - 2}</span>
                      )}
                    </div>

                    {/* Expandable image */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 rounded-lg overflow-hidden"
                        >
                          <img
                            src={hub.image}
                            alt={hub.title}
                            className="w-full aspect-video object-cover rounded-lg"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      onClick={() => setExpandedHub(isExpanded ? null : hub.id)}
                      className="mt-2 text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                    >
                      {isExpanded ? "Show less" : "Learn more"}
                      <CaretDown className={cn("w-3 h-3 transition-transform", isExpanded && "rotate-180")} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No hubs match your search criteria.</p>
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