import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GlobeSimple,
  HashStraight,
  LinkSimple,
  Tag,
  MagnifyingGlass,
  ShieldCheck,
  CaretDown,
  CaretUp,
  CopySimple,
  Info,
  CheckCircle,
  XCircle,
} from "@phosphor-icons/react";
import { cn } from "../lib/utils";

interface ParsedUrl {
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
  search: string;
  hash: string;
  params: { key: string; value: string }[];
  isValid: boolean;
  error?: string;
}

function parseUrl(input: string): ParsedUrl {
  try {
    const url = new URL(input.startsWith("http") ? input : `https://${input}`);
    const params: { key: string; value: string }[] = [];
    url.searchParams.forEach((value, key) => params.push({ key, value }));
    return {
      protocol: url.protocol,
      hostname: url.hostname,
      port: url.port,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      params,
      isValid: true,
    };
  } catch {
    return {
      protocol: "",
      hostname: "",
      port: "",
      pathname: "",
      search: "",
      hash: "",
      params: [],
      isValid: false,
      error: "Invalid URL — please check the format",
    };
  }
}

const sections = [
  { key: "protocol", label: "Protocol", icon: ShieldCheck, color: "text-emerald-500" },
  { key: "hostname", label: "Hostname", icon: GlobeSimple, color: "text-blue-500" },
  { key: "port", label: "Port", icon: Tag, color: "text-amber-500" },
  { key: "pathname", label: "Path", icon: LinkSimple, color: "text-violet-500" },
  { key: "search", label: "Query", icon: MagnifyingGlass, color: "text-rose-500" },
  { key: "hash", label: "Fragment", icon: HashStraight, color: "text-cyan-500" },
];

export default function UrlInspector() {
  const [input, setInput] = useState("https://example.com/blog?page=1&sort=asc#intro");
  const [copied, setCopied] = useState<string | null>(null);
  const parsed = useMemo(() => parseUrl(input), [input]);

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    } catch {}
  };

  const parts = [
    { key: "protocol", value: parsed.protocol },
    { key: "hostname", value: parsed.hostname },
    { key: "port", value: parsed.port },
    { key: "pathname", value: parsed.pathname },
    { key: "search", value: parsed.search },
    { key: "hash", value: parsed.hash },
  ];

  return (
    <div className="space-y-6">
      {/* Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <LinkSimple className="w-4 h-4 text-muted-foreground" />
        </div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a URL to inspect..."
          className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg text-sm font-mono placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
        />
        {parsed.isValid && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            <CheckCircle className="w-4 h-4 text-emerald-500" weight="fill" />
          </div>
        )}
        {!parsed.isValid && input && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            <XCircle className="w-4 h-4 text-destructive" weight="fill" />
          </div>
        )}
      </div>

      {/* Error */}
      <AnimatePresence>
        {!parsed.isValid && input && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-2 px-3 py-2 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive"
          >
            <Info className="w-4 h-4 shrink-0" />
            <span>{parsed.error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual URL Breakdown */}
      {parsed.isValid && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden rounded-xl border border-border bg-card"
        >
          {/* URL Preview Bar */}
          <div className="px-4 py-3 bg-muted/50 border-b border-border flex items-center gap-1.5 font-mono text-sm flex-wrap">
            {parts.map((part, i) => {
              const section = sections.find((s) => s.key === part.key);
              if (!part.value) return null;
              return (
                <motion.span
                  key={part.key}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "px-1.5 py-0.5 rounded cursor-pointer hover:ring-1 hover:ring-primary/30 transition-all",
                    section?.color
                  )}
                  onClick={() => copyToClipboard(part.value, `preview-${part.key}`)}
                >
                  {part.value.replace(/\/$/, "") || part.value}
                </motion.span>
              );
            })}
          </div>

          {/* Breakdown Table */}
          <div className="divide-y divide-border">
            {parts.map((part, i) => {
              const section = sections.find((s) => s.key === part.key);
              if (!part.value) return null;
              const Icon = section!.icon;
              return (
                <motion.div
                  key={part.key}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/30 transition-colors group"
                >
                  <Icon className={cn("w-4 h-4 shrink-0", section?.color)} weight="bold" />
                  <span className="text-xs font-medium text-muted-foreground w-20 shrink-0 uppercase tracking-wider">
                    {section?.label}
                  </span>
                  <code className="flex-1 text-sm font-mono truncate">{part.value}</code>
                  <button
                    onClick={() => copyToClipboard(part.value, part.key)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-muted rounded"
                  >
                    {copied === part.key ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500" weight="fill" />
                    ) : (
                      <CopySimple className="w-3.5 h-3.5 text-muted-foreground" />
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Query Parameters */}
      {parsed.isValid && parsed.params.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-border bg-card overflow-hidden"
        >
          <div className="px-4 py-2.5 bg-muted/50 border-b border-border flex items-center gap-2">
            <MagnifyingGlass className="w-4 h-4 text-muted-foreground" weight="bold" />
            <span className="text-sm font-medium">Query Parameters</span>
            <span className="text-xs text-muted-foreground ml-auto">
              {parsed.params.length} param{parsed.params.length !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="divide-y divide-border">
            {parsed.params.map((param, i) => (
              <motion.div
                key={param.key}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/30 transition-colors"
              >
                <span className="text-sm font-mono text-primary font-medium">{param.key}</span>
                <span className="text-muted-foreground">=</span>
                <span className="text-sm font-mono text-foreground/80">{param.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Security & Info */}
      {parsed.isValid && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-card border border-border"
        >
          {parsed.protocol === "https:" ? (
            <ShieldCheck className="w-5 h-5 text-emerald-500" weight="fill" />
          ) : (
            <XCircle className="w-5 h-5 text-amber-500" weight="fill" />
          )}
          <div className="text-sm">
            <span className="font-medium">
              {parsed.protocol === "https:" ? "Secure Connection" : "Insecure Connection"}
            </span>
            <span className="text-muted-foreground ml-2">
              {parsed.protocol === "https:"
                ? "TLS/SSL encryption active"
                : "No encryption detected"}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}