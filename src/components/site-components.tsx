"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Camera,
  Check,
  ChevronDown,
  Flame,
  Gift,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Music2,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  Utensils,
  X,
  Zap,
} from "lucide-react";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { site, whatsappLink } from "@/data/site";

const copyrightYear = new Date().getFullYear();

const icons = {
  sparkles: Sparkles,
  heart: Heart,
  gift: Gift,
  zap: Zap,
  search: Search,
  flame: Flame,
  package: Package,
  truck: Truck,
} as const;

const navIds = site.navigation.map((item) => item.href.slice(1));

function useEntrance() {
  const reduceMotion = useReducedMotion();
  return {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const },
  };
}

export function Section({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const entrance = useEntrance();

  return (
    <motion.section
      id={id}
      className={`scroll-mt-24 ${className}`}
      {...entrance}
    >
      {children}
    </motion.section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  centered = true,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-gold">
        {eyebrow}
      </p>
      <h2
        className={`font-heading text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-cream" : "text-choco-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-7 ${
            light ? "text-cream/75" : "text-charcoal/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function GolGappaIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 390"
      role="img"
      aria-label="Illustration of a chocolate-filled gol gappa with almonds and pistachios"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="shell" cx="0" cy="0" r="1" gradientTransform="matrix(102 172 -164 97 155 82)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8D89F" />
          <stop offset=".56" stopColor="#D69A55" />
          <stop offset="1" stopColor="#9F6334" />
        </radialGradient>
        <linearGradient id="chocolate" x1="144" y1="108" x2="284" y2="236" gradientUnits="userSpaceOnUse">
          <stop stopColor="#75422A" />
          <stop offset="1" stopColor="#3E2415" />
        </linearGradient>
        <filter id="soft-shadow" x="30" y="34" width="360" height="340" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>
      <ellipse cx="210" cy="324" rx="131" ry="23" fill="#6B432D" opacity=".14" filter="url(#soft-shadow)" />
      <path d="M66 190c0-81 63-147 144-147s144 66 144 147-63 146-144 146S66 271 66 190Z" fill="url(#shell)" />
      <path d="M75 183c31 14 66 22 107 22 55 0 105-13 139-35-9-67-61-119-126-126-66 6-118 64-120 139Z" fill="#F6D8A5" opacity=".36" />
      <path d="M86 180c36-31 81-48 130-48 46 0 88 15 120 41-13 45-60 78-124 78-59 0-108-28-126-71Z" fill="url(#chocolate)" />
      <path d="M90 180c38-25 78-36 125-36 42 0 81 11 115 33-9 12-20 23-34 32-27-13-53-19-81-19-48 0-87 14-114 37-6-15-10-31-11-47Z" fill="#8A5438" />
      <path d="M152 151c15 8 26 18 26 31 0 11-9 18-9 31 0 10 5 17 10 25-15-3-29-8-42-15 1-9 7-16 7-27 0-14-10-21-19-30 8-6 17-11 27-15Z" fill="#321C13" />
      <path d="M240 143c15 5 29 12 41 21-7 11-10 20-10 31 0 11 4 19 9 28-12 5-24 9-38 11 2-12 8-21 8-34 0-19-7-32-10-57Z" fill="#321C13" />
      <path d="M106 100c22-28 55-46 93-51" stroke="#FFF1D6" strokeWidth="7" strokeLinecap="round" opacity=".66" />
      <path d="M280 286c10 6 22 7 32 2" stroke="#FFF1D6" strokeWidth="5" strokeLinecap="round" opacity=".45" />
      <g transform="translate(287 71) rotate(24)">
        <ellipse cx="18" cy="12" rx="19" ry="10" fill="#93623E" />
        <path d="M4 13c6-11 20-15 31-9" stroke="#DDBB91" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(95 286) rotate(-35)">
        <ellipse cx="16" cy="12" rx="17" ry="9" fill="#A86842" />
        <path d="M3 13c6-9 18-13 27-7" stroke="#E3B18D" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(322 253) rotate(42)">
        <path d="M1 15C7 3 19-1 32 5c-1 12-10 20-25 20L1 15Z" fill="#6C8A4F" />
        <path d="m5 17 20-9" stroke="#A8BB77" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="92" cy="123" r="5" fill="#FFF2D7" opacity=".72" />
      <circle cx="328" cy="153" r="4" fill="#FFF2D7" opacity=".72" />
      <path d="M120 239c7 3 15 5 23 6" stroke="#FFF0D2" strokeWidth="4" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

function NutIllustration({ kind, className = "" }: { kind: "almond" | "cashew" | "pistachio"; className?: string }) {
  const fill = kind === "pistachio" ? "#6C8A4F" : kind === "cashew" ? "#D5A66F" : "#A86842";
  return (
    <svg viewBox="0 0 42 42" className={className} aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
      {kind === "cashew" ? (
        <>
          <path d="M10 27C5 17 10 8 20 9c8 1 11 8 8 14-2 4-6 7-5 11" stroke={fill} strokeWidth="10" strokeLinecap="round" />
          <path d="M10 25c-1-7 3-11 8-11" stroke="#F2D7B3" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={kind === "almond" ? "M4 23C8 11 18 5 31 8c5 13 0 24-12 28C9 32 5 28 4 23Z" : "M5 22C11 9 23 5 36 11c-2 15-11 25-25 26L5 22Z"} fill={fill} />
          <path d={kind === "almond" ? "M9 25c5-8 12-12 21-14" : "M11 29c7-8 13-12 22-15"} stroke={kind === "almond" ? "#E3B18D" : "#A8BB77"} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function ProductImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 35vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_42%,#fff5e8_0,#f4e3d3_70%,#e3cdba_100%)] p-3"
          role="img"
          aria-label={`${alt} — branded illustration placeholder; add a photo at ${src}`}
        >
          <GolGappaIllustration className="h-full w-full max-w-[260px]" />
        </div>
      )}
    </div>
  );
}

function useParallax() {
  const reduceMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 80, damping: 22, mass: 0.6 });
  const y = useSpring(targetY, { stiffness: 80, damping: 22, mass: 0.6 });

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    targetX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
    targetY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
  }

  function reset() {
    targetX.set(0);
    targetY.set(0);
  }

  return { x, y, move, reset };
}

function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const parallax = useParallax();

  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[530px] items-center justify-center"
      onPointerMove={parallax.move}
      onPointerLeave={parallax.reset}
    >
      <div className="absolute inset-[8%] rounded-full border border-dashed border-gold/30" />
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,#f3dfca_0%,#fbf1ec_55%,transparent_72%)]" />
      <motion.div
        className="absolute inset-[11%] rounded-full border border-gold/20"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-[13%] top-[15%] h-4 w-4 rounded-full bg-gold/70 shadow-[0_0_22px_#b8935a66]" />
        <span className="absolute bottom-[13%] right-[14%] h-3 w-3 rounded-full bg-choco-900/70" />
      </motion.div>
      <motion.div
        className="relative z-10 h-[76%] w-[76%]"
        animate={reduceMotion ? undefined : { y: [0, -9, 0], rotate: [0, 1.2, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div className="relative h-full w-full" style={{ x: parallax.x, y: parallax.y }}>
          <ProductImage
            src="/images/WhatsApp Image 2026-12-29 at 9.43.31 AM.jpeg"
            alt="Chocolate-filled gol gappa with premium almonds, cashews and pistachios"
            priority
            className="h-full w-full rounded-[42%] bg-tan/30"
          />
          <div className="pointer-events-none absolute -right-4 top-[16%] rounded-full border border-white/80 bg-white/80 px-3 py-2 text-xs font-semibold text-choco-900 shadow-card backdrop-blur">
            <span className="mr-1 text-gold">✦</span> Sweet little surprise
          </div>
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute left-[5%] top-[25%] z-20 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-card backdrop-blur"
        animate={reduceMotion ? undefined : { y: [0, -8, 0], rotate: [-4, -2, -4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <NutIllustration kind="almond" className="mb-1 h-6 w-6" />
        <span className="text-[10px] font-bold text-choco-900">Nutty joy</span>
      </motion.div>
      <motion.div
        className="absolute bottom-[18%] right-[3%] z-20 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-card backdrop-blur"
        animate={reduceMotion ? undefined : { y: [0, 7, 0], rotate: [3, 5, 3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <span className="mb-1 block h-6 w-6 rounded-b-full rounded-t-md bg-choco-900 shadow-[inset_0_3px_0_#8a5438]" aria-hidden="true" />
        <span className="text-[10px] font-bold text-choco-900">Choco-loaded</span>
      </motion.div>
      <motion.div
        className="absolute right-[13%] top-[30%] z-20"
        animate={reduceMotion ? undefined : { y: [0, -6, 0], rotate: [8, 2, 8] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
      >
        <NutIllustration kind="cashew" className="h-9 w-9 drop-shadow-md" />
      </motion.div>
      <motion.div
        className="absolute bottom-[8%] left-[28%] z-20"
        animate={reduceMotion ? undefined : { y: [0, 5, 0], rotate: [-12, -6, -12] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
      >
        <NutIllustration kind="pistachio" className="h-8 w-8 drop-shadow-md" />
      </motion.div>
      <span className="absolute right-[12%] top-[12%] text-2xl text-gold/80" aria-hidden="true">✦</span>
      <span className="absolute bottom-[13%] left-[14%] text-xl text-gold/80" aria-hidden="true">✧</span>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("why-us");
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.15, 0.4] },
    );
    navIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-tan/60 bg-cream/90 shadow-[0_4px_22px_rgba(62,36,21,.07)] backdrop-blur-xl"
          : "border-transparent bg-cream/55 backdrop-blur-sm"
      }`}
    >
      <nav
        className="site-container flex h-[76px] items-center justify-between gap-5"
        aria-label="Main navigation"
      >
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-xl font-bold tracking-tight text-choco-900 sm:text-2xl">
            Gappalicious<span className="text-gold">.</span>
          </span>
        </a>
        <div className="hidden items-center gap-5 xl:flex">
          {site.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${active === item.href.slice(1) ? "nav-link-active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a href={whatsappLink("Hi Gappalicious! I'd love to place an order.")}
          className="button-gold hidden min-h-11 items-center gap-2 px-4 py-2 text-sm sm:inline-flex"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Order on WhatsApp
        </a>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-tan text-choco-900 transition hover:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <motion.div
        id="mobile-navigation"
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.25 }}
        className={`overflow-hidden bg-cream xl:hidden ${open ? "border-t border-tan/60" : ""}`}
        aria-hidden={!open}
      >
        <div className="site-container flex flex-col gap-1 py-4">
          {site.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                active === item.href.slice(1) ? "text-gold" : "text-choco-900"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappLink("Hi Gappalicious! I'd love to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="button-gold mt-2 justify-center"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Order on WhatsApp
          </a>
        </div>
      </motion.div>
    </header>
  );
}

function BrandMark() {
  const [logoFailed, setLogoFailed] = useState(false);
  return (
    <span
      className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-choco-900 text-cream shadow-card"
      aria-hidden="true"
    >
      {!logoFailed ? (
        <Image
          src="/images/logo.png"
          alt=""
          width={44}
          height={44}
          className="h-full w-full object-contain"
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <Image
          src="/images/logo.svg"
          alt=""
          width={44}
          height={44}
          className="h-full w-full object-contain"
        />
      )}
    </span>
  );
}

export function Marquee() {
  const phrase = "Crunchy  •  Chocolaty  •  Desi  •  Fresh  •  Giftable  •  ";
  return (
    <div className="overflow-hidden bg-choco-900 py-4 text-gold" role="img" aria-label="Crunchy. Chocolaty. Desi. Fresh. Giftable.">
      <div className="marquee-track flex w-max items-center" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <span
            key={index}
            className="whitespace-nowrap px-4 font-heading text-lg font-semibold tracking-wide sm:text-xl"
          >
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ValueCard({
  icon,
  title,
  description,
  number,
}: (typeof site.values)[number]) {
  const Icon = icons[icon];
  return (
    <motion.article
      whileHover={{ y: -7, rotate: 0.5 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="group rounded-3xl border border-tan/70 bg-white/80 p-6 shadow-card transition-shadow hover:shadow-lift sm:p-7"
    >
      <div className="mb-9 flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush text-choco-900 transition-colors group-hover:bg-choco-900 group-hover:text-gold">
          <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span className="font-heading text-sm text-muted">{number}</span>
      </div>
      <h3 className="font-heading text-xl font-bold text-choco-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-charcoal/70">{description}</p>
    </motion.article>
  );
}

export function Timeline() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto max-w-3xl">
      <motion.div
        className="absolute bottom-8 left-[23px] top-8 w-px origin-top bg-gold/45 sm:left-[27px]"
        initial={reduceMotion ? false : { scaleY: 0 }}
        whileInView={reduceMotion ? undefined : { scaleY: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <ol className="space-y-7">
        {site.steps.map((step, index) => {
          const Icon = icons[step.icon];
          return (
            <motion.li
              key={step.title}
              className="relative flex gap-5 sm:gap-7"
              initial={reduceMotion ? false : { opacity: 0, x: -18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 border-cream bg-choco-900 text-gold sm:h-14 sm:w-14">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="flex-1 rounded-2xl border border-tan/70 bg-white/70 p-5 shadow-card sm:flex sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.18em] text-gold">Step 0{index + 1}</p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-choco-900">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-charcoal/70">{step.description}</p>
                </div>
                <ArrowDownRight className="mt-3 hidden shrink-0 text-muted sm:block" size={20} aria-hidden="true" />
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

export function PriceCard({
  product,
}: {
  product: (typeof site.products)[number];
}) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`relative flex flex-col overflow-hidden rounded-3xl border bg-cream shadow-card ${
        product.popular ? "border-gold/70 ring-1 ring-gold/40" : "border-tan/70"
      }`}
    >
      {product.popular && (
        <div className="absolute left-0 top-5 z-10 rounded-r-full bg-gold px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[.17em] text-choco-900 shadow">
          Most popular
        </div>
      )}
      <ProductImage
        src={product.image}
        alt={`${product.name} chocolate golgappas`}
        className="h-48 w-full bg-blush sm:h-52"
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-gold-dark">
          {product.id === "classic" ? "Standard box" : "Premium box"}
        </p>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl font-bold leading-tight text-choco-900">{product.name}</h3>
          <span className="shrink-0 rounded-full bg-blush px-3 py-1 text-center text-xs font-bold leading-5 text-choco-900">
            {product.price}<span className="block text-[9px] font-semibold">Pack of 6</span>
          </span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-6 text-charcoal/70">{product.detail}</p>
        <a
          href={whatsappLink(`Hi Gappalicious! I'm interested in the ${product.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 justify-center ${product.popular ? "button-primary" : "button-outline"}`}
        >
          {product.cta}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export function DripDivider({ dark = false }: { dark?: boolean }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`drip-divider ${dark ? "drip-dark" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 78" preserveAspectRatio="none">
        <motion.path
          d="M0 0h1440v23c-50 0-41 42-91 42s-42-37-87-37-48 43-97 43-46-27-93-27-50 34-97 34-45-39-95-39-50 27-99 27-45-46-95-46-45 33-96 33-46-42-93-42-50 33-98 33-48-21-96-21-47 34-96 34-47-34-96-34-53 34-101 34-46-34-96-34-50 34-102 34-43-34-100-34V0Z"
          initial={reduceMotion ? false : { scaleY: 0.25 }}
          whileInView={reduceMotion ? undefined : { scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}

function AnimatedCounter({
  value,
  prefix,
  suffix,
  label,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 1100;
      const frame = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduceMotion, value]);
  const displayedCount = reduceMotion ? value : count;

  return (
    <div className="text-center">
      <span ref={ref} className="font-heading text-2xl font-bold text-choco-900 sm:text-3xl">
        {prefix ?? ""}{displayedCount}{suffix ?? ""}
      </span>
      <span className="mt-1 block text-xs font-medium text-charcoal/60">{label}</span>
    </div>
  );
}

function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-tan/80 rounded-3xl border border-tan/70 bg-white/75 px-5 shadow-card sm:px-8">
      {site.faqs.map((faq, index) => {
        const expanded = open === index;
        const panelId = `faq-panel-${index}`;
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-5 py-5 text-left font-semibold text-choco-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`shrink-0 text-gold transition-transform ${expanded ? "rotate-180" : ""}`}
                  size={20}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              hidden={!expanded}
              className="max-w-2xl pb-5 pr-8 text-sm leading-7 text-charcoal/70"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function OrderForm() {
  const [status, setStatus] = useState("");

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const box = String(formData.get("box") ?? "");
    const quantity = String(formData.get("quantity") ?? "");
    const address = String(formData.get("address") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();

    if (!name || !phone || !address || !box || !quantity) {
      setStatus("Please complete all required fields.");
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setStatus("Please enter a phone number with 7 to 15 digits.");
      const phoneInput = form.elements.namedItem("phone");
      if (phoneInput instanceof HTMLInputElement) {
        phoneInput.setCustomValidity("Enter between 7 and 15 digits.");
        phoneInput.reportValidity();
        phoneInput.setCustomValidity("");
      }
      return;
    }

    const message = [
      "Hi Gappalicious! I'd like to place an order.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Box: ${box}`,
      `Quantity: ${quantity}`,
      `Delivery address: ${address}`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setStatus("Your order details are ready in WhatsApp.");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submitOrder} className="rounded-3xl border border-tan/70 bg-white p-5 shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-label">
          Your name <span aria-hidden="true" className="text-gold">*</span>
          <input className="form-input" type="text" name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label className="form-label">
          Phone number <span aria-hidden="true" className="text-gold">*</span>
          <input
            className="form-input"
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+() -]{7,20}"
            title="Enter a valid phone number using digits, spaces, +, - or parentheses."
            required
          />
        </label>
        <label className="form-label">
          Box type <span aria-hidden="true" className="text-gold">*</span>
          <select className="form-input" name="box" defaultValue="" required>
            <option value="" disabled>Select a box</option>
            {site.products.map((product) => (
              <option key={product.id} value={product.name}>{product.name}</option>
            ))}
          </select>
        </label>
        <label className="form-label">
          Quantity <span aria-hidden="true" className="text-gold">*</span>
          <input className="form-input" type="number" name="quantity" min={1} max={1000} defaultValue={1} required />
        </label>
        <label className="form-label sm:col-span-2">
          Delivery address <span aria-hidden="true" className="text-gold">*</span>
          <textarea className="form-input min-h-24 resize-y" name="address" autoComplete="street-address" required maxLength={300} />
        </label>
        <label className="form-label sm:col-span-2">
          Notes <span className="font-normal text-muted">(optional)</span>
          <textarea className="form-input min-h-20 resize-y" name="notes" maxLength={500} placeholder="Allergies, customisation or delivery notes..." />
        </label>
      </div>
      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="button-primary">
          Send order on WhatsApp <ArrowRight size={17} aria-hidden="true" />
        </button>
        <p className="text-xs leading-5 text-charcoal/60">No payment is taken here. We&apos;ll confirm your order in WhatsApp.</p>
      </div>
      <p className="mt-3 min-h-5 text-sm font-medium text-choco-900" aria-live="polite">{status}</p>
    </form>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hi Gappalicious! I'd love to place an order.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gappalicious on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f9d55] text-white shadow-[0_8px_24px_rgba(31,157,85,.35)] transition hover:scale-105 hover:bg-[#178548] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={25} aria-hidden="true" />
    </a>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 450);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-[5.25rem] right-6 z-40 grid h-11 w-11 place-items-center rounded-full border border-tan bg-cream text-choco-900 shadow-card transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:bottom-[6rem] sm:right-8"
    >
      <ArrowUp size={19} aria-hidden="true" />
    </button>
  );
}

function SocialLink({
  name,
  href,
  icon,
}: {
  name: string;
  href: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-3xl border border-tan/70 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-blush text-choco-900 transition group-hover:bg-choco-900 group-hover:text-gold">
        {icon}
      </span>
      <span className="block font-heading text-lg font-bold text-choco-900">{name}</span>
      <span className="mt-1 block text-sm text-charcoal/60">@gappalicious</span>
    </a>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7v1.9h-3v3.2h3V21h3.9Z" />
    </svg>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = site.testimonials[index];
  const entrance = useEntrance();

  function changeIndex(direction: number) {
    setIndex((current) => (current + direction + site.testimonials.length) % site.testimonials.length);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <motion.article
        key={index}
        {...entrance}
        className="rounded-3xl border border-tan/70 bg-white p-7 text-center shadow-card sm:p-10"
      >
        <span className="text-4xl leading-none text-gold" aria-hidden="true">“</span>
        <p className="mx-auto mt-2 max-w-2xl font-heading text-xl leading-relaxed text-choco-900 sm:text-2xl">{item.quote}</p>
        <p className="mt-5 text-sm font-bold text-charcoal">{item.name}</p>
        <p className="mt-1 text-xs text-muted">{item.detail}</p>
      </motion.article>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => changeIndex(-1)}
          aria-label="Previous sample review"
          className="grid h-10 w-10 place-items-center rounded-full border border-tan text-choco-900 hover:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          <ArrowLeft size={17} aria-hidden="true" />
        </button>
        <span className="text-xs font-semibold text-charcoal/60" aria-live="polite">
          {index + 1} / {site.testimonials.length}
        </span>
        <button
          type="button"
          onClick={() => changeIndex(1)}
          aria-label="Next sample review"
          className="grid h-10 w-10 place-items-center rounded-full border border-tan text-choco-900 hover:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-6 text-center">
        <a
          href={whatsappLink("Hi Gappalicious! I'd like to share my feedback.")}
          target="_blank"
          rel="noopener noreferrer"
          className="button-outline"
        >
          Share your feedback <MessageCircle size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-[#2d1a11] text-cream">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <a href="#top" className="inline-flex items-center gap-3">
            <BrandMark />
            <span className="font-heading text-2xl font-bold">Gappalicious</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-cream/70">{site.tagline}</p>
          <a
            href={whatsappLink("Hi Gappalicious! I'd love to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-cream"
          >
            <MessageCircle size={16} aria-hidden="true" /> {site.whatsappDisplay}
          </a>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[.2em] text-gold">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-cream/75">
            {site.navigation.map((item) => (
              <li key={item.href}><a className="transition hover:text-gold" href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[.2em] text-gold">Follow along</h2>
          <div className="mt-4 flex gap-3">
            <a className="social-icon" href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Camera size={18} /></a>
            <a className="social-icon" href={site.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"><Music2 size={18} /></a>
            <a className="social-icon" href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookMark /></a>
          </div>
          <p className="mt-5 text-xs leading-5 text-cream/60">Find us on social, or message us to check delivery in your area.</p>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <div className="site-container flex flex-col gap-2 py-4 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {copyrightYear} {site.businessName}. Made with a little crunch.</p>
          <p>Contains nuts. Made fresh to order.</p>
        </div>
      </div>
    </footer>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const intro = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section id="top" className="relative overflow-hidden bg-cream">
      <div className="absolute -left-36 top-12 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blush blur-3xl" aria-hidden="true" />
      <div className="site-container relative grid min-h-[calc(100svh-76px)] items-center gap-8 pb-14 pt-10 md:grid-cols-[1.03fr_.97fr] md:gap-2 md:py-10">
        <div className="relative z-10 order-2 text-center md:order-1 md:text-left">
          <motion.p
            {...intro}
            transition={reduceMotion ? undefined : { ...intro.transition, delay: 0.05 }}
            className="inline-flex items-center gap-2 rounded-full border border-tan/70 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[.17em] text-choco-900"
          >
            <span className="h-2 w-2 rounded-full bg-gold" /> Pakistan&apos;s playful new dessert
          </motion.p>
          <motion.h1
            {...intro}
            transition={reduceMotion ? undefined : { ...intro.transition, delay: 0.14 }}
            className="mt-5 font-heading text-[clamp(3.2rem,10vw,6.6rem)] font-bold leading-[.94] tracking-[-.055em] text-choco-900"
          >
            Gappalicious<span className="text-gold">.</span>
          </motion.h1>
          <motion.p
            {...intro}
            transition={reduceMotion ? undefined : { ...intro.transition, delay: 0.24 }}
            className="mt-5 font-heading text-xl font-semibold text-gold sm:text-2xl"
          >
            {site.tagline}
          </motion.p>
          <motion.p
            {...intro}
            transition={reduceMotion ? undefined : { ...intro.transition, delay: 0.32 }}
            className="mx-auto mt-4 max-w-lg text-base leading-7 text-charcoal/75 md:mx-0"
          >
            Every box has 6 chocolate-coated golgappas. A new twist on traditional gol gappa: crispy shells, creamy chocolate, premium dry fruits.
          </motion.p>
          <motion.div
            {...intro}
            transition={reduceMotion ? undefined : { ...intro.transition, delay: 0.4 }}
            className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start"
          >
            <a href={whatsappLink("Hi Gappalicious! I'd love to place an order.")} target="_blank" rel="noopener noreferrer" className="button-primary">
              Order now <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#menu" className="button-outline">
              See menu <ArrowDown size={16} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.ul
            {...intro}
            transition={reduceMotion ? undefined : { ...intro.transition, delay: 0.5 }}
            className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 md:justify-start"
          >
            {["Hygienic gift packaging", "Premium dry fruits", "Made fresh to order"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs font-medium text-charcoal/70">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15 text-choco-900"><Check size={12} aria-hidden="true" /></span>
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
        <motion.div
          {...intro}
          transition={reduceMotion ? undefined : { ...intro.transition, delay: 0.25, duration: 0.8 }}
          className="order-1 mx-auto w-full max-w-[530px] md:order-2"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Section id="why-us" className="bg-blush py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading
              eyebrow="The Gappalicious difference"
              title="One bite. Whole new gol gappa story."
              description="Your desi favourite just got a deliciously unexpected, chocolatey makeover."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {site.values.map((value) => <ValueCard key={value.number} {...value} />)}
            </div>
            <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 rounded-3xl border border-tan/70 bg-cream p-5 shadow-card sm:p-7">
              {site.stats.map((stat) => <AnimatedCounter key={stat.label} {...stat} />)}
            </div>
          </div>
        </Section>
        <DripDivider />
        <Section id="how-its-made" className="bg-cream py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading
              eyebrow="Good things take a little care"
              title="From crisp shell to happy crunch."
              description="Every box follows a simple, thoughtful process. Freshness and good vibes included."
            />
            <Timeline />
          </div>
        </Section>
        <Section id="menu" className="bg-blush py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading
              eyebrow="Pick your happy"
              title="Three flavours, six in every box."
              description="Classic Choco Crunch is Rs 400. Coconut Dream and Royal Nutty are Rs 450 each."
            />
            <div className=" grid gap-5 sm:grid-cols-2 xl:grid-cols-4 ">
              {site.products.map((product) => <PriceCard key={product.id} product={product} />)}
            </div>
            <p className="mt-6 text-center text-sm font-medium text-charcoal/65">Discounts for repeat &amp; bulk orders.</p>
          </div>
        </Section>
        <DripDivider dark />
        <Section id="gifts" className="bg-choco-900 py-20 text-cream sm:py-24">
          <div className="site-container grid items-center gap-10 md:grid-cols-[.95fr_1.05fr]">
            <div>
              <SectionHeading
                eyebrow="Make a little occasion sweeter"
                title="Gifts that get the group chat talking."
                description="Custom gift boxes and party-ready bites, packed with care and a generous sprinkle of fun."
                light
                centered={false}
              />
              <a href={whatsappLink("Hi Gappalicious! I'd like to enquire about a gift or event order.")} target="_blank" rel="noopener noreferrer" className="button-gold">
                Enquire on WhatsApp <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-3xl border border-white/15 bg-white/[.07] p-6">
                <ProductImage src="/images/product-5.jpg" alt="Custom Gappalicious gift box photo placeholder" className="mb-5 h-32 w-full rounded-2xl bg-blush" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-gold"><Gift size={22} aria-hidden="true" /></span>
                <h3 className="mt-5 font-heading text-xl font-bold">Custom gift boxes</h3>
                <p className="mt-2 text-sm leading-6 text-cream/70">A thoughtful, unexpected treat for birthdays, thank-yous and just-because moments.</p>
              </article>
              <article className="rounded-3xl border border-white/15 bg-white/[.07] p-6 sm:mt-10">
                <ProductImage src="/images/product-6.jpg" alt="Gappalicious party and event order photo placeholder" className="mb-5 h-32 w-full rounded-2xl bg-blush" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-gold"><Utensils size={22} aria-hidden="true" /></span>
                <h3 className="mt-5 font-heading text-xl font-bold">Parties &amp; events</h3>
                <p className="mt-2 text-sm leading-6 text-cream/70">University events, weddings, mehndi, office parties — bring a different kind of crunch.</p>
              </article>
            </div>
          </div>
        </Section>
        <Section id="who-its-for" className="bg-cream py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading eyebrow="Made for your kind of fun" title="If you love a good bite, you belong here." />
            <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
              {site.audiences.map((audience, index) => (
                <motion.span
                  key={audience}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-full border border-tan/80 bg-blush px-5 py-3 text-sm font-semibold text-choco-900 shadow-[0_3px_10px_rgba(62,36,21,.04)]"
                >
                  {audience}
                </motion.span>
              ))}
            </div>
          </div>
        </Section>
        <Section id="find-us" className="bg-blush py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading
              eyebrow="Find your next favourite"
              title="A few easy ways to get your gappa fix."
              description="Order online or spot us out and about. Ask us to confirm delivery in your area."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {site.orderChannels.map((channel, index) => (
                <article key={channel.title} className="rounded-2xl border border-tan/70 bg-cream p-5">
                  <span className="mb-5 grid h-10 w-10 place-items-center rounded-xl bg-white text-gold shadow-sm">
                    {index === 0 ? <Camera size={19} /> : index === 1 ? <MessageCircle size={19} /> : index === 2 ? <MapPin size={19} /> : <Truck size={19} />}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-choco-900">{channel.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-charcoal/65">{channel.detail}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 rounded-3xl bg-choco-900 p-6 text-cream sm:p-8">
              <h3 className="text-center font-heading text-2xl font-bold">Three steps to snack time</h3>
              <ol className="mx-auto mt-6 grid max-w-4xl gap-5 sm:grid-cols-3">
                {[
                  ["01", "Choose", "Pick your box and any extras."],
                  ["02", "WhatsApp us", "Send your order and delivery details."],
                  ["03", "Enjoy at your door", "We’ll confirm and arrange delivery."],
                ].map(([number, title, detail], index) => (
                  <li key={number} className="relative flex gap-4 sm:flex-col sm:items-center sm:text-center">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold font-bold text-choco-900">{number}</span>
                    <div><h4 className="font-semibold">{title}</h4><p className="mt-1 text-sm text-cream/70">{detail}</p></div>
                    {index < 2 && <ArrowRight className="absolute right-0 top-3 hidden text-gold sm:block" size={18} aria-hidden="true" />}
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-charcoal/65">
              <MapPin size={14} aria-hidden="true" /> Delivery areas: {site.deliveryAreas.join(", ")}
            </p>
          </div>
        </Section>
        <Section id="order" className="bg-cream py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading
              eyebrow="Your crunch is one message away"
              title="Build your order."
              description="Fill this in and we’ll open a ready-to-send message in WhatsApp. No checkout, no fuss."
            />
            <div className="mx-auto max-w-3xl"><OrderForm /></div>
          </div>
        </Section>
        <Section id="social" className="bg-blush py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading
              eyebrow="Follow the crunch"
              title="A little Gappalicious in your feed."
              description="Follow @gappalicious for new drops, behind-the-scenes bites and a little sweet inspiration."
            />
            <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
              <SocialLink name="Instagram · @gappaliciouss" href={site.social.instagram} icon={<Camera size={22} aria-hidden="true" />} />
              <SocialLink name="TikTok" href={site.social.tiktok} icon={<Music2 size={22} aria-hidden="true" />} />
              <SocialLink name="Facebook" href={site.social.facebook} icon={<FacebookMark />} />
            </div>
            <div className="mt-8 rounded-3xl bg-gold px-6 py-7 text-center text-choco-900 sm:px-10">
              <p className="text-xs font-extrabold uppercase tracking-[.2em]">Ready, set, enter!</p>
              <h3 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">Join our social media contests.</h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-choco-900/75">Follow along for fun chances to win treats, share your crunch and spread the chocolatey love.</p>
            </div>
            <div className="mt-6 text-center">
              <a
                href={whatsappLink("Hi Gappalicious! I'd like to share my feedback.")}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                Share your feedback <MessageCircle size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Section>
        <Section id="faq" className="bg-blush py-20 sm:py-24">
          <div className="site-container">
            <SectionHeading eyebrow="Good to know" title="Questions? We’ve got the crunch." description="A few quick answers before your first bite." />
            <FAQAccordion />
            <p className="mx-auto mt-6 flex max-w-3xl items-start gap-2 text-xs leading-5 text-charcoal/65">
              <ShieldCheck className="mt-0.5 shrink-0 text-gold" size={16} aria-hidden="true" />
              Our gol gappas contain almonds, cashews and pistachios. If you have a nut allergy, please contact us before ordering.
            </p>
          </div>
        </Section>
        <Section id="final-cta" className="relative isolate overflow-hidden bg-choco-900 py-16 text-center sm:py-20">
          <div className="absolute -left-12 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
          <div className="absolute -right-10 top-0 h-48 w-48 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
          <div className="site-container relative">
            <p className="text-xs font-bold uppercase tracking-[.23em] text-gold">A little crunch goes a long way</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-heading text-3xl font-bold leading-tight text-cream sm:text-5xl">Your taste buds called. They want the plot twist.</h2>
            <p className="mt-4 text-cream/70">{site.tagline}</p>
            <a href={whatsappLink("Hi Gappalicious! I'd love to place an order.")} target="_blank" rel="noopener noreferrer" className="button-gold mt-7">
              Order now <ArrowRight size={17} aria-hidden="true" />
            </a>
            <NutIllustration kind="almond" className="pointer-events-none absolute -left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 opacity-70 sm:block" />
            <NutIllustration kind="cashew" className="pointer-events-none absolute -right-2 top-1/3 hidden h-10 w-10 opacity-70 sm:block" />
          </div>
        </Section>
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <ScrollToTop />
    </MotionConfig>
  );
}
