import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import { HeroBanner } from "@/components/hero-banner";

export default function Collections() {
  return (
    <>
      <HeroBanner label="4 Gammes — 30 Produits" title="Nos" highlight="Produits" desc="Découvrez nos quatre gammes de produits, fabriqués avec soin à Dakhla." />

      {/* Standard — large */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Link href="/collections/standard">
            <Card className="group overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-100 py-0">
              <div className="grid lg:grid-cols-2">
                <div className="aspect-[4/3] lg:aspect-auto bg-gradient-to-br from-[#005DA8]/10 to-[#E8F4FD] flex items-center justify-center p-12 overflow-hidden">
                  <Image src="/products/std_fingers.png" alt="Gamme Standard" width={500} height={500} quality={95} className="w-3/4 max-w-xs object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-10 sm:p-14 flex flex-col justify-center">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#005DA8] mb-3">Collection 01 — 8 Produits</p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003F72] group-hover:text-[#005DA8] transition-colors mb-4">Gamme Standard</h2>
                  <p className="text-gray-500 leading-relaxed mb-4">Boulettes, fingers, nuggets et burgers de poisson. L&apos;essence de la mer au quotidien.</p>
                  <p className="text-sm text-gray-400 mb-6">Boulettes épicées · Boulettes · Fingers · Nuggets · Burgers · Burgers panés · Filets sardines · Filets</p>
                  <span className="inline-block self-start"><Button className="bg-[#005DA8] hover:bg-[#003F72] font-bold uppercase tracking-wide rounded-lg">Découvrir la Collection →</Button></span>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* Gourmet + Rillettes */}
      <section className="pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
          <Link href="/collections/gourmet">
            <Card className="group overflow-hidden hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-100 py-0">
              <div className="aspect-[4/3] bg-gradient-to-br from-[#005DA8]/10 to-[#E8F4FD] flex items-center justify-center p-10 overflow-hidden relative">
                <Image src="/products/gmt_bag_croq.png" alt="Gamme Gourmet" width={500} height={500} quality={95} className="w-2/3 object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-4 right-4 bg-[#005DA8] text-white text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full">Nouveau</span>
              </div>
              <CardContent className="p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#005DA8] mb-2">Collection 02 — 7 Produits</p>
                <h3 className="text-2xl font-extrabold text-[#003F72] group-hover:text-[#005DA8] transition-colors mb-2">Gamme Gourmet</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Recettes raffinées, Croq Fish, boulettes panées et plus.</p>
                <span className="text-xs font-bold uppercase tracking-wide text-[#005DA8] group-hover:underline">Découvrir →</span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/collections/rillettes">
            <Card className="group overflow-hidden hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-100 py-0">
              <div className="aspect-[4/3] bg-gradient-to-br from-[#005DA8]/10 to-[#E8F4FD] flex items-center justify-center p-10 overflow-hidden">
                <Image src="/products/ril_citron.png" alt="Gamme Rillettes" width={500} height={500} quality={95} className="w-2/3 object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#005DA8] mb-2">Collection 03 — 10 Produits</p>
                <h3 className="text-2xl font-extrabold text-[#003F72] group-hover:text-[#005DA8] transition-colors mb-2">Gamme Rillettes</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Rillettes artisanales de maquereaux et sardines en bocaux 110g.</p>
                <span className="text-xs font-bold uppercase tracking-wide text-[#005DA8] group-hover:underline">Découvrir →</span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Délices de la Fermière — chicken — large card reversed */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Link href="/collections/poulet">
            <Card className="group overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-100 py-0 bg-gradient-to-r from-amber-50 to-orange-50">
              <div className="grid lg:grid-cols-2">
                <div className="p-10 sm:p-14 flex flex-col justify-center order-2 lg:order-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">Collection 04 — 5 Produits · Volaille</p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003F72] group-hover:text-amber-600 transition-colors mb-4">Les Délices de la Fermière</h2>
                  <p className="text-gray-500 leading-relaxed mb-4">Burgers, fingers, nuggets et escalopes de poulet. Une gamme volaille panée pour toute la famille.</p>
                  <p className="text-sm text-gray-400 mb-6">Burger de poulet · Fingers de poulet · Nuggets de poulet · Escalopes · Kids Chicken</p>
                  <span className="inline-block self-start"><Button className="bg-amber-500 hover:bg-amber-600 text-white font-bold uppercase tracking-wide rounded-lg">Découvrir la Collection →</Button></span>
                </div>
                <div className="aspect-[4/3] lg:aspect-auto bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center p-12 overflow-hidden order-1 lg:order-2">
                  <Image src="/products/df_burger_poulet.png" alt="Les Délices de la Fermière" width={500} height={500} quality={95} className="w-3/4 max-w-xs object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#003F72] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50c25-20 50 20 100 0' stroke='white' fill='none' stroke-width='2'/%3E%3C/svg%3E\")", backgroundSize: "100px" }} />
        <div className="relative max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold mb-4">Intéressé par Nos Produits ?</h2>
          <p className="text-white/60 mb-8">Contactez-nous pour une présentation de nos collections.</p>
          <LinkButton href="/contact" size="lg" className="bg-white text-[#003F72] hover:bg-[#E8F4FD] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nous Contacter</LinkButton>
        </div>
      </section>
    </>
  );
}
