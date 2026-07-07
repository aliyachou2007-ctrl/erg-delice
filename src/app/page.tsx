import Link from "next/link";
import Image from "next/image";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Globe, Leaf, Zap } from "lucide-react";

const categories = [
  { name: "Gamme Standard", href: "/collections/standard", img: "/products/std_fingers.png", desc: "Boulettes, fingers, nuggets, burgers", count: "8 produits", accent: "text-[#005DA8]", bg: "from-[#005DA8]/10 to-[#E8F4FD]" },
  { name: "Gamme Gourmet", href: "/collections/gourmet", img: "/products/gmt_bag_croq.png", desc: "Recettes raffinées, Croq Fish", count: "7 produits", accent: "text-[#005DA8]", bg: "from-[#005DA8]/10 to-[#E8F4FD]" },
  { name: "Gamme Rillettes", href: "/collections/rillettes", img: "/products/ril_citron.png", desc: "Maquereaux & sardines en bocaux", count: "10 produits", accent: "text-[#005DA8]", bg: "from-[#005DA8]/10 to-[#E8F4FD]" },
  { name: "Les Délices de la Fermière", href: "/collections/poulet", img: "/products/df_burger_poulet.png", desc: "Volaille panée pour toute la famille", count: "5 produits", accent: "text-amber-600", bg: "from-amber-100 to-orange-100" },
];

const featured = [
  { name: "Burgers de Poisson", img: "/products/std_burgers.png", badge: "Standard", size: "100g" },
  { name: "Fingers Panés", img: "/products/std_fingers.png", badge: "Standard", size: "31g" },
  { name: "Breaded Croq Fish", img: "/products/gmt_croq_fish.png", badge: "Gourmet", size: "39g" },
  { name: "Citron Confit", img: "/products/ril_citron.png", badge: "Rillettes", size: "110g" },
  { name: "Nuggets Panés", img: "/products/std_nuggets.png", badge: "Standard", size: "17g" },
];

const waveBg = "url(\"data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50c25-20 50 20 100 0' stroke='white' fill='none' stroke-width='2'/%3E%3C/svg%3E\")";
const waveBottom = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 50'%3E%3Cpath fill='%23ffffff' d='M0,25C360,50,720,0,1080,25c180,13,270,8,360,0V50H0Z'/%3E%3C/svg%3E\") no-repeat bottom/100% 50px";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-[#005DA8] via-[#003F72] to-[#005DA8] overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: waveBg, backgroundSize: "100px" }} />

        {/* Floating product images — 3D premium */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" style={{ perspective: "1200px" }}>
          {/* Top-left — Fingers bag */}
          <div className="hero-float-1 absolute -top-2 left-[1%] w-48 sm:w-56 lg:w-64 opacity-25">
            <img src="/products/std_fingers.png" alt=""
              className="w-full h-auto"
              style={{ filter: "drop-shadow(0 8px 6px rgba(0,0,0,0.45)) drop-shadow(0 24px 40px rgba(0,20,60,0.55)) drop-shadow(0 2px 2px rgba(255,255,255,0.08))" }} />
          </div>
          {/* Top-right — Rillettes jar */}
          <div className="hero-float-2 absolute top-8 right-[2%] w-36 sm:w-44 lg:w-52 opacity-20" style={{ animationDelay: "1.5s" }}>
            <img src="/products/ril_citron.png" alt=""
              className="w-full h-auto"
              style={{ filter: "drop-shadow(0 10px 8px rgba(0,0,0,0.5)) drop-shadow(0 28px 44px rgba(0,20,60,0.5)) drop-shadow(0 2px 3px rgba(255,255,255,0.07))" }} />
          </div>
          {/* Mid-left — Burgers bag */}
          <div className="hero-float-3 absolute top-[38%] -left-6 w-44 sm:w-52 lg:w-60 opacity-[0.18]" style={{ animationDelay: "3s" }}>
            <img src="/products/std_burgers.png" alt=""
              className="w-full h-auto"
              style={{ filter: "drop-shadow(0 8px 6px rgba(0,0,0,0.4)) drop-shadow(0 22px 36px rgba(0,20,60,0.45)) drop-shadow(0 2px 2px rgba(255,255,255,0.06))" }} />
          </div>
          {/* Bottom-left — Croq Fish */}
          <div className="hero-float-4 absolute bottom-12 left-[4%] w-40 sm:w-48 lg:w-56 opacity-20" style={{ animationDelay: "0.8s" }}>
            <img src="/products/gmt_croq_fish.png" alt=""
              className="w-full h-auto"
              style={{ filter: "drop-shadow(0 10px 8px rgba(0,0,0,0.5)) drop-shadow(0 26px 42px rgba(0,20,60,0.5)) drop-shadow(0 2px 3px rgba(255,255,255,0.07))" }} />
          </div>
          {/* Bottom-right — Nuggets bag */}
          <div className="hero-float-5 absolute bottom-8 right-[3%] w-44 sm:w-52 lg:w-60 opacity-20" style={{ animationDelay: "2.2s" }}>
            <img src="/products/std_nuggets.png" alt=""
              className="w-full h-auto"
              style={{ filter: "drop-shadow(0 8px 6px rgba(0,0,0,0.45)) drop-shadow(0 24px 40px rgba(0,20,60,0.5)) drop-shadow(0 2px 2px rgba(255,255,255,0.07))" }} />
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-center py-16 sm:py-20 lg:py-24 relative">
          <div className="text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4">Depuis 2013 — Dakhla, Maroc</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] mb-6">
              Produits de la Mer<br /><span className="text-[#E8F4FD]">d&apos;Exception</span>
            </h1>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-lg mb-8">Chaque création ERG Délice capture la fraîcheur et la pureté des eaux de l&apos;Atlantique. Osez la mer !</p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/collections" size="lg" className="bg-white text-[#005DA8] hover:bg-[#E8F4FD] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nos Produits</LinkButton>
              <LinkButton href="/contact" size="lg" className="border-white/40 text-white hover:bg-white/10 font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nous Contacter</LinkButton>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <Image src="/products/product_lineup.png" alt="Gamme ERG Délice" width={800} height={600} quality={95} className="w-full max-w-md drop-shadow-2xl" priority />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12" style={{ background: waveBottom }} />
      </section>

      {/* Trust */}
      <section className="py-12 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: "Certifié IFS", desc: "Standards internationaux", color: "text-[#005DA8] bg-[#005DA8]/10" },
            { icon: Globe, title: "Export Mondial", desc: "Livraison internationale", color: "text-cyan-500 bg-cyan-50" },
            { icon: Leaf, title: "100% Durable", desc: "Pêche responsable", color: "text-green-600 bg-green-50" },
            { icon: Zap, title: "Qualité Premium", desc: "Ingrédients sélectionnés", color: "text-amber-500 bg-amber-50" },
          ].map((b) => (
            <div key={b.title} className="flex items-center gap-4 p-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${b.color}`}><b.icon className="w-6 h-6" /></div>
              <div><p className="text-sm font-bold text-[#003F72]">{b.title}</p><p className="text-xs text-gray-500">{b.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003F72]">Nos Produits</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Quatre gammes de produits fabriqués avec passion à Dakhla — poisson et volaille.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link key={cat.href} href={cat.href}>
                <Card className="group overflow-hidden hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#005DA8]/10 transition-all duration-300 cursor-pointer border-gray-100 py-0 h-full">
                  <div className={`aspect-[4/3] bg-gradient-to-br ${cat.bg} flex items-center justify-center p-8 overflow-hidden`}>
                    <Image src={cat.img} alt={cat.name} width={400} height={400} quality={95} className="h-full w-auto object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-5 text-center">
                    <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${cat.accent}`}>{cat.count}</p>
                    <h3 className="text-sm font-bold text-[#003F72] group-hover:text-[#005DA8] transition-colors leading-snug">{cat.name}</h3>
                    <p className="text-xs text-gray-400 mt-1">{cat.desc}</p>
                    <span className={`inline-block mt-3 text-xs font-bold uppercase tracking-wide ${cat.accent} group-hover:underline`}>Découvrir →</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 sm:py-20 bg-[#E8F4FD]/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#005DA8] mb-4">Qui Sommes-Nous ?</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003F72] mb-6">L&apos;Art de la Délicatesse Marine</h2>
            <p className="text-gray-600 leading-relaxed mb-4">Au cœur de la passion pour la gastronomie, <strong className="text-[#003F72]">ERG Délice</strong> émerge comme une unité culinaire distinctive à Dakhla, capturant l&apos;essence même de la délicatesse marine depuis 2013.</p>
            <p className="text-gray-600 leading-relaxed mb-6">Nos chefs fusionnent innovation et tradition pour créer des produits qui dépassent les attentes.</p>
            <LinkButton href="/about" className="bg-[#005DA8] hover:bg-[#003F72] font-bold uppercase tracking-wide rounded-lg cursor-pointer">En Savoir Plus</LinkButton>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["/products/std_burgers.png", "/products/gmt_croq_fish.png", "/products/ril_citron.png", "/products/std_boulettes.png"].map((src, i) => (
              <div key={src} className={`aspect-square bg-white rounded-2xl overflow-hidden flex items-center justify-center p-6 shadow-sm ${i === 1 ? "mt-8" : i === 2 ? "-mt-4" : i === 3 ? "mt-4" : ""}`}>
                <Image src={src} alt="" width={500} height={500} quality={95} className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003F72]">Produits Phares</h2>
            <p className="text-gray-500 mt-3">Les favoris de nos clients à travers le monde.</p>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4" style={{ scrollbarWidth: "none" }}>
            {featured.map((p) => (
              <div key={p.name} className="snap-start shrink-0 w-64">
                <Card className="overflow-hidden hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 border-gray-100 py-0">
                  <div className="aspect-square bg-[#E8F4FD]/50 flex items-center justify-center p-6 overflow-hidden">
                    <Image src={p.img} alt={p.name} width={360} height={360} quality={95} className="h-full w-auto object-contain drop-shadow-md hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-4 text-center">
                    <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-widest text-[#005DA8] bg-[#005DA8]/10">{p.badge}</Badge>
                    <h3 className="text-sm font-bold text-[#003F72] mt-2">{p.name}</h3>
                    <p className="text-xs text-gray-400 mt-1">{p.size}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <LinkButton href="/collections" className="bg-[#005DA8] hover:bg-[#003F72] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Voir Tous les Produits</LinkButton>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-[#003F72] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: waveBg, backgroundSize: "100px" }} />
        <div className="relative max-w-2xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Intéressé par Nos Produits ?</h2>
          <p className="text-white/60 mb-8">Distributeurs, importateurs — contactez-nous pour une présentation.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <LinkButton href="/contact" size="lg" className="bg-white text-[#003F72] hover:bg-[#E8F4FD] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nous Contacter</LinkButton>
            <LinkButton href="/showroom" size="lg" className="border-white/30 text-white hover:bg-white/10 font-bold uppercase tracking-wide rounded-lg cursor-pointer">Visiter le Showroom</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
