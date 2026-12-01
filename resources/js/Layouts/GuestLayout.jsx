import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

export default function GuestLayout({
    children,
    image = '/hero.webp',
    badge = 'WARISAN NUSANTARA',
    eyebrow = 'KEMBALI KE AKAR KREATIVITAS',
    quote = 'Setiap goresan punya makna.',
    subquote = 'Lanjutkan perjalanan kreatif Anda. Belajar, berkolaborasi, dan merawat batik bersama.',
    caption = 'TRADISI LELUHUR, KANVAS MASA DEPAN.',
}) {
    return (
        <div className="min-h-screen bg-[#071612] text-white flex flex-col">
            {/* Top Bar */}
            <header className="w-full border-b border-white/10 px-6 md:px-14 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <img
                        src="/logo-wastrakarya.svg"
                        alt="Wastrakarya"
                        className="size-8 object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="font-heading font-semibold text-xl text-primary">
                        Wastrakarya
                    </span>
                </Link>

                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs md:text-sm text-white/65 hover:text-primary transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>Kembali ke beranda</span>
                </Link>
            </header>

            {/* Main Split Content */}
            <main className="flex-1 w-full max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Editorial Photo Card */}
                <div className="lg:col-span-6 hidden lg:block">
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/4.6] bg-[#0B1E18]">
                        <img
                            src={image}
                            alt={quote}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06120F] via-[#06120F]/55 to-black/25" />

                        <div className="relative z-10 h-full p-8 flex flex-col justify-between">
                            <div>
                                <span className="inline-block rounded-md bg-[#091A15]/85 border border-primary/25 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-primary">
                                    {badge}
                                </span>
                            </div>

                            <div className="space-y-4 max-w-md">
                                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/90">
                                    {eyebrow}
                                </p>
                                <h2 className="font-heading text-4xl xl:text-[42px] font-semibold leading-[1.12] text-white">
                                    {quote}
                                </h2>
                                <p className="text-sm text-white/75 leading-relaxed">
                                    {subquote}
                                </p>
                                <div className="pt-2 flex items-center gap-3">
                                    <span className="h-[1px] w-8 bg-primary/70" />
                                    <span className="text-[10px] tracking-[0.16em] uppercase text-white/55">
                                        {caption}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form Column */}
                <div className="lg:col-span-6 w-full max-w-md mx-auto">
                    {children}
                </div>
            </main>

            {/* Minimal Footer */}
            <footer className="w-full border-t border-white/10 px-6 md:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/45">
                <p>© 2026 Wastrakarya. Merawat warisan, menghidupkan karya.</p>
                <div className="flex items-center gap-4">
                    <Link href="/" className="hover:text-primary transition-colors">
                        Privasi
                    </Link>
                    <span>·</span>
                    <Link href="/" className="hover:text-primary transition-colors">
                        Bantuan
                    </Link>
                </div>
            </footer>
        </div>
    );
}
