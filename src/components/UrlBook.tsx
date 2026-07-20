import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookmarkSimple,
  ClockCounterClockwise,
  DotsThreeVertical,
  CopySimple,
  CheckCircle,
  TrashSimple,
  PushPinSimple,
  PlusCircle,
  WifiHigh,
  GlobeSimple,
  TerminalWindow,
  NavigationArrow,
  ArrowElbowDownRight,
  Info,
} from "@phosphor-icons/react";
import { cn } from "../lib/utils";

interface Bookmark {
  id: string;
  url: string;
  title: string;
  tags: string[];
  pinned: boolean;
  createdAt: Date;
}

type DnsTab = "what-is" | "lookup" | "records";

const dnsLessons: Record<DnsTab, { title: string; content: string; icon: React.ElementType }> = {
  "what-is": {
    title: "What is DNS?",
    icon: GlobeSimple,
    content:
      "The Domain Name System (DNS) is the internet's phonebook. It translates human-readable domain names (like example.com) into machine-readable IP addresses (like 93.184.216.34). Without DNS, you'd have to memorize numbers for every website you visit.",
  },
  lookup: {
    title: "How Lookups Work",
    icon: NavigationArrow,
    content:
      "When you type a URL, your browser first checks its local cache, then asks your ISP's recursive resolver. The resolver queries the root nameserver, then the TLD server (.com, .org), then the authoritative nameserver for the domain. The response cascades back — usually in milliseconds.",
  },
  records: {
    title: "Record Types",
    icon: TerminalWindow,
    content:
      "A (IPv4 address), AAAA (IPv6 address), CNAME (canonical name alias), MX (mail exchange), TXT (arbitrary text, often used for verification), NS (nameserver), and SOA (start of authority). Each record type serves a specific purpose in the DNS ecosystem.",
  },
};

const mockBookmarks: Bookmark[] = [
  {
    id: "1",
    url: "https://developer.mozilla.org",
    title: "MDN Web Docs",
    tags: ["docs", "web", "reference"],
    pinned: true,
    createdAt: new Date("2024-12-01"),
  },
  {
    id: "2",
    url: "https://github.com",
    title: "GitHub",
    tags: ["code", "git"],
    pinned: true,
    createdAt: new Date("2024-11-15"),
  },
  {
    id: "3",
    url: "https://stackoverflow.com",
    title: "Stack Overflow",
    tags: ["community", "help"],
    pinned: false,
    createdAt: new Date("2024-10-20"),
  },
  {
    id: "4",
    url: "https://news.ycombinator.com",
    title: "Hacker News",
    tags: ["news", "tech"],
    pinned: false,
    createdAt: new Date("2024-09-05"),
  },
];

export default function UrlBook() {
  const [activeTab, setActiveTab] = useState<"bookmarks" | "dns">("bookmarks");
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(mockBookmarks);
  const [dnsTab, setDnsTab] = useState<DnsTab>("what-is");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [newUrl, setNewUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const togglePin = (id: string) => {
    setBookmarks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, pinned: !b.pinned } : b))
    );
  };

  const deleteBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
    setMenuOpen(null);
  };

  const addBookmark = () => {
    if (!newUrl.trim() || !newTitle.trim()) return;
    const id = crypto.randomUUID?.() || `${Date.now()}`;
    setBookmarks((prev) => [
      {
        id,
        url: newUrl.startsWith("http") ? newUrl : `https://${newUrl}`,
        title: newTitle,
        tags: [],
        pinned: false,
        createdAt: new Date(),
      },
      ...prev,
    ]);
    setNewUrl("");
    setNewTitle("");
    setShowAddForm(false);
  };

  const copyUrl = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {}
  };

  const sortedBookmarks = [...bookmarks].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  const pinnedCount = bookmarks.filter((b) => b.pinned).length;

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="flex items-center gap-1 p-1 bg-muted rounded-xl">
        <button
          onClick={() => setActiveTab("bookmarks")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "bookmarks"
              ? "bg-card shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <BookmarkSimple className="w-4 h-4" weight={activeTab === "bookmarks" ? "fill" : "regular"} />
          <span>Bookmarks</span>
        </button>
        <button
          onClick={() => setActiveTab("dns")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "dns"
              ? "bg-card shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <WifiHigh className="w-4 h-4" weight={activeTab === "dns" ? "fill" : "regular"} />
          <span>DNS Education</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* Bookmarks Tab */}
        {activeTab === "bookmarks" && (
          <motion.div
            key="bookmarks"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookmarkSimple className="w-5 h-5 text-primary" weight="fill" />
                <span className="text-sm font-medium">
                  {bookmarks.length} bookmark{bookmarks.length !== 1 ? "s" : ""}
                </span>
                {pinnedCount > 0 && (
                  <span className="text-xs text-muted-foreground">
                    · {pinnedCount} pinned
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors"
              >
                <PlusCircle className="w-4 h-4" weight="bold" />
                <span>Add</span>
              </button>
            </div>

            {/* Add Form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 rounded-xl border border-border bg-card space-y-2.5">
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Title"
                      className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <input
                      type="text"
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="URL (e.g. example.com)"
                      className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setShowAddForm(false)}
                        className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={addBookmark}
                        disabled={!newUrl.trim() || !newTitle.trim()}
                        className="px-4 py-1.5 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bookmark List */}
            {sortedBookmarks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <BookmarkSimple className="w-10 h-10 text-muted-foreground/30 mb-3" />
                <p className="text-sm text-muted-foreground">No bookmarks yet</p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Add your first bookmark above
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {sortedBookmarks.map((bookmark, i) => (
                  <motion.div
                    key={bookmark.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="group relative flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card hover:border-primary/20 hover:shadow-sm transition-all"
                  >
                    {/* Pin indicator */}
                    <button
                      onClick={() => togglePin(bookmark.id)}
                      className="shrink-0"
                    >
                      <PushPinSimple
                        className={cn(
                          "w-4 h-4 transition-colors",
                          bookmark.pinned
                            ? "text-primary rotate-45"
                            : "text-muted-foreground/40 group-hover:text-muted-foreground"
                        )}
                        weight={bookmark.pinned ? "fill" : "regular"}
                      />
                    </button>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium truncate">
                          {bookmark.title}
                        </span>
                        {bookmark.tags.length > 0 && (
                          <div className="hidden sm:flex items-center gap-1">
                            {bookmark.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-1.5 py-0.5 text-[10px] font-medium bg-accent text-accent-foreground rounded"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="text-xs font-mono text-muted-foreground truncate mt-0.5">
                        {bookmark.url}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => copyUrl(bookmark.url, bookmark.id)}
                        className="p-1.5 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
                      >
                        {copiedId === bookmark.id ? (
                          <CheckCircle className="w-4 h-4 text-emerald-500" weight="fill" />
                        ) : (
                          <CopySimple className="w-4 h-4 text-muted-foreground" />
                        )}
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setMenuOpen(menuOpen === bookmark.id ? null : bookmark.id)}
                          className="p-1.5 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <DotsThreeVertical className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <AnimatePresence>
                          {menuOpen === bookmark.id && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="absolute right-0 top-full mt-1 w-36 py-1 bg-card border border-border rounded-xl shadow-lg z-10"
                            >
                              <button
                                onClick={() => togglePin(bookmark.id)}
                                className="flex items-center gap-2 w-full px-3 py-1.5 text-sm hover:bg-muted transition-colors"
                              >
                                <PushPinSimple className="w-3.5 h-3.5" />
                                {bookmark.pinned ? "Unpin" : "Pin"}
                              </button>
                              <button
                                onClick={() => deleteBookmark(bookmark.id)}
                                className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                              >
                                <TrashSimple className="w-3.5 h-3.5" />
                                Delete
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* DNS Education Tab */}
        {activeTab === "dns" && (
          <motion.div
            key="dns"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* Sub-tabs */}
            <div className="flex gap-1.5">
              {(Object.entries(dnsLessons) as [DnsTab, typeof dnsLessons["what-is"]][]).map(
                ([key, lesson]) => {
                  const Icon = lesson.icon;
                  return (
                    <button
                      key={key}
                      onClick={() => setDnsTab(key)}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                        dnsTab === key
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{lesson.title}</span>
                    </button>
                  );
                }
              )}
            </div>

            {/* Content Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={dnsTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="rounded-xl border border-border bg-card overflow-hidden"
              >
                <div className="flex items-start gap-3 p-5">
                  <div className="p-2.5 rounded-lg bg-primary/10 shrink-0">
                    {(() => {
                      const Icon = dnsLessons[dnsTab].icon;
                      return <Icon className="w-5 h-5 text-primary" />;
                    })()}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold">{dnsLessons[dnsTab].title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {dnsLessons[dnsTab].content}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* DNS Fun Fact */}
            <div className="flex items-start gap-2.5 px-4 py-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-600 dark:text-amber-400 leading-relaxed">
                DNS resolution typically happens in under 100ms. The global DNS system handles
                trillions of queries per day across millions of nameservers worldwide.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}