// Mocked Querybase ingestion pipeline.
// In production these types mirror your API contract; swap `classify` + the
// commit timers in QuerybaseWidget for real fetch() calls to /api/sites/:id/ask.

export type Sender = "user" | "agent";

export type EventStatus =
  | "classifying"
  | "extracting"
  | "committing"
  | "retrying"
  | "committed"
  | "failed";

export interface Classification {
  topic: string;
  metric: string;
  confidence: number; // 0..1
  answered: boolean;
  reply: string;
}

export interface ChatMessage {
  mid: number;
  sender: Sender;
  text: string;
  status?: "syncing" | "delivered";
  eventId?: number;
}

export interface IngestEvent {
  id: number;
  mid: number;
  text: string;
  ts: number;
  status: EventStatus;
  attempts: number;
  topic: string;
  metric: string;
  confidence: number;
  answered: boolean;
  ledgerId?: string;
}

export interface LedgerRow {
  id: string;
  metric: string;
  conf: string;
}

// Deterministic stand-in for the classifier + answerer stages.
export function classify(text: string): Classification {
  const t = text.toLowerCase();
  if (/\border|ship|track|deliver/.test(t))
    return {
      topic: "Orders",
      metric: "order_status_request",
      confidence: 0.91,
      answered: true,
      reply:
        "Order #4821 shipped Tuesday and is out for delivery today. Anything else on that order?",
    };
  if (/\bspec|datasheet|doc|manual|calibrat/.test(t))
    return {
      topic: "Documentation",
      metric: "spec_lookup",
      confidence: 0.87,
      answered: true,
      reply:
        "The spec sheet and calibration docs live under Resources → Documentation. Want a direct link to a product?",
    };
  if (/\bprice|cost|quote|pricing|\$/.test(t))
    return {
      topic: "Pricing",
      metric: "pricing_inquiry",
      confidence: 0.79,
      answered: true,
      reply:
        "Standard starts at $49/mo; volume pricing applies above 10k queries. Want the full breakdown?",
    };
  if (/\?$/.test(text.trim()) || /\bwhen|why|how|can you|does it/.test(t))
    return {
      topic: "Uncategorized",
      metric: "unmet_demand",
      confidence: 0.38,
      answered: false,
      reply:
        "I don't have a confident answer for that yet — I've logged it so the team can add coverage.",
    };
  return {
    topic: "General",
    metric: "general_inquiry",
    confidence: 0.62,
    answered: true,
    reply: "Happy to help — could you tell me a bit more about what you need?",
  };
}

export const BRAND_SWATCHES = [
  { name: "Teal", color: "#2f6f8f" },
  { name: "Ink", color: "#3a4654" },
  { name: "Amber", color: "#b0702f" },
  { name: "Green", color: "#2f7d5b" },
];

export const PRODUCTS = [
  { sku: "SPX-400", name: "Spectra X400 Spectrometer", spec: "190–1100nm · ±0.3nm" },
  { sku: "CAL-12", name: "Calibration Standard Set", spec: "NIST-traceable · 12 pc" },
  { sku: "BCH-7", name: "Bench Tooling Kit", spec: "Modular · stainless" },
];