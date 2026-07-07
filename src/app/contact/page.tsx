"use client";

import Link from "next/link";
import { useState } from "react";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroBanner } from "@/components/hero-banner";
import { MapPin, Phone, Mail, Building2 } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <>
      <HeroBanner label="Contactez-Nous" title="Parlons" highlight="Ensemble" desc="Distributeur, importateur ou simplement curieux — nous serions ravis d'échanger avec vous." />

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-16">

            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-extrabold text-[#003F72] mb-8">Envoyez-nous un Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div><Label htmlFor="name" className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2 block">Nom Complet</Label><Input id="name" placeholder="Votre nom" required className="bg-gray-50 border-gray-200 rounded-lg h-12" /></div>
                  <div><Label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2 block">Email</Label><Input id="email" type="email" placeholder="vous@exemple.com" required className="bg-gray-50 border-gray-200 rounded-lg h-12" /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div><Label htmlFor="company" className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2 block">Entreprise</Label><Input id="company" placeholder="Nom de votre entreprise" className="bg-gray-50 border-gray-200 rounded-lg h-12" /></div>
                  <div><Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2 block">Téléphone</Label><Input id="phone" type="tel" placeholder="+212..." className="bg-gray-50 border-gray-200 rounded-lg h-12" /></div>
                </div>
                <div>
                  <Label className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2 block">Objet</Label>
                  <Select>
                    <SelectTrigger className="bg-gray-50 border-gray-200 rounded-lg h-12"><SelectValue placeholder="Sélectionner un objet" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="info">Demander des informations</SelectItem>
                      <SelectItem value="distribution">Distribution & import</SelectItem>
                      <SelectItem value="private-label">Marque blanche / Private label</SelectItem>
                      <SelectItem value="rdv">Prendre rendez-vous showroom</SelectItem>
                      <SelectItem value="quality">Qualité & certifications</SelectItem>
                      <SelectItem value="press">Presse & médias</SelectItem>
                      <SelectItem value="other">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label htmlFor="message" className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2 block">Message</Label><Textarea id="message" placeholder="Décrivez votre demande..." rows={6} required className="bg-gray-50 border-gray-200 rounded-lg" /></div>
                <Button type="submit" className="bg-[#005DA8] hover:bg-[#003F72] font-bold uppercase tracking-wide rounded-lg h-12 px-8 cursor-pointer">Envoyer le Message</Button>
                {sent && <p className="text-sm text-green-600 font-medium">Message envoyé avec succès. Nous vous répondrons dans les plus brefs délais.</p>}
              </form>
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-extrabold text-[#003F72] mb-8">Nos Coordonnées</h2>
              <div className="space-y-6">
                {[
                  { icon: MapPin, title: "Adresse", content: "234, Z.I. Hay Assalam BP 321\nDakhla 73000, Maroc" },
                  { icon: Phone, title: "Téléphone", content: "+212 668-587329", href: "tel:+212668587329" },
                  { icon: Mail, title: "Email", content: "yassine.rabii@kingpelagique.ma", href: "mailto:yassine.rabii@kingpelagique.ma" },
                  { icon: Building2, title: "Groupe", content: "King Pelagique Group" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 bg-[#E8F4FD] rounded-xl flex items-center justify-center shrink-0"><item.icon className="w-5 h-5 text-[#005DA8]" /></div>
                    <div>
                      <p className="text-sm font-bold text-[#003F72] mb-1">{item.title}</p>
                      {item.href ? <a href={item.href} className="text-sm text-gray-500 hover:text-[#005DA8] transition-colors">{item.content}</a> : <p className="text-sm text-gray-500 whitespace-pre-line">{item.content}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 space-y-3">
                {[
                  { title: "Demander des Informations", desc: "Recevez notre catalogue et tarifs export", href: "mailto:yassine.rabii@kingpelagique.ma?subject=Demande%20d'informations" },
                  { title: "Visiter le Showroom", desc: "Réservez une visite à Dakhla", href: "/showroom" },
                  { title: "Demander un Échantillon", desc: "Testez nos produits avant de commander", href: "mailto:yassine.rabii@kingpelagique.ma?subject=Demande%20d'échantillons" },
                ].map((a) => (
                  <Link key={a.title} href={a.href} className="block bg-[#E8F4FD] border border-[#005DA8]/10 p-5 rounded-xl hover:border-[#005DA8]/30 transition-colors group">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#005DA8] mb-1">{a.title}</p>
                    <p className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors">{a.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <div className="h-[400px] bg-gray-100 border-y border-gray-200">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28844.78!2d-15.95!3d23.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc22490e7c3f1b1d%3A0x5a0b0b0e5a0b0b0e!2sDakhla%2C%20Morocco!5e0!3m2!1sfr!2sma!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="ERG Délice — Dakhla, Maroc" />
      </div>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-[#003F72] text-center mb-12">Questions Fréquentes</h2>
          <Accordion className="space-y-3">
            {[
              { q: "Comment devenir distributeur ERG Délice ?", a: "Contactez-nous via le formulaire en sélectionnant \"Distribution & import\". Notre équipe commerciale vous répondra sous 48h avec les conditions de partenariat, catalogues et tarifs export." },
              { q: "Quelles certifications possédez-vous ?", a: "ERG Délice est certifiée IFS Food (International Featured Standards) et BSCI (Business Social Compliance Initiative), garantissant qualité, sécurité alimentaire et responsabilité sociale." },
              { q: "Proposez-vous la marque blanche ?", a: "Oui, nous proposons des solutions de marque blanche (private label) pour l'ensemble de nos gammes. Sachets imprimés personnalisés ou sachets neutres selon vos besoins." },
              { q: "Dans quels pays exportez-vous ?", a: "Nous exportons dans plus de 30 pays : Europe, Afrique, Moyen-Orient et Asie. Contactez-nous pour vérifier la disponibilité dans votre région." },
              { q: "Peut-on visiter le showroom ?", a: "Absolument. Notre showroom et nos installations de production à Dakhla sont ouverts sur rendez-vous." },
            ].map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-white rounded-xl border border-gray-200 px-6">
                <AccordionTrigger className="text-sm font-bold text-[#003F72] hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-gray-500 leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
