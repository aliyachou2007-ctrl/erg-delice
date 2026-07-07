"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Menu, Home, Search } from "lucide-react";

function FbIcon({ className }: { className?: string }) { return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>; }
function IgIcon({ className }: { className?: string }) { return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>; }
function YtIcon({ className }: { className?: string }) { return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>; }

const collections = [
  { name: "Gamme Standard", href: "/collections/standard", count: "8 produits" },
  { name: "Gamme Gourmet", href: "/collections/gourmet", count: "7 produits" },
  { name: "Gamme Rillettes", href: "/collections/rillettes", count: "10 produits" },
  { name: "Les Délices de la Fermière", href: "/collections/poulet", count: "5 produits · Volaille" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between h-10">
          <div className="flex items-center gap-4 text-[11px] text-gray-400">
            <span>Dakhla, Maroc</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">+212 668-587329</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/ergdelice?igsh=MWg3a2RlNmhsYTd5bQ==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#005DA8] transition-colors"><IgIcon className="w-3.5 h-3.5" /></a>
            <span className="text-gray-200">|</span>
            <Link href="/contact" className="text-[11px] font-bold uppercase tracking-widest text-[#003F72] hover:text-[#005DA8] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Centered logo */}
      <div className="bg-white relative z-10">
        <div className="max-w-[1200px] mx-auto px-4 flex justify-center py-4">
          <Link href="/" onClick={(e) => { e.preventDefault(); router.push("/"); router.refresh(); }} className="flex flex-col items-center gap-1">
            <Image src="/logo-erg.png" alt="ERG Délice" width={220} height={220} quality={100} priority className="w-56 h-auto object-contain" />
            <div className="flex items-center justify-center gap-1.5 mt-2 pt-1.5 border-t border-gray-100">
                <svg width="18" height="14" viewBox="0 0 54 40" fill="none">
                  <rect x="0"  y="30" width="54" height="8" rx="1.5" fill="#1A3A8C"/>
                  <rect x="5"  y="20" width="44" height="8" rx="1.5" fill="#1A3A8C"/>
                  <rect x="11" y="10" width="32" height="8" rx="1.5" fill="#1A3A8C"/>
                  <rect x="17" y="0"  width="20" height="8" rx="1.5" fill="#1A3A8C"/>
                </svg>
                <span className="text-[6.5px] font-bold uppercase tracking-[2px] text-[#1A3A8C]">King Pelagique Group</span>
              </div>
          </Link>
        </div>
      </div>

      {/* Nav bar — order: Accueil | Qui Sommes-Nous | Produits | Showroom | Contact */}
      <nav className="bg-white border-y-2 border-[#005DA8]/10 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Desktop */}
          <div className="hidden lg:flex items-center justify-between h-14">
            <Link href="/" className="text-[#005DA8] hover:text-[#003F72] transition-colors">
              <Home className="w-5 h-5" />
            </Link>

            <NavigationMenu>
              <NavigationMenuList className="gap-0">
                <NavigationMenuItem>
                  <Link href="/about" className={`px-5 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${isActive("/about") ? "text-[#005DA8]" : "text-gray-700 hover:text-[#005DA8]"}`}>
                    Qui Sommes-Nous ?
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={`text-[13px] font-bold uppercase tracking-wide bg-transparent ${isActive("/collections") ? "text-[#005DA8]" : "text-gray-700"}`}>
                    Produits
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-56 p-2">
                      {collections.map((c) => (
                        <Link key={c.href} href={c.href} className={`block px-4 py-2.5 text-sm rounded-md transition-colors ${isActive(c.href) ? "bg-[#E8F4FD] text-[#005DA8] font-medium" : "text-gray-600 hover:bg-[#E8F4FD] hover:text-[#005DA8]"}`}>
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/showroom" className={`px-5 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${isActive("/showroom") ? "text-[#005DA8]" : "text-gray-700 hover:text-[#005DA8]"}`}>
                    Showroom
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/contact" className={`px-5 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${isActive("/contact") ? "text-[#005DA8]" : "text-gray-700 hover:text-[#005DA8]"}`}>
                    Contact
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <button className="text-[#005DA8] hover:text-[#003F72] transition-colors cursor-pointer">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden items-center justify-between h-12">
            <Link href="/" className="text-[#005DA8]"><Home className="w-5 h-5" /></Link>
            <span className="font-bold text-sm text-[#003F72]">ERG Délice</span>
            <button onClick={() => setOpen(true)} className="cursor-pointer p-1"><Menu className="w-5 h-5 text-gray-600" /></button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetContent side="right" className="w-80">
                <div className="pt-8 space-y-1">
                  <Link href="/" onClick={() => setOpen(false)} className={`block px-4 py-3 text-sm font-bold uppercase tracking-wide rounded-lg ${pathname === "/" ? "text-[#005DA8] bg-[#E8F4FD]" : "text-gray-700 hover:bg-gray-50"}`}>Accueil</Link>
                  <Link href="/about" onClick={() => setOpen(false)} className={`block px-4 py-3 text-sm font-bold uppercase tracking-wide rounded-lg ${isActive("/about") ? "text-[#005DA8] bg-[#E8F4FD]" : "text-gray-700 hover:bg-gray-50"}`}>Qui Sommes-Nous ?</Link>
                  <Link href="/collections" onClick={() => setOpen(false)} className={`block px-4 py-3 text-sm font-bold uppercase tracking-wide rounded-lg ${isActive("/collections") ? "text-[#005DA8] bg-[#E8F4FD]" : "text-gray-700 hover:bg-gray-50"}`}>Produits</Link>
                  <div className="pl-8 space-y-1">
                    {collections.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block px-4 py-2 text-sm text-gray-500 hover:text-[#005DA8]">{c.name}</Link>
                    ))}
                  </div>
                  <Link href="/showroom" onClick={() => setOpen(false)} className={`block px-4 py-3 text-sm font-bold uppercase tracking-wide rounded-lg ${isActive("/showroom") ? "text-[#005DA8] bg-[#E8F4FD]" : "text-gray-700 hover:bg-gray-50"}`}>Showroom</Link>
                  <Link href="/contact" onClick={() => setOpen(false)} className={`block px-4 py-3 text-sm font-bold uppercase tracking-wide rounded-lg ${isActive("/contact") ? "text-[#005DA8] bg-[#E8F4FD]" : "text-gray-700 hover:bg-gray-50"}`}>Contact</Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
