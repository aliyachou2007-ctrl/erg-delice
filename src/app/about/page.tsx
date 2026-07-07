import Link from "next/link";
import Image from "next/image";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import { HeroBanner } from "@/components/hero-banner";
import { ShieldCheck, Leaf, Zap } from "lucide-react";

export default function About() {
  return (
    <>
      <HeroBanner label="Depuis 2013 — Dakhla" title="Notre" highlight="Histoire" desc="Au cœur de la passion pour la gastronomie, ERG Délice capture l'essence de la mer." />

      {/* Story */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#005DA8] mb-4">Qui Sommes-Nous ?</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003F72] mb-6">L&apos;Art de la Délicatesse Marine</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Au cœur de la passion pour la gastronomie et la recherche constante de l&apos;excellence, <strong className="text-[#003F72]">ERG Délice</strong> émerge comme une unité culinaire distinctive à Dakhla, capturant l&apos;essence même de la délicatesse marine.</p>
              <p>Depuis notre création en <strong className="text-[#003F72]">2013</strong>, nous nous sommes engagés à offrir une expérience gastronomique exceptionnelle, élevant chaque bouchée à une symphonie de saveurs raffinées.</p>
              <p>Nos chefs talentueux fusionnent innovation et tradition pour créer des produits qui dépassent les attentes. Chaque étape de notre processus de fabrication est empreinte de soin, de précision, et de dévouement.</p>
              <p>Chez ERG Délice, nous croyons que la fraîcheur est la clé d&apos;une expérience gustative inoubliable. Nos ingrédients sont soigneusement sélectionnés auprès de fournisseurs de confiance.</p>
            </div>
            <LinkButton href="/contact" className="mt-8 bg-[#005DA8] hover:bg-[#003F72] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nous Contacter</LinkButton>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["/products/std_burgers.png", "/products/gmt_croq_fish.png", "/products/ril_citron.png", "/products/std_boulettes.png"].map((src, i) => (
              <div key={src} className={`aspect-square bg-[#E8F4FD]/40 rounded-2xl overflow-hidden flex items-center justify-center p-6 ${i === 1 ? "mt-8" : i === 2 ? "-mt-4" : i === 3 ? "mt-4" : ""}`}>
                <Image src={src} alt="" width={500} height={500} quality={95} className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-[#005DA8] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50c25-20 50 20 100 0' stroke='white' fill='none' stroke-width='2'/%3E%3C/svg%3E\")", backgroundSize: "100px" }} />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">Nos Valeurs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Qualité", desc: "Sélection rigoureuse des ingrédients, processus méticuleux, aucun compromis sur les détails.", icon: ShieldCheck },
              { title: "Durabilité", desc: "Pratiques durables pour préserver la richesse des océans pour les générations futures.", icon: Leaf },
              { title: "Innovation", desc: "Nouvelles saveurs, combinaisons inattendues, processus en constante évolution.", icon: Zap },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 text-center border border-white/20 shadow-lg">
                <div className="w-16 h-16 bg-[#E8F4FD] rounded-full mx-auto flex items-center justify-center mb-6"><v.icon className="w-8 h-8 text-[#005DA8]" /></div>
                <h3 className="text-lg font-bold mb-3 text-[#003F72]">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-[#003F72] text-center mb-12">Notre Processus</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Sélection", desc: "Ingrédients soigneusement sélectionnés auprès de fournisseurs de confiance." },
              { num: "02", title: "Préparation", desc: "Nos chefs fusionnent innovation et tradition dans chaque étape." },
              { num: "03", title: "Contrôle", desc: "Qualité vérifiée à chaque étape. Certifiée IFS et BSCI." },
              { num: "04", title: "Livraison", desc: "Produits livrés dans les meilleures conditions vers 30+ pays." },
            ].map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-16 h-16 bg-[#E8F4FD] rounded-full mx-auto flex items-center justify-center mb-5"><span className="text-2xl font-extrabold text-[#005DA8]">{s.num}</span></div>
                <h3 className="text-sm font-bold text-[#003F72] uppercase tracking-wide mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { num: "13+", label: "Années d'Expérience" },
            { num: "18", label: "Produits" },
            { num: "30+", label: "Pays Desservis" },
            { num: "4", label: "Collections" },
          ].map((s) => (
            <div key={s.label}><p className="text-5xl font-extrabold text-[#003F72]">{s.num}</p><p className="text-sm text-gray-500 mt-2">{s.label}</p></div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-extrabold text-[#003F72] mb-2">Nos Certifications de Qualité</h2>
          <p className="text-gray-500 text-sm mb-12">ERG Délice est certifiée par les standards internationaux les plus exigeants.</p>
          <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16">
            {[
              { src: "/cert-ifs.png", label: "International Featured Standards", name: "IFS", big: false },
              { src: "/cert-bsci.png", label: "Business Social Compliance Initiative", name: "BSCI", big: false },
              { src: "/cert-brc.jpg", label: "Food Safety Certificated", name: "BRCS", big: false },
              { src: "/cert-fos.jpg", label: "Pêche Durable", name: "Friend of the Sea", big: true },
            ].map((cert) => (
              <div key={cert.name} className="flex flex-col items-center gap-3">
                <div className={`${cert.big ? "w-48 h-36 p-2" : "w-32 h-24 p-3"} bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center`}>
                  <img src={cert.src} alt={cert.name} className="max-w-full max-h-full object-contain" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#003F72] uppercase tracking-wide">{cert.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{cert.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#003F72] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold mb-4">Travaillons Ensemble</h2>
          <p className="text-white/60 mb-8">Distributeurs, importateurs — contactez-nous pour découvrir nos collections.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <LinkButton href="/collections" size="lg" className="bg-white text-[#003F72] hover:bg-[#E8F4FD] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nos Produits</LinkButton>
            <LinkButton href="/contact" size="lg" className="border-white/30 text-white hover:bg-white/10 font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nous Contacter</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
