import Link from "next/link";
import Image from "next/image";
import { LinkButton } from "@/components/link-button";
import { HeroBanner } from "@/components/hero-banner";
import { ProductGrid } from "@/components/product-grid";
import { poulet } from "@/lib/products";

export default function Poulet() {
  return (
    <>
      <HeroBanner label="Collection 04 — 5 Produits" title="Les Délices de" highlight="la Fermière" desc="Une gamme de volaille panée, légère et savoureuse — pour toute la famille." />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4">
        <p className="text-xs text-gray-400"><Link href="/" className="hover:text-[#005DA8]">Accueil</Link> / <Link href="/collections" className="hover:text-[#005DA8]">Produits</Link> / <span className="text-gray-700">Les Délices de la Fermière</span></p>
      </div>

      <section className="pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#005DA8] mb-3">Collection 04 — 5 Produits</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003F72] mb-4">Les Délices de la Fermière</h2>
            <p className="text-gray-500 leading-relaxed mb-6">Des produits de volaille soigneusement préparés, panés avec expertise pour offrir une expérience gustative unique. De la ferme à votre assiette, la qualité avant tout.</p>
            <LinkButton href="/contact" className="border-[#005DA8] text-[#005DA8] hover:bg-[#005DA8] hover:text-white font-bold uppercase tracking-wide rounded-lg cursor-pointer">Demander des Informations</LinkButton>
          </div>
          <div className="aspect-square bg-gradient-to-br from-[#005DA8]/10 to-[#E8F4FD] rounded-2xl flex items-center justify-center p-12">
            <Image src="/products/df_burger_poulet.png" alt="Les Délices de la Fermière" width={500} height={500} quality={95} className="w-3/4 object-contain drop-shadow-xl" />
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h3 className="text-2xl font-extrabold text-[#003F72] mb-8">Tous les Produits</h3>
          <ProductGrid products={poulet} />
        </div>
      </section>

      <section className="py-14 bg-white border-y border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-10">Nos Marques</p>
          <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16">
            {[
              { src: "/logo-fermiere.jpg", name: "La Marinière" },
              { src: "/logo-mariniere-gourmet.jpg", name: "La Marinière Gourmet" },
              { src: "/logo-mariniere.jpg", name: "Les Délices de la Fermière" },
            ].map((brand) => (
              <div key={brand.name} className="flex flex-col items-center gap-3">
                <div className="w-52 h-40 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center p-5">
                  <Image src={brand.src} alt={brand.name} width={400} height={300} quality={100} className="max-w-full max-h-full object-contain" />
                </div>
                <p className="text-xs font-bold text-[#003F72] uppercase tracking-wide">{brand.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h3 className="text-lg font-bold text-[#003F72] text-center mb-8">Autres Collections</h3>
          <div className="grid md:grid-cols-3 gap-5">
            <Link href="/collections/standard" className="group flex items-center gap-5 bg-white p-5 rounded-xl border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all">
              <div className="w-20 h-20 bg-[#E8F4FD]/50 rounded-lg flex items-center justify-center shrink-0"><Image src="/products/std_fingers.png" alt="" width={112} height={112} quality={90} className="w-14 object-contain" /></div>
              <div><p className="text-[10px] font-bold uppercase tracking-widest text-[#005DA8] mb-1">8 Produits</p><h4 className="font-bold text-[#003F72] group-hover:text-[#005DA8] transition-colors">Gamme Standard</h4></div>
            </Link>
            <Link href="/collections/gourmet" className="group flex items-center gap-5 bg-white p-5 rounded-xl border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all">
              <div className="w-20 h-20 bg-[#E8F4FD]/50 rounded-lg flex items-center justify-center shrink-0"><Image src="/products/gmt_bag_croq.png" alt="" width={112} height={112} quality={90} className="w-14 object-contain" /></div>
              <div><p className="text-[10px] font-bold uppercase tracking-widest text-[#005DA8] mb-1">7 Produits</p><h4 className="font-bold text-[#003F72] group-hover:text-[#005DA8] transition-colors">Gamme Gourmet</h4></div>
            </Link>
            <Link href="/collections/rillettes" className="group flex items-center gap-5 bg-white p-5 rounded-xl border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all">
              <div className="w-20 h-20 bg-[#E8F4FD]/50 rounded-lg flex items-center justify-center shrink-0"><Image src="/products/ril_citron.png" alt="" width={112} height={112} quality={90} className="w-14 object-contain" /></div>
              <div><p className="text-[10px] font-bold uppercase tracking-widest text-[#005DA8] mb-1">10 Produits</p><h4 className="font-bold text-[#003F72] group-hover:text-[#005DA8] transition-colors">Gamme Rillettes</h4></div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#003F72] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Intéressé par cette collection ?</h2>
          <p className="text-white/60 mb-6">Contactez-nous pour un échantillon ou une présentation.</p>
          <LinkButton href="/contact" size="lg" className="bg-white text-[#003F72] hover:bg-[#E8F4FD] font-bold uppercase tracking-wide rounded-lg cursor-pointer">Nous Contacter</LinkButton>
        </div>
      </section>
    </>
  );
}
