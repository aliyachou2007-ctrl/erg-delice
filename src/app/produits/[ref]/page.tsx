import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LinkButton } from "@/components/link-button";
import { Badge } from "@/components/ui/badge";
import { allProducts, getProductByRef, getRelatedProducts } from "@/lib/products";
import { ShieldCheck, MapPin, Thermometer, Package, ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return allProducts.map((p) => ({ ref: p.ref }));
}

export default async function ProductPage({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  const product = getProductByRef(ref);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  const isRillettes = product.gamme === "Gamme Rillettes";
  const isPoulet = product.gamme === "Les Délices de la Fermière";
  const accentColor = isPoulet ? "#D97706" : "#005DA8";
  const accentBg = isPoulet ? "from-amber-50 to-orange-100" : "from-[#E8F4FD] to-[#c8e0f4]";

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-gray-400">
          <Link href="/" className="hover:text-[#005DA8] transition-colors">Accueil</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-[#005DA8] transition-colors">Produits</Link>
          <span>/</span>
          <Link href={product.gammeHref} className="hover:text-[#005DA8] transition-colors">{product.gamme}</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* Main product section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

            {/* Image */}
            <div className={`sticky top-24 aspect-square bg-gradient-to-br ${accentBg} rounded-3xl flex items-center justify-center p-10 shadow-sm`}>
              <Image
                src={product.img}
                alt={product.name}
                width={600}
                height={600}
                quality={95}
                priority
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>

            {/* Info */}
            <div className="pt-2">
              <Link href={product.gammeHref} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4 hover:underline transition-colors" style={{ color: accentColor }}>
                <ArrowLeft className="w-3 h-3" />
                {product.gamme}
              </Link>

              <div className="flex items-center gap-3 mb-4">
                {product.badge && (
                  <Badge className={`text-[10px] font-bold uppercase tracking-wide ${product.badge === "Épicé" ? "bg-red-500 hover:bg-red-600" : product.badge === "Kids" ? "bg-green-500 hover:bg-green-600" : "bg-[#005DA8] hover:bg-[#003F72]"} text-white`}>
                    {product.badge}
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#003F72] leading-tight mb-4">{product.name}</h1>

              <p className="text-lg text-gray-500 leading-relaxed mb-6">{product.desc}</p>

              <p className="text-gray-600 leading-relaxed mb-8">{product.details}</p>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E8F4FD] rounded-xl flex items-center justify-center shrink-0">
                    <Package className="w-4 h-4 text-[#005DA8]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Poids unitaire</p>
                    <p className="text-sm font-bold text-[#003F72]">{product.size}</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E8F4FD] rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#005DA8]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Origine</p>
                    <p className="text-sm font-bold text-[#003F72]">{product.origin}</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3 col-span-2">
                  <div className="w-9 h-9 bg-[#E8F4FD] rounded-xl flex items-center justify-center shrink-0">
                    <Thermometer className="w-4 h-4 text-[#005DA8]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Conservation</p>
                    <p className="text-sm font-bold text-[#003F72]">{product.conservation}</p>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="flex items-center gap-3 mb-8 p-4 bg-[#E8F4FD]/50 rounded-2xl border border-[#005DA8]/10">
                <ShieldCheck className="w-5 h-5 text-[#005DA8] shrink-0" />
                <p className="text-xs text-[#003F72] font-medium">Produit certifié <strong>IFS Food</strong> et <strong>BSCI</strong> — fabriqué à Dakhla, Maroc selon les standards internationaux.</p>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <LinkButton href="/contact" size="lg" className="font-bold uppercase tracking-wide rounded-xl cursor-pointer" style={{ backgroundColor: accentColor }}>
                  Demander un Devis
                </LinkButton>
                <LinkButton href={product.gammeHref} size="lg" className="border-gray-200 text-gray-700 hover:bg-gray-50 font-bold uppercase tracking-wide rounded-xl cursor-pointer bg-white">
                  Voir la Collection
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-14 bg-gray-50 border-t border-gray-100">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold text-[#003F72] mb-8">Autres produits de la {product.gamme}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <Link key={p.ref} href={`/produits/${p.ref}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <div className={`aspect-square bg-gradient-to-br ${accentBg} flex items-center justify-center p-6`}>
                    <Image src={p.img} alt={p.name} width={300} height={300} quality={90} className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: accentColor }}>{p.size}</p>
                    <h3 className="text-sm font-bold text-[#003F72] leading-snug group-hover:text-[#005DA8] transition-colors">{p.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA bottom */}
      <section className="py-14 bg-[#003F72] text-white text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold mb-3">Intéressé par ce produit ?</h2>
          <p className="text-white/60 mb-6 text-sm">Contactez notre équipe pour des informations tarifaires ou un échantillon.</p>
          <LinkButton href="/contact" size="lg" className="bg-white text-[#003F72] hover:bg-[#E8F4FD] font-bold uppercase tracking-wide rounded-xl cursor-pointer">
            Nous Contacter
          </LinkButton>
        </div>
      </section>
    </>
  );
}
