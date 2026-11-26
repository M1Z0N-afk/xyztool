import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  ExternalLink,
  Globe2,
  Layers3,
  Menu,
  MessageSquare,
  MonitorCog,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type ProductId = "exe" | "site";
type PaymentMethod = "card" | "btc";

const DISCORD_USER = "xyzroot";
const BTC_WALLET = "bc1q2kxq5m2kguq9upcch0zgkl5288cy0krazumv38";

type Product = {
  id: ProductId;
  eyebrow: string;
  title: string;
  short: string;
  price: string;
  timeline: string;
  icon: typeof MonitorCog;
  accent: string;
  deliverables: string[];
  fit: string;
};

const products: Product[] = [
  {
    id: "exe",
    eyebrow: "PRODUCT / 001",
    title: "Custom EXE",
    short: "A purpose-built Windows executable for a workflow, utility, or private tool that needs to run on desktop.",
    price: "$2,400",
    timeline: "3–6 weeks",
    icon: MonitorCog,
    accent: "copper",
    fit: "For people who want a real desktop program, not a mobile app or a generic template.",
    deliverables: [
      "Desktop product scope + technical blueprint",
      "Custom Windows EXE experience",
      "API, data, and workflow integration",
      "Installer + launch handoff",
    ],
  },
  {
    id: "site",
    eyebrow: "PRODUCT / 002",
    title: "Custom website",
    short: "A fast, opinionated website that makes your offer clear and gives it a proper home.",
    price: "$1,200",
    timeline: "1–3 weeks",
    icon: Globe2,
    accent: "bone",
    fit: "For operators who need a credible, high-converting web presence without the agency fog.",
    deliverables: [
      "Positioning + page architecture",
      "Responsive front-end build",
      "Conversion-focused sections",
      "Performance + launch handoff",
    ],
  },
];

const comparisonRows = [
  ["Best for", "Desktop tools + workflows", "Offers + launch presence"],
  ["Build window", "3–6 weeks", "1–3 weeks"],
  ["Includes", "Windows EXE + integrations", "Website + launch system"],
  ["Starting investment", "$2,400", "$1,200"],
];

function Logo() {
  return (
    <a className="wordmark" href="#top" aria-label="xyzroot home">
      <span className="wordmark-mark">x</span><span>yzroot</span><span className="wordmark-cursor">_</span>
    </a>
  );
}

function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copied", { description: value });
    } catch {
      toast.error("Copy unavailable", { description: "Select the value manually." });
    }
  };
  return <button className="copy-button" onClick={copy}><Copy size={14} /> {label}</button>;
}

function ProductCard({ product, onChoose }: { product: Product; onChoose: (id: ProductId) => void }) {
  const Icon = product.icon;
  return (
    <article className={`product-card product-card-${product.accent}`}>
      <div className="product-card-topline"><span>{product.eyebrow}</span><Icon size={20} strokeWidth={1.5} /></div>
      <div className="product-card-heading"><h3>{product.title}</h3><span className="status-chip"><span className="status-dot" /> available</span></div>
      <p className="product-short">{product.short}</p>
      <div className="product-price-row"><div><span className="label">starting at</span><strong>{product.price}</strong></div><div className="timeline"><span className="label">typical window</span><strong>{product.timeline}</strong></div></div>
      <div className="rule" />
      <p className="label deliverables-label">what’s in the work order</p>
      <ul className="deliverables">{product.deliverables.map((item) => <li key={item}><Check size={15} /> {item}</li>)}</ul>
      <p className="product-fit"><span>↳</span> {product.fit}</p>
      <Button className="choose-button" onClick={() => onChoose(product.id)}>Choose {product.title} <ArrowRight size={16} /></Button>
    </article>
  );
}

function CheckoutPanel({ product, onClose }: { product: Product; onClose: () => void }) {
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    toast.success(payment === "card" ? "Discord card request ready" : "BTC payment details ready", {
      description: payment === "card" ? `Message ${DISCORD_USER} on Discord for card instructions.` : `Pay the wallet, then send proof to ${DISCORD_USER} on Discord.`,
    });
  };
  return (
    <div className="overlay" role="presentation" onMouseDown={onClose}>
      <aside className="checkout-panel" role="dialog" aria-modal="true" aria-labelledby="checkout-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="panel-header"><div><span className="label">ORDER / {product.id === "exe" ? "001" : "002"}</span><h2 id="checkout-title">Start your {product.title}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close checkout"><X size={20} /></button></div>
        <div className="panel-summary"><div className="summary-icon">{product.id === "exe" ? <MonitorCog size={20} /> : <Globe2 size={20} />}</div><div><strong>{product.title}</strong><span>Starting at {product.price} · {product.timeline}</span></div></div>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="field-grid"><label>your name<input required name="name" placeholder="Jane Doe" /></label><label>email<input required type="email" name="email" placeholder="jane@company.com" /></label></div>
            <label>what are you building?<textarea required name="brief" rows={3} placeholder="A few lines on the goal, audience, or current stage..." /></label>
            <div className="payment-label-row"><span className="label">select payment rail</span><span className="only-note"><ShieldCheck size={14} /> only card + BTC</span></div>
            <div className="payment-options" role="group" aria-label="Payment method">
              <button type="button" className={`payment-option ${payment === "card" ? "selected" : ""}`} onClick={() => setPayment("card")}><CreditCard size={18} /><span><strong>Credit card</strong><small>through Discord only</small></span>{payment === "card" && <Check size={16} className="option-check" />}</button>
              <button type="button" className={`payment-option ${payment === "btc" ? "selected" : ""}`} onClick={() => setPayment("btc")}><span className="btc-mark">₿</span><span><strong>BTC</strong><small>pay wallet below</small></span>{payment === "btc" && <Check size={16} className="option-check" />}</button>
            </div>
            {payment === "card" ? (
              <div className="payment-disclaimer"><strong>Credit card through Discord.</strong><br />Message <b>{DISCORD_USER}</b> on Discord and he will send you the card-payment instructions. No card numbers are collected on this site.</div>
            ) : (
              <div className="btc-payment-box"><span className="label">send BTC to this wallet</span><code>{BTC_WALLET}</code><CopyButton value={BTC_WALLET} label="Copy wallet" /><p>After payment, message <b>{DISCORD_USER}</b> on Discord with proof of payment.</p></div>
            )}
            <Button type="submit" className="submit-order">{payment === "card" ? "Continue through Discord" : "I’ll pay with BTC"} <ArrowRight size={16} /></Button>
            <p className="secure-note"><ShieldCheck size={14} /> No other payment methods are available.</p>
          </form>
        ) : (
          <div className="success-state"><div className="success-mark"><Check size={24} /></div><span className="label">NEXT STEP</span><h3>{payment === "card" ? `Message ${DISCORD_USER} on Discord.` : "Pay, then send proof."}</h3><p>{payment === "card" ? `Credit-card payment is handled only through Discord. Send your product name to ${DISCORD_USER} and ask for the card instructions.` : `Send BTC to the wallet above, then message ${DISCORD_USER} on Discord with proof of the payment so he can confirm your order.`}</p>{payment === "btc" && <div className="success-wallet"><span className="label">BTC WALLET</span><code>{BTC_WALLET}</code><CopyButton value={BTC_WALLET} label="Copy wallet" /></div>}<MessageCopy product={product} payment={payment} /><Button variant="outline" className="close-after" onClick={onClose}>Back to offerings</Button></div>
        )}
      </aside>
    </div>
  );
}

function MessageCopy({ product, payment }: { product: Product; payment: PaymentMethod }) {
  const message = payment === "btc" ? `Hey ${DISCORD_USER} — I paid BTC for the ${product.title}. Here is my proof of payment: ` : `Hey ${DISCORD_USER} — I’m interested in the ${product.title} (${product.price} starting). Please send me the credit-card payment instructions.`;
  const copyMessage = async () => {
    try { await navigator.clipboard.writeText(message); toast.success("Discord message copied", { description: `Paste it to ${DISCORD_USER}.` }); }
    catch { toast.error("Copy unavailable", { description: `Select the message and send it to ${DISCORD_USER}.` }); }
  };
  return <button className="message-copy" onClick={copyMessage}><Copy size={16} /><span>{message}</span></button>;
}

function ContactBlock() {
  const [message, setMessage] = useState("");
  const prepared = useMemo(() => message.trim() || `Hey ${DISCORD_USER} — I have a project in mind and want to talk scope, timing, and payment.`, [message]);
  const copyContact = async () => {
    try { await navigator.clipboard.writeText(prepared); toast.success("Discord message copied", { description: `Send it to ${DISCORD_USER}.` }); }
    catch { toast.error("Copy unavailable", { description: `Your message is ready for ${DISCORD_USER}.` }); }
  };
  return (
    <section className="contact-block" id="contact">
      <div className="contact-copy"><span className="label">DISCORD CONTACT</span><h2>Talk to <span>{DISCORD_USER}</span>.</h2><p>That’s the person to message for project questions, credit-card instructions, or BTC payment confirmation.</p><div className="discord-line"><span className="discord-mark">◈</span><div><span className="label">DISCORD USER</span><strong>{DISCORD_USER}</strong></div><CopyButton value={DISCORD_USER} label="Copy user" /></div></div>
      <div className="contact-form-wrap"><label className="label" htmlFor="contact-message">write your Discord message</label><textarea id="contact-message" rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder={`I’m building...`} /><div className="contact-form-footer"><span className="micro-note"><MessageSquare size={14} /> ready for Discord</span><Button onClick={copyContact}>Copy message <Copy size={15} /></Button></div></div>
    </section>
  );
}

export default function Home() {
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openCheckout = (id: ProductId) => setCheckoutProduct(products.find((product) => product.id === id) ?? null);
  return (
    <div className="site-shell" id="top">
      <header className="site-header"><div className="header-inner"><Logo /><nav className={`main-nav ${mobileOpen ? "is-open" : ""}`}><a href="#work" onClick={() => setMobileOpen(false)}>services</a><a href="#compare" onClick={() => setMobileOpen(false)}>compare</a><a href="#contact" onClick={() => setMobileOpen(false)}>Discord: {DISCORD_USER}</a></nav><div className="header-owner">Discord: <strong>{DISCORD_USER}</strong></div><button className="mobile-menu" onClick={() => setMobileOpen((value) => !value)} aria-label="Toggle navigation"><Menu size={20} /></button></div></header>
      <main>
        <section className="hero-section"><div className="hero-copy"><div className="kicker"><Terminal size={15} /> independent digital workshop <span>↗</span></div><h1>Bring the rough idea.<br /><em>Leave with a build.</em></h1><p className="hero-description">Custom EXE software and websites for people who want to work directly with the builder, not get passed through a sales funnel.</p><div className="hero-actions"><a className="primary-link" href="#work">View the work orders <ArrowRight size={17} /></a><a className="secondary-link" href="#contact">Discord: {DISCORD_USER} <MessageSquare size={16} /></a></div></div><div className="hero-manifest"><div className="manifest-header"><span>AVAILABLE BUILDS / 02</span><span>DIRECT ORDER DESK</span></div><div className="manifest-title">build queue</div><div className="manifest-row"><span>01</span><strong>custom EXE</strong><em>desktop software</em></div><div className="manifest-row"><span>02</span><strong>custom website</strong><em>web presence</em></div><div className="manifest-footer"><span>payment: card via Discord</span><span>BTC on-chain</span></div></div></section>
        <section className="trust-strip"><div><Sparkles size={15} /> scoped work orders</div><div><Zap size={15} /> direct Discord contact</div><div><ShieldCheck size={15} /> card + BTC only</div><div><Layers3 size={15} /> built to hand off</div></section>
        <section className="services-section" id="work"><div className="section-heading"><div><span className="label">THE WORK ORDERS</span><h2>Pick the thing<br /><span>you need built.</span></h2></div><p>Two focused offers. Clear starting points. The details get sharper once {DISCORD_USER} hears what you’re making.</p></div><div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} onChoose={openCheckout} />)}</div></section>
        <section className="compare-section" id="compare"><div className="compare-head"><div><span className="label">SIDE-BY-SIDE / 02</span><h2>Different tools.<br /><span>Same direct line.</span></h2></div><span className="compare-stamp">DISCORD / {DISCORD_USER}</span></div><div className="comparison-table"><div className="table-row table-head"><span>spec</span><span>custom EXE</span><span>custom website</span></div>{comparisonRows.map((row) => <div className="table-row" key={row[0]}><span>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span></div>)}</div><div className="compare-cta"><span>Not sure which work order fits?</span><a href="#contact">Message {DISCORD_USER} <ArrowRight size={15} /></a></div></section>
        <ContactBlock />
      </main>
      <footer className="site-footer"><div><Logo /><span>custom digital products, built direct.</span></div><div className="footer-right"><span>payments accepted: <strong>card via Discord</strong> + <strong>BTC</strong></span><a href="#contact">Discord: {DISCORD_USER} <ExternalLink size={13} /></a></div></footer>
      {checkoutProduct && <CheckoutPanel product={checkoutProduct} onClose={() => setCheckoutProduct(null)} />}<div className="scroll-cue"><ChevronDown size={15} /> scroll to inspect</div>
    </div>
  );
}
