import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Article,
  ArrowRight,
  Calendar,
  Clock,
  ClockAfternoon,
  MagnifyingGlass,
  Tag,
  TrendUp,
  Heart,
  BookmarkSimple,
  ShareNetwork,
} from "@phosphor-icons/react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { cn } from "../lib/utils";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  role: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
}

const IMG_BASE = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/3fde0515-fb1e-4320-9004-65a468e0a791";

const blogPosts: BlogPost[] = [
  {
    id: "digital-transformation-oyo",
    title: "How Oyo State is Leading Nigeria's Digital Transformation",
    excerpt: "From digitizing government services to empowering local businesses, Oyo State's digital agenda is a blueprint for emerging economies across Africa.",
    author: "Dr. Adebayo Ogunlesi",
    role: "Chief Digital Officer, IBDHS",
    date: "Dec 12, 2024",
    readTime: "8 min read",
    category: "Government",
    tags: ["digital transformation", "government", "Oyo State", "policy"],
    image: `${IMG_BASE}/ibdhs-government-3c59eb83-1784572474555.webp`,
    featured: true,
  },
  {
    id: "future-of-trading",
    title: "The Future of Digital Trading in Ibadan's Markets",
    excerpt: "Traditional markets meet modern technology — how Ibadan's traders are embracing digital platforms to reach global buyers and secure better prices.",
    author: "Chinwe Okafor",
    role: "Head of Trading, IBDHS",
    date: "Nov 28, 2024",
    readTime: "6 min read",
    category: "Commerce",
    tags: ["trading", "markets", "digital commerce", "Ibadan"],
    image: `${IMG_BASE}/ibdhs-trade-e24c45d8-1784572474917.webp`,
    featured: false,
  },
  {
    id: "telemedicine-ibadan",
    title: "Telemedicine is Transforming Healthcare Access in Ibadan",
    excerpt: "How IBDHS's Health Connect platform is bringing specialist healthcare to underserved communities across Ibadan's 11 local government areas.",
    author: "Dr. Funmi Adewale",
    role: "Health Director, IBDHS",
    date: "Nov 15, 2024",
    readTime: "7 min read",
    category: "Health",
    tags: ["telemedicine", "healthcare", "community health", "digital health"],
    image: `${IMG_BASE}/ibdhs-healthcare-74c354e7-1784572471184.webp`,
    featured: false,
  },
  {
    id: "solar-ibadan",
    title: "Powering Ibadan's Future: The Solar Microgrid Revolution",
    excerpt: "Community-owned solar microgrids are changing the energy landscape in Ibadan. Here's what we've learned from deploying 20 smart grids.",
    author: "Engr. Tunde Bakare",
    role: "Energy Lead, IBDHS",
    date: "Oct 30, 2024",
    readTime: "5 min read",
    category: "Infrastructure",
    tags: ["energy", "solar", "infrastructure", "sustainability"],
    image: `${IMG_BASE}/ibdhs-energy-421c7bb1-1784572475080.webp`,
    featured: false,
  },
  {
    id: "heritage-preservation",
    title: "Preserving Ibadan's Royal Heritage in the Digital Age",
    excerpt: "The Olubadan Palace Digital Archive project is safeguarding centuries of Yoruba history through cutting-edge digitization technology.",
    author: "Prince Adeola Oyelese",
    role: "Cultural Heritage Lead, IBDHS",
    date: "Oct 18, 2024",
    readTime: "9 min read",
    category: "Culture",
    tags: ["heritage", "culture", "Yoruba", "digital archive"],
    image: `${IMG_BASE}/ibdhs-ibadan-history-54d28f17-1784572472316.webp`,
    featured: false,
  },
  {
    id: "economic-growth",
    title: "Ibadan's Economy: Data-Driven Insights for Growth",
    excerpt: "Our Market Intelligence platform reveals key trends driving Ibadan's economic renaissance — from cocoa exports to tech startups.",
    author: "Moses Adeyemi",
    role: "Economic Analyst, IBDHS",
    date: "Oct 5, 2024",
    readTime: "6 min read",
    category: "Economy",
    tags: ["economy", "data", "market intelligence", "growth"],
    image: `${IMG_BASE}/ibdhs-economy-4a5421f9-1784572471415.webp`,
    featured: false,
  },
];

const categories = ["All", "Government", "Commerce", "Health", "Infrastructure", "Culture", "Economy"];

export default function BlogSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);

  const filtered = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featured = blogPosts.find((p) => p.featured);

  return (
    <section id="blog" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
            <Article className="w-3 h-3 mr-1" weight="bold" />
            Insights & Stories
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Latest from <span className="text-primary">IBDHS</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Deep dives, case studies, and thought leadership on Ibadan's digital transformation
            journey — from our team of experts on the ground.
          </p>
        </motion.div>

        {/* Featured Post */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="mb-10"
          >
            <div className="group relative rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all">
              <div className="grid md:grid-cols-2">
                <div className="aspect-video md:aspect-auto overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <Badge className="w-fit mb-3 bg-primary/10 text-primary border-primary/20">
                    Featured
                  </Badge>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
                    {featured.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {featured.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {featured.readTime}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {featured.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      {featured.author.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-xs font-medium">{featured.author}</p>
                      <p className="text-[10px] text-muted-foreground">{featured.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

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
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring/50 transition-all"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => {
              const isSaved = savedPosts.includes(post.id);
              const isLiked = likedPosts.includes(post.id);
              return (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group relative rounded-xl border border-border/50 bg-card overflow-hidden transition-all hover:shadow-lg hover:border-primary/20"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-[10px]">
                        {post.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <ClockAfternoon className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold mb-1.5 line-clamp-2">{post.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-muted text-[9px] text-muted-foreground font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                      {post.tags.length > 2 && (
                        <span className="text-[9px] text-muted-foreground">
                          +{post.tags.length - 2}
                        </span>
                      )}
                    </div>

                    {/* Author & actions */}
                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[8px] font-bold text-primary">
                          {post.author.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="text-[10px] text-muted-foreground">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            setLikedPosts((prev) =>
                              prev.includes(post.id)
                                ? prev.filter((id) => id !== post.id)
                                : [...prev, post.id]
                            )
                          }
                          className={cn(
                            "p-1.5 rounded-lg transition-colors",
                            isLiked ? "text-red-500 bg-red-50 dark:bg-red-950/30" : "text-muted-foreground hover:bg-muted"
                          )}
                          aria-label="Like"
                        >
                          <Heart className="w-3 h-3" weight={isLiked ? "fill" : "regular"} />
                        </button>
                        <button
                          onClick={() =>
                            setSavedPosts((prev) =>
                              prev.includes(post.id)
                                ? prev.filter((id) => id !== post.id)
                                : [...prev, post.id]
                            )
                          }
                          className={cn(
                            "p-1.5 rounded-lg transition-colors",
                            isSaved ? "text-primary bg-primary/10" : "text-muted-foreground hover:bg-muted"
                          )}
                          aria-label="Save"
                        >
                          <BookmarkSimple className="w-3 h-3" weight={isSaved ? "fill" : "regular"} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No articles match your search.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            >
              Reset filters
            </Button>
          </div>
        )}

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12 p-6 sm:p-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 text-center"
        >
          <h3 className="text-lg font-bold tracking-tight mb-2">Stay Ahead of the Curve</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
            Get weekly insights on Ibadan's digital economy, tech trends, and IBDHS hub updates
            delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-background/80"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap">
              Subscribe
              <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}