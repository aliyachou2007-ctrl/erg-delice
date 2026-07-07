import Link from "next/link";
import Image from "next/image";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroBanner } from "@/components/hero-banner";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

export default function Showroom() {
  return (
    <>
      <HeroBanner label="Dakhla, Maroc" title="Notre" highlight="Showroom" desc="Découvrez nos collections dans un cadre exceptionnel. Visite sur rendez-vous." />

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-extrabold text-[#003F72] mb-8">Visitez Notre Espace</h2>
            <div className="space-y-6">
              {[
                { icon: MapPin, title: "Adresse", content: "234, Zone Industrielle Hay Assalam\nBP 321, Dakhla 73000, Maroc" },
                { icon: Clock, title: "Horaires", content: "Lundi — Vendredi: 08h00 — 17h00\nSamedi: 09h00 — 13h00\nDimanche: Fermé" },
                { icon: Phone, title: "Téléphone", content: "+212 668-587329", href: "tel:+212668587329" },
                { icon: Mail, title: "Email", content: "yassine.rabii@kingpelagique.ma", href: "mailto:yassine.rabii@kingpelagique.ma" },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-[#E8F4FD] rounded-xl flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#005DA8]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#003F72] mb-1">{item.title}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-gray-500 hover:text-[#005DA8] transition-colors">{item.content}</a>
                    ) : (
                      <p className="text-sm text-gray-500 whitespace-pre-line">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
              <LinkButton href="/contact" className="mt-4 bg-[#005DA8] hover:bg-[#003F72] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Prendre Rendez-vous</LinkButton>
            </div>
          </div>
          <div className="space-y-4">
            <div className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28844.78!2d-15.95!3d23.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc22490e7c3f1b1d%3A0x5a0b0b0e5a0b0b0e!2sDakhla%2C%20Morocco!5e0!3m2!1sfr!2sma!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="ERG Délice — Dakhla" />
            </div>
            <div className="aspect-[2/1] bg-gradient-to-br from-[#005DA8]/10 to-[#E8F4FD] rounded-2xl flex items-center justify-center p-8">
              <Image src="/products/product_lineup.png" alt="Nos produits" width={500} height={200} className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-[#003F72] text-center mb-12">Votre Visite</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Présentation Privée", desc: "Découvrez nos trois collections avec une présentation personnalisée." },
              { num: "02", title: "Dégustation", desc: "Goûtez à l'excellence avec une explication de notre savoir-faire." },
              { num: "03", title: "Visite des Installations", desc: "Observez notre processus de fabrication artisanal." },
            ].map((s) => (
              <Card key={s.num} className="text-center border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[#E8F4FD] rounded-full mx-auto flex items-center justify-center mb-6">
                    <span className="text-2xl font-extrabold text-[#005DA8]">{s.num}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#003F72] uppercase tracking-wide mb-3">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#003F72] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold mb-4">Préférez-vous Nous Écrire ?</h2>
          <p className="text-white/60 mb-8">Notre équipe est à votre disposition pour toute demande.</p>
          <LinkButton href="/contact" size="lg" className="bg-white text-[#003F72] hover:bg-[#E8F4FD] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nous Contacter</LinkButton>
        </div>
      </section>
    </>
  );
}
