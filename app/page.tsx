"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import {
  Coffee,
  Clock,
  Heart,
  Instagram,
  MapPin,
  Menu,
  Phone,
  ShoppingCart,
  Star,
  X,
} from "lucide-react"
import { Playfair_Display, Nunito } from "next/font/google"

const headingFont = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  display: "swap",
})

const bodyFont = Nunito({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

type MenuItem = {
  name: string
  desc: string
  price: string
  tag?: "Best seller" | "Signature" | "New"
  category: "Coffee" | "Milk Coffee" | "Cold" | "Choco"
  image?: string
}

function cx(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ")
}

function formatNumber(n: number) {
  return new Intl.NumberFormat("vi-VN").format(n)
}

function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true)
            obs.disconnect()
            break
          }
        }
      },
      { threshold: 0.35, ...options },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [options])

  return { ref, inView }
}

function CountUp({
  to,
  durationMs = 1200,
  suffix = "",
  prefix = "",
}: {
  to: number
  durationMs?: number
  suffix?: string
  prefix?: string
}) {
  const { ref, inView } = useInView<HTMLSpanElement>()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return

    let raf = 0
    const start = performance.now()
    const from = 0
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = easeOutCubic(t)
      const current = Math.round(from + (to - from) * eased)
      setValue(current)
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, durationMs])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatNumber(value)}
      {suffix}
    </span>
  )
}

function useScrolled(threshold = 250) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  return isScrolled
}

// File: app/page.tsx
export default function ChonCafeLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCat, setActiveCat] = useState<"All" | MenuItem["category"]>("All")
  const [favorites, setFavorites] = useState<Record<string, boolean>>({})
  const [cartCount, setCartCount] = useState(0)
  const navScrolled = useScrolled(40)
  const showFloatingCTA = useScrolled(420)

  const menu: MenuItem[] = [
    {
      name: "Espresso",
      desc: "Đậm — gọn — chuẩn vị Arabica.",
      price: "45.000đ",
      tag: "Signature",
      category: "Coffee",
      image: "/mau.jpg",
    },
    {
      name: "Cappuccino",
      desc: "Cân bằng giữa espresso.",
      price: "55.000đ",
      tag: "Best seller",
      category: "Milk Coffee",
      image: "/mau.jpg",
    },
    {
      name: "Latte",
      desc: "Mềm mại, thơm sữa, dễ uống cả ngày.",
      price: "55.000đ",
      category: "Milk Coffee",
      image: "/mau.jpg",
    },
    {
      name: "Americano",
      desc: "Thanh — sâu — dễ uống, hậu vị rõ.",
      price: "48.000đ",
      category: "Coffee",
      image: "/mau.jpg",
    },
    {
      name: "Macchiato",
      desc: "Một chấm sữa làm dịu vị đậm.",
      price: "50.000đ",
      tag: "New",
      category: "Milk Coffee",
      image: "/mau.jpg",
    },
    {
      name: "Mocha",
      desc: "Cà phê và cacao, ngọt vừa.",
      price: "60.000đ",
      category: "Choco",
      image: "/mau.jpg",
    },
    {
      name: "Cold Brew",
      desc: "Thanh, ít đắng — thơm lâu.",
      price: "58.000đ",
      category: "Cold",
      image: "/mau.jpg",
    },
    {
      name: "Flat White",
      desc: "Cân bằng espresso & sữa mịn.",
      price: "58.000đ",
      category: "Milk Coffee",
      image: "/mau.jpg",
    },
  ]

  const highlight = menu.slice(0, 4)

  const categories = useMemo(
    () =>
      [
        { key: "All", label: "Tất cả" },
        { key: "Coffee", label: "Cà phê" },
        { key: "Milk Coffee", label: "Cà phê sữa" },
        { key: "Cold", label: "Cold" },
        { key: "Choco", label: "Cacao/Choco" },
      ] as const,
    [],
  )

  const filteredMenu = useMemo(() => {
    if (activeCat === "All") return menu
    return menu.filter((m) => m.category === activeCat)
  }, [activeCat, menu])

  const toggleFav = (name: string) =>
    setFavorites((prev) => ({ ...prev, [name]: !prev[name] }))

  const addToCart = () => setCartCount((c) => c + 1)

  const scrollToId = (id: string) => {
    const el = document.querySelector(id)
    if (!el) return
    el.scrollIntoView({ behavior: "smooth", block: "start" })
    setMobileMenuOpen(false)
  }

  return (
    <div className={cx("min-h-screen bg-[#F9F6DD]", bodyFont.className)}>
      {/* NAVIGATION */}
      <nav
        className={cx(
          "sticky top-0 z-50 transition-all",
          navScrolled ? "bg-[#474F38]/95 backdrop-blur shadow-xl" : "bg-[#474F38]",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollToId("#top")}
              className="flex items-center gap-3 group text-left"
              aria-label="Go to top"
            >
              <div className="w-12 h-12 bg-[#F9F6DD] rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <Coffee className="w-6 h-6 text-[#474F38]" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className={cx("text-2xl font-bold text-[#F9F6DD]", headingFont.className)}>
                  Chòn Café
                </span>
                <span className="text-xs text-[#F9F6DD]/70">Wake up to something special.</span>
              </div>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { href: "#menu", label: "Menu" },
                { href: "#about", label: "Về Chúng Tôi" },
                { href: "#contact", label: "Liên Hệ" },
              ].map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToId(item.href)}
                  className="group relative text-[#F9F6DD]/85 hover:text-[#F9F6DD] transition-colors duration-300 font-semibold"
                >
                  {item.label}
                  {/* underline animation left->right */}
                  <span className="pointer-events-none absolute left-0 -bottom-2 h-[2px] w-full overflow-hidden">
                    <span className="block h-[2px] w-full origin-left scale-x-0 bg-[#F9F6DD] transition-transform duration-300 group-hover:scale-x-100" />
                  </span>
                </button>
              ))}

              {/* Cart pill */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => scrollToId("#menu")}
                  className="bg-[#F9F6DD] text-[#474F38] px-5 py-3 rounded-full font-bold hover:bg-[#F9F6DD]/90 transform hover:scale-[1.02] transition-all duration-300 shadow-lg"
                >
                  Xem Menu
                </button>

                <div className="relative">
                  <button
                    onClick={() => scrollToId("#menu")}
                    className="w-12 h-12 rounded-full bg-[#F9F6DD]/10 border border-[#F9F6DD]/25 text-[#F9F6DD] hover:bg-[#F9F6DD]/15 transition"
                    aria-label="Open cart"
                  >
                    <ShoppingCart className="w-5 h-5 mx-auto" />
                  </button>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#F9F6DD] text-[#474F38] text-xs font-extrabold rounded-full px-2 py-0.5 shadow">
                      {cartCount}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#F9F6DD] p-2"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#474F38] border-t border-[#F9F6DD]/20">
            <div className="px-4 py-4 space-y-2">
              {[
                { href: "#menu", label: "Menu" },
                { href: "#about", label: "Về Chúng Tôi" },
                { href: "#contact", label: "Liên Hệ" },
              ].map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToId(item.href)}
                  className="w-full text-left block text-[#F9F6DD]/85 hover:text-[#F9F6DD] transition-colors py-2 font-semibold"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollToId("#menu")}
                className="w-full mt-2 bg-[#F9F6DD] text-[#474F38] px-6 py-3 rounded-full font-extrabold"
              >
                Xem Menu
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-br from-[#474F38] via-[#5a6344] to-[#474F38]"
      >
        {/* soft blobs */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-16 left-8 w-72 h-72 bg-[#F9F6DD] rounded-full blur-3xl" />
          <div className="absolute bottom-16 right-10 w-96 h-96 bg-[#F9F6DD] rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-start gap-2 bg-[#F9F6DD]/10 backdrop-blur-sm border border-[#F9F6DD]/25 rounded-full px-4 py-2 mb-6">
                <Clock className="w-4 h-4 text-[#F9F6DD] mt-[2px]" />
                <div className="text-sm text-[#F9F6DD] font-semibold leading-snug">
                  <div>Mon — Fri: 07:30 — 22:30</div>
                  <div className="text-[#F9F6DD]/85">Sat — Sun: 07:30 — 23:00</div>
                </div>
              </div>

              <h1
                className={cx(
                  "text-5xl md:text-7xl font-bold text-[#F9F6DD] mb-6 leading-tight tracking-tight",
                  headingFont.className,
                )}
              >
                Coffee.
                <br />
                <span className="text-[#F9F6DD]/85">The Best For You.</span>
              </h1>

              <p className="text-lg text-[#F9F6DD]/75 mb-8 max-w-xl mx-auto lg:mx-0">
                Không gian ấm cúng, cà phê rang mới mỗi ngày. Một nơi để làm việc, gặp gỡ và “chậm lại” đúng nghĩa.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <button
                  onClick={() => scrollToId("#menu")}
                  className="bg-[#F9F6DD] text-[#474F38] px-8 py-4 rounded-full font-extrabold text-lg hover:bg-[#F9F6DD]/90 transform hover:scale-[1.02] transition-all duration-300 shadow-xl"
                >
                  Xem Menu
                </button>
                <button
                  onClick={() => scrollToId("#contact")}
                  className="border-2 border-[#F9F6DD] text-[#F9F6DD] px-8 py-4 rounded-full font-extrabold text-lg hover:bg-[#F9F6DD] hover:text-[#474F38] transition-all duration-300"
                >
                  Đặt bàn nhanh
                </button>
              </div>

              {/* Stats (micro UX) */}
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                {[
                  { label: "Rang mới", value: "Mỗi ngày" },
                  { label: "Không gian", value: "Cozy" },
                  { label: "Wi-Fi", value: "Ổn định" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[#F9F6DD]/10 border border-[#F9F6DD]/15 rounded-2xl px-5 py-3 backdrop-blur-sm"
                  >
                    <div className="text-sm font-extrabold text-[#F9F6DD]">{stat.label}</div>
                    <div className="text-sm text-[#F9F6DD]/75 font-semibold">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image (enhanced layout) */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute inset-0 bg-[#F9F6DD]/20 rounded-full blur-3xl" />

              <div className="relative w-[320px] h-[320px] lg:w-[420px] lg:h-[420px] rounded-[999px] shadow-2xl overflow-hidden border border-[#F9F6DD]/25">
                {/* image + subtle motion (hover) */}
                <Image
                  src="/mau.jpg"
                  alt="Chòn Café signature"
                  fill
                  className="object-cover scale-[1.06] transition-transform duration-700 ease-out hover:scale-[1.12]"
                  sizes="(max-width: 1024px) 320px, 420px"
                  priority
                />

                {/* color/vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#474F38]/70 via-[#474F38]/10 to-transparent" />
                <div className="absolute inset-0 bg-[#F9F6DD]/[0.04]" />

                {/* steam blobs */}
                <div className="pointer-events-none absolute -top-6 left-10 w-40 h-40 rounded-full bg-[#F9F6DD]/20 blur-3xl animate-[steam_6s_ease-in-out_infinite]" />
                <div className="pointer-events-none absolute -top-2 right-10 w-44 h-44 rounded-full bg-[#F9F6DD]/15 blur-3xl animate-[steam2_7.5s_ease-in-out_infinite]" />

                {/* highlight ring */}
                <div className="pointer-events-none absolute inset-0 rounded-[999px] ring-1 ring-[#F9F6DD]/20" />
              </div>

              {/* Floating badges (3, symmetric) */}
              {/* Top center */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="animate-[floatLR_4.5s_ease-in-out_infinite]">
                  <div className="inline-flex items-center gap-2 bg-[#F9F6DD]/18 border border-[#F9F6DD]/25 backdrop-blur rounded-full px-4 py-2 shadow-xl">
                    <Star className="w-4 h-4 text-[#F9F6DD]" />
                    <span className="text-sm text-[#F9F6DD] font-extrabold">Signature selection</span>
                  </div>
                </div>
              </div>

              {/* Left */}
              <div className="absolute top-16 -left-2 sm:-left-6">
                <div className="animate-[floatLR2_5.2s_ease-in-out_infinite]">
                  <div className="inline-flex items-center gap-2 bg-[#F9F6DD]/16 border border-[#F9F6DD]/25 backdrop-blur rounded-full px-4 py-2 shadow-xl">
                    <Clock className="w-4 h-4 text-[#F9F6DD]" />
                    <span className="text-sm text-[#F9F6DD] font-extrabold">Sat–Sun 7:30 - 23:00</span>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="absolute top-16 -right-2 sm:-right-6">
                <div className="animate-[floatLR3_5.2s_ease-in-out_infinite]">
                  <div className="inline-flex items-center gap-2 bg-[#F9F6DD]/16 border border-[#F9F6DD]/25 backdrop-blur rounded-full px-4 py-2 shadow-xl">
                    <MapPin className="w-4 h-4 text-[#F9F6DD]" />
                    <span className="text-sm text-[#F9F6DD] font-extrabold">TP.HN • Ta Quang Buu</span>
                  </div>
                </div>
              </div>

              {/* keyframes */}
              <style jsx global>{`
                @keyframes floatLR {
                  0%,
                  100% {
                    transform: translateX(-18px) translateY(0);
                  }
                  50% {
                    transform: translateX(18px) translateY(-2px);
                  }
                }
                @keyframes floatLR2 {
                  0%,
                  100% {
                    transform: translateX(0) translateY(0);
                  }
                  50% {
                    transform: translateX(10px) translateY(-6px);
                  }
                }
                @keyframes floatLR3 {
                  0%,
                  100% {
                    transform: translateX(0) translateY(0);
                  }
                  50% {
                    transform: translateX(-10px) translateY(-6px);
                  }
                }
                @keyframes steam {
                  0%,
                  100% {
                    transform: translateY(10px) translateX(-6px);
                    opacity: 0.55;
                  }
                  50% {
                    transform: translateY(-8px) translateX(10px);
                    opacity: 0.85;
                  }
                }
                @keyframes steam2 {
                  0%,
                  100% {
                    transform: translateY(12px) translateX(6px);
                    opacity: 0.45;
                  }
                  50% {
                    transform: translateY(-10px) translateX(-10px);
                    opacity: 0.8;
                  }
                }
              `}</style>
            </div>
          </div>

          {/* Quick Menu Preview */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlight.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToId("#menu")}
                className="text-left bg-[#F9F6DD]/10 backdrop-blur-sm border border-[#F9F6DD]/20 rounded-2xl p-4 hover:bg-[#F9F6DD]/15 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#F9F6DD]/25">
                    <Image src="/mau.jpg" alt={item.name} fill className="object-cover" sizes="56px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-extrabold text-[#F9F6DD] truncate">{item.name}</div>
                    <div className="text-xs text-[#F9F6DD]/65 truncate">{item.desc}</div>
                    <div className="text-sm font-extrabold text-[#F9F6DD] mt-1">{item.price}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Floating mini CTA (only when scrolled) */}
        <div
          className={cx(
            "pointer-events-none fixed bottom-6 left-0 right-0 z-40 flex justify-center md:justify-end px-4 md:px-10 transition-all duration-300",
            showFloatingCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
          )}
        >
          <div className="pointer-events-auto w-full max-w-[520px] md:max-w-[360px] bg-[#F9F6DD]/90 backdrop-blur border border-[#474F38]/15 shadow-2xl rounded-2xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#474F38] text-[#F9F6DD] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-extrabold text-[#474F38]">Hôm nay uống gì?</div>
              <div className="text-xs text-[#474F38]/70 font-semibold">Xem menu và thêm nhanh vào giỏ.</div>
            </div>
            <button
              onClick={() => scrollToId("#menu")}
              className="bg-[#474F38] text-[#F9F6DD] px-4 py-2 rounded-xl font-extrabold hover:bg-[#474F38]/95 transition"
            >
              Menu
            </button>
          </div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="py-20 bg-[#F9F6DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className={cx("text-5xl font-bold text-[#474F38] mb-4", headingFont.className)}>Our Menu</h2>
            <p className="text-lg text-[#474F38]/75 max-w-2xl mx-auto font-semibold">
              Coffee ngon!
            </p>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((c) => {
              const isActive = activeCat === (c.key as any)
              return (
                <button
                  key={c.key}
                  onClick={() => setActiveCat(c.key as any)}
                  className={cx(
                    "px-5 py-2 rounded-full border font-extrabold transition",
                    isActive
                      ? "bg-[#474F38] text-[#F9F6DD] border-[#474F38] shadow"
                      : "bg-white text-[#474F38] border-[#474F38]/20 hover:border-[#474F38]/35 hover:bg-[#474F38]/[0.03]",
                  )}
                >
                  {c.label}
                </button>
              )
            })}
          </div>

          {/* Grid cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMenu.map((coffee) => (
              <div
                key={coffee.name}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 group border border-[#474F38]/10"
              >
                {/* Image (fixed ratio) */}
                <div className="relative w-full aspect-[4/3] bg-[#474F38]/5 overflow-hidden">
                  <Image
                    src={coffee.image ?? "/mau.jpg"}
                    alt={coffee.name}
                    fill
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                  {coffee.tag && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#474F38] text-[#F9F6DD] text-xs font-extrabold px-3 py-1 rounded-full shadow">
                        {coffee.tag}
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => toggleFav(coffee.name)}
                    className={cx(
                      "absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur border flex items-center justify-center transition",
                      favorites[coffee.name]
                        ? "bg-[#F9F6DD] border-[#F9F6DD] text-[#474F38]"
                        : "bg-white/20 border-white/30 text-white hover:bg-white/30",
                    )}
                    aria-label="Favorite"
                  >
                    <Heart className={cx("w-5 h-5", favorites[coffee.name] ? "fill-[#474F38]" : "")} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className={cx("text-xl font-bold text-[#474F38] leading-snug", headingFont.className)}>
                      {coffee.name}
                    </h3>
                    <span className="text-lg font-extrabold text-[#474F38] whitespace-nowrap">{coffee.price}</span>
                  </div>

                  <p className="text-sm text-[#474F38]/75 mb-4 line-clamp-2 font-semibold">{coffee.desc}</p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {/* 요구: hover Thêm => nền vàng + chữ/icon xanh */}
                    <button
                      onClick={addToCart}
                      className="flex-1 bg-[#474F38] text-[#F9F6DD] py-3 rounded-full font-extrabold transition-all duration-300 flex items-center justify-center gap-2
                                 hover:bg-[#F9F6DD] hover:text-[#474F38] border border-transparent hover:border-[#474F38]/25"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Thêm
                    </button>

                    <button
                      onClick={() => toggleFav(coffee.name)}
                      className="w-12 h-12 border-2 border-[#474F38] text-[#474F38] rounded-full hover:bg-[#474F38] hover:text-[#F9F6DD] transition-all duration-300 flex items-center justify-center"
                      aria-label="Toggle favorite"
                    >
                      <Heart className={cx("w-5 h-5", favorites[coffee.name] ? "fill-current" : "")} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* <div className="mt-10 text-center text-sm text-[#474F38]/70 font-semibold">
            Ảnh sản phẩm đang dùng <span className="font-extrabold">/public/mau.jpg</span> (kích thước hiển thị cố định
            theo tỉ lệ 4:3).
          </div> */}
        </div>
      </section>

      {/* ABOUT SECTION (Counters here) */}
      <section id="about" className="py-20 bg-gradient-to-br from-[#474F38] to-[#5a6344]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-[#F9F6DD]/20 rounded-3xl blur-2xl" />
              <div className="relative aspect-[4/3] bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#F9F6DD]/15">
                <Image
                  src="/mau.jpg"
                  alt="About Chòn Café"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#474F38]/45 via-transparent to-transparent" />
              </div>
            </div>

            {/* Content */}
            <div className="text-white">
              <h2 className={cx("text-5xl font-bold text-[#F9F6DD] mb-6", headingFont.className)}>Về Chòn Café</h2>
              <p className="text-lg text-[#F9F6DD]/85 mb-8 font-semibold">
                Chòn Café tập trung vào trải nghiệm: hạt rang mới, kỹ thuật pha ổn định, và một không gian đủ yên để bạn
                làm việc hoặc trò chuyện.
              </p>

              {/* Counters */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-[#F9F6DD]/10 backdrop-blur-sm border border-[#F9F6DD]/20 rounded-2xl p-6">
                  <div className={cx("text-4xl font-bold text-[#F9F6DD] mb-2", headingFont.className)}>
                    <CountUp to={20} suffix="+" />
                  </div>
                  <div className="text-sm text-[#F9F6DD]/75 font-semibold">Tổng số món</div>
                </div>

                <div className="bg-[#F9F6DD]/10 backdrop-blur-sm border border-[#F9F6DD]/20 rounded-2xl p-6">
                  <div className={cx("text-4xl font-bold text-[#F9F6DD] mb-2", headingFont.className)}>
                    <CountUp to={380} suffix="+" />
                  </div>
                  <div className="text-sm text-[#F9F6DD]/75 font-semibold">Ly phục vụ / ngày</div>
                </div>

                <div className="bg-[#F9F6DD]/10 backdrop-blur-sm border border-[#F9F6DD]/20 rounded-2xl p-6">
                  <div className={cx("text-4xl font-bold text-[#F9F6DD] mb-2", headingFont.className)}>
                    <CountUp to={1200} suffix="+" />
                  </div>
                  <div className="text-sm text-[#F9F6DD]/75 font-semibold">Khách quen / tháng</div>
                </div>

                <div className="bg-[#F9F6DD]/10 backdrop-blur-sm border border-[#F9F6DD]/20 rounded-2xl p-6">
                  <div className={cx("text-4xl font-bold text-[#F9F6DD] mb-2", headingFont.className)}>
                    <CountUp to={99} suffix="/100" />
                  </div>
                  <div className="text-sm text-[#F9F6DD]/75 font-semibold">Đánh giá trung bình</div>
                </div>
              </div>

              <button
                onClick={() => scrollToId("#contact")}
                className="border-2 border-[#F9F6DD] text-[#F9F6DD] px-8 py-4 rounded-full font-extrabold hover:bg-[#F9F6DD] hover:text-[#474F38] transition-all duration-300"
              >
                Liên hệ đặt bàn
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-[#F9F6DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={cx("text-5xl font-bold text-[#474F38] mb-4", headingFont.className)}>Liên Hệ</h2>
            <p className="text-lg text-[#474F38]/75 font-semibold">Ghé quán hoặc liên hệ để đặt bàn nhanh.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: MapPin, title: "Địa chỉ", content: "123 Đường Coffee\nTP. Hồ Chí Minh" },
              { icon: Phone, title: "Điện thoại", content: "(+84) 123 456 789" },
              { icon: Clock, title: "Giờ mở cửa", content: "Mon — Fri: 07:30 — 22:30\nSat — Sun: 07:30 — 23:00" },
            ].map((contact, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-[#474F38]/10"
              >
                <div className="w-16 h-16 bg-[#474F38] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow">
                  <contact.icon className="w-8 h-8 text-[#F9F6DD]" />
                </div>
                <h3 className={cx("text-xl font-bold text-[#474F38] mb-3", headingFont.className)}>
                  {contact.title}
                </h3>
                <p className="text-[#474F38]/75 whitespace-pre-line font-semibold">{contact.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER (no counters, no back-to-top button) */}
      <footer className="bg-[#474F38] text-[#F9F6DD] pt-12 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Coffee className="w-8 h-8" />
                <span className={cx("text-2xl font-bold", headingFont.className)}>Chòn Café</span>
              </div>
              <p className="text-[#F9F6DD]/75 text-sm font-semibold max-w-lg">
                Thức dậy với một điều gì đó đặc biệt. Specialty coffee, không gian ấm, phục vụ ổn định.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span className="inline-flex items-center gap-2 text-sm text-[#F9F6DD]/80 font-semibold">
                  <Star className="w-4 h-4" /> 4.9/5 (1.2k reviews)
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className={cx("font-bold mb-4", headingFont.className)}>Điều hướng</h4>
              <div className="space-y-2 text-sm">
                <button
                  onClick={() => scrollToId("#menu")}
                  className="block text-left text-[#F9F6DD]/75 hover:text-[#F9F6DD] transition-colors font-semibold"
                >
                  Menu
                </button>
                <button
                  onClick={() => scrollToId("#about")}
                  className="block text-left text-[#F9F6DD]/75 hover:text-[#F9F6DD] transition-colors font-semibold"
                >
                  Về chúng tôi
                </button>
                <button
                  onClick={() => scrollToId("#contact")}
                  className="block text-left text-[#F9F6DD]/75 hover:text-[#F9F6DD] transition-colors font-semibold"
                >
                  Liên hệ
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className={cx("font-bold mb-4", headingFont.className)}>Thông tin</h4>
              <div className="space-y-2 text-sm text-[#F9F6DD]/75 font-semibold">
                <p>123 Đường Coffee, TP.HCM</p>
                <p>(+84) 123 456 789</p>
                <p>Mon — Fri: 07:30 — 22:30</p>
                <p>Sat — Sun: 07:30 — 23:00</p>

                <div className="pt-3 flex gap-2">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-xl bg-[#F9F6DD]/10 border border-[#F9F6DD]/15 hover:bg-[#F9F6DD]/15 transition flex items-center justify-center"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-xl bg-[#F9F6DD]/10 border border-[#F9F6DD]/15 hover:bg-[#F9F6DD]/15 transition flex items-center justify-center"
                    aria-label="Facebook"
                  >
                    <span className="text-sm font-extrabold">f</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[#F9F6DD]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#F9F6DD]/75 font-semibold">
            <p>© 2025 Chòn Café. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#F9F6DD] transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-[#F9F6DD] transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-[#F9F6DD] transition-colors">
                Facebook
              </a>
              <a href="#" className="hover:text-[#F9F6DD] transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
