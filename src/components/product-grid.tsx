import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/products";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map((p) => (
        <Link key={p.ref} href={`/produits/${p.ref}`}>
          <Card className="group overflow-hidden hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#005DA8]/10 transition-all duration-300 border-gray-100 py-0 cursor-pointer h-full">
            <div className="aspect-square bg-[#E8F4FD]/40 flex items-center justify-center p-8 overflow-hidden relative">
              <Image src={p.img} alt={p.name} width={400} height={400} quality={95} className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500" />
              {p.badge && (
                <Badge className={`absolute top-3 left-3 text-[9px] font-bold uppercase tracking-wide ${p.badge === "Épicé" ? "bg-red-500 text-white hover:bg-red-600" : p.badge === "Kids" ? "bg-green-500 text-white hover:bg-green-600" : "bg-[#005DA8] text-white hover:bg-[#003F72]"}`}>
                  {p.badge}
                </Badge>
              )}
            </div>
            <CardContent className="p-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#005DA8] mb-1">{p.size}</p>
              <h3 className="text-sm font-bold text-[#003F72] mb-1 group-hover:text-[#005DA8] transition-colors">{p.name}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
              <span className="inline-block mt-3 text-[10px] font-bold uppercase tracking-widest text-[#005DA8] group-hover:underline">Voir le produit →</span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
