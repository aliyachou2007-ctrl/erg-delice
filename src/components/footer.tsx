import Link from "next/link";

function FbIcon({ className }: { className?: string }) { return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>; }
function IgIcon({ className }: { className?: string }) { return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>; }
function YtIcon({ className }: { className?: string }) { return <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>; }

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/5">
          <div>
            <div className="flex flex-col mb-4">
              <img src="/logo-erg.png" alt="ERG Délice" className="w-28 h-auto object-contain brightness-0 invert opacity-90" />
              <span className="block text-[8px] text-white/30 uppercase tracking-[1.5px] mt-1">King Pelagique Group</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-5">Produits de la mer d&apos;exception, fabriqués avec passion à Dakhla, Maroc. Membre du King Pelagique Group.</p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/ergdelice?igsh=MWg3a2RlNmhsYTd5bQ==" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#005DA8] transition-colors"><IgIcon className="w-4 h-4" /></a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-5">Nos Produits</h4>
            <div className="space-y-3 text-sm text-white/50">
              <Link href="/collections" className="block hover:text-white transition-colors">Toutes les Collections</Link>
              <Link href="/collections/standard" className="block hover:text-white transition-colors">Gamme Standard</Link>
              <Link href="/collections/gourmet" className="block hover:text-white transition-colors">Gamme Gourmet</Link>
              <Link href="/collections/rillettes" className="block hover:text-white transition-colors">Gamme Rillettes</Link>
              <Link href="/collections/poulet" className="block hover:text-white transition-colors">Les Délices de la Fermière</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-5">L&apos;Entreprise</h4>
            <div className="space-y-3 text-sm text-white/50">
              <Link href="/about" className="block hover:text-white transition-colors">Qui Sommes-Nous ?</Link>
              <Link href="/showroom" className="block hover:text-white transition-colors">Showroom</Link>
              <Link href="/contact" className="block hover:text-white transition-colors">Nous Contacter</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-5">Contact</h4>
            <div className="space-y-3 text-sm text-white/50">
              <p>234, Z.I. Hay Assalam BP 321</p>
              <p>Dakhla 73000, Maroc</p>
              <p className="pt-1">+212 668-587329</p>
              <a href="mailto:yassine.rabii@kingpelagique.ma" className="block hover:text-white transition-colors">yassine.rabii@kingpelagique.ma</a>
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">&copy; 2026 ERG Délice — King Pelagique Group. Tous droits réservés.</p>
          <div className="flex gap-6 text-[10px] text-white/20 uppercase tracking-wider">
            <span>IFS Certifié</span>
            <span>BSCI</span>
            <span>La Marinière</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
