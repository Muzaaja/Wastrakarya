import { Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, Plus, ArrowDown, Eye, ChevronLeft, ChevronRight, Palette, GraduationCap, PenTool, Search, Crown, Check } from 'lucide-react';
import { useState, useRef } from 'react';
import Navbar from '@/Components/Wastrakarya/Navbar';
import Footer from '@/Components/Wastrakarya/Footer';
import DesignCard from '@/Components/Wastrakarya/DesignCard';
import JendelaMakna, { MOTIF_PHOTO_MAP } from '@/Components/Wastrakarya/JendelaMakna';
import SubscriptionModal from '@/Components/WastraCanvas/SubscriptionModal';
import ToastNotification from '@/Components/WastraCanvas/ToastNotification';
import { getJsonRequestHeaders, getRequestHeaders } from '@/Components/WastraCanvas/http';
import useToast from '@/Components/WastraCanvas/hooks/useToast';
import { BATIK_MOTIFS } from '@/Components/WastraCanvas/BatikMotifs';

const featureItems = [
    {
        badge: '01 • Studio',
        title: 'WastraCanvas',
        description: 'Canting digital & kolaborasi real-time.',
        cta: 'BUKA STUDIO',
        href: '/login',
        image: '/wastracanvas.png',
    },
    {
        badge: '02 • Arsip',
        title: 'Jendela Makna',
        description: 'Filosofi dan asal-usul setiap pakem batik.',
        cta: 'TELUSURI PAKEM',
        href: '#jendela-makna',
        image: 'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    },
    {
        badge: '03 • Rendering',
        title: 'Simulasi 3D',
        description: 'Pratinjau motif langsung pada busana 3D interaktif.',
        cta: 'SIMULASI POLA',
        href: '/mockup',
        image: '/mockup.jpg',
    },
    {
        badge: '04 • Komunitas',
        title: 'Ruang Kelas',
        description: 'Belajar dan berkarya bersama dalam satu ruang.',
        cta: 'IKUTI KELAS',
        href: '/login',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    },
];

const jendelaMaknaItems = [
    {
        title: 'Kawung',
        href: '/login',
        image: '/jendela-section.svg',
    },
    {
        title: 'Parang Rusak',
        href: '/login',
        image: '/mockup-3d-motif-acakadut-2-sutra.png',
    },
    {
        title: 'Ceplok Grompol',
        href: '/login',
        image: '/wastracanvas-section.svg',
    },
    {
        title: 'Truntum',
        href: '/login',
        image: '/megamendung.svg',
    },
    {
        title: 'Sido Mukti',
        href: '/login',
        image: '/mockup-section.svg',
    },
];

export default function Welcome({ drawings = [], classrooms = [] }) {
   const { auth } = usePage().props;
   const isLoggedIn = !!auth.user;
   const isPremium = Boolean(auth?.user?.has_active_subscription);

   const [confirmDelete, setConfirmDelete] = useState(null); // { id, title }
   const [selectedMotifModal, setSelectedMotifModal] = useState(null);
   const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
   const [searchQuery, setSearchQuery] = useState('');

   const [classCode, setClassCode] = useState('');
   const [isJoining, setIsJoining] = useState(false);
   const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
   const [newClassName, setNewClassName] = useState('');
   const [isCreating, setIsCreating] = useState(false);
   const { toastMessage, toastType, showToast } = useToast();
   const jendelaScrollRef = useRef(null);

   function scrollJendela(direction) {
       if (!jendelaScrollRef.current) return;
       jendelaScrollRef.current.scrollBy({
           left: direction === 'left' ? -310 : 310,
           behavior: 'smooth',
       });
   }

   async function handleRename(drawingId, newTitle) {
       try {
           const response = await fetch(`/api/user-drawings/${drawingId}`, {
               method: 'PUT',
               headers: getJsonRequestHeaders(),
               body: JSON.stringify({ title: newTitle }),
           });

           if (!response.ok) {
               const data = await response.json().catch(() => ({}));
               showToast(data.message || 'Gagal mengganti nama karya.', 'error');
               return;
           }

           router.reload({ only: ['drawings'] });
       } catch {
           showToast('Terjadi kesalahan jaringan saat mengganti nama karya.', 'error');
       }
   }

   async function handleDelete(drawingId) {
       try {
           const response = await fetch(`/api/user-drawings/${drawingId}`, {
               method: 'DELETE',
               headers: getRequestHeaders(),
           });

           if (!response.ok) {
               const data = await response.json().catch(() => ({}));
               showToast(data.message || 'Gagal menghapus karya.', 'error');
               return;
           }

           setConfirmDelete(null);
           router.reload({ only: ['drawings'] });
       } catch {
           showToast('Terjadi kesalahan jaringan saat menghapus karya.', 'error');
       }
   }
   
   function handleJoinClass(e) {
    e.preventDefault();
    if (!classCode.trim()) return;

    setIsJoining(true);

    router.post('/classrooms/join', { code: classCode }, {
        preserveScroll: true,
        onError: (errors) => {
            showToast(errors.code || 'Kode kelas tidak valid.', 'error');
        },
        onSuccess: () => {
            setClassCode('');
            showToast('Berhasil bergabung ke kelas!', 'info');
        },
        onFinish: () => {
            setIsJoining(false);
        },
    });
   }

   function handleCreateClass(e) {
    e.preventDefault();
    if (!newClassName.trim()) return;

    setIsCreating(true);

    router.post('classrooms', { name: newClassName }, {
        preserveScroll:true,
        onSuccess: () => {
            setNewClassName('');
            setIsCreateModalOpen(false);
            showToast('Kelas berhasil dibuat!', 'info');
        },
        onError: (errors) => {
            showToast(errors.name || 'Gagal membuat kelas.', 'error');
        },
        onFinish: () => {
            setIsCreating(false);
        },
    });
   }

   const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 11) {
        return `Selamat Pagi`;
    } else if (hour >= 11 && hour < 15) {
        return `Selamat Siang`;
    } else if (hour >= 15 && hour < 18) {
        return `Selamat Sore`;
    } else  {
        return `Selamat Malam`;
    }
   }

   const filteredDrawings = drawings.filter((drawing) => {
       if (!searchQuery.trim()) return true;
       const q = searchQuery.toLowerCase();
       return (
           (drawing.title || '').toLowerCase().includes(q) ||
           (drawing.motif || '').toLowerCase().includes(q)
       );
   });

   return (
    <div className='flex flex-col bg-background w-full items-start overflow-x-hidden'>
        <ToastNotification message={toastMessage} type={toastType} />
        <SubscriptionModal
            isOpen={showSubscriptionModal}
            onClose={() => setShowSubscriptionModal(false)}
        />
        <JendelaMakna
            isOpen={Boolean(selectedMotifModal)}
            onClose={() => setSelectedMotifModal(null)}
            motif={selectedMotifModal}
            isLoggedIn={isLoggedIn}
        />
        <Navbar />
        {!isLoggedIn ? (
            <>
                {/* Hero Section */}
                <section className='flex flex-col gap-5 min-h-screen items-start justify-end w-full max-lg:px-8 p-20 relative'>
                    <img
                        src="/hero.webp"
                        alt="Hero Wastrakarya"
                        className="absolute inset-0 w-full h-full object-cover z-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/30 z-0" />

                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30 z-10" />
                    {/* <img src="megamendung.svg" alt="" className='size-[1000px] absolute -top-[200px] -left-[900px] z-0'/> */}
                    {/* <img src="megamendung.svg" alt="" className='size-[1000px] absolute -bottom-[200px] -right-[850px] z-0'/> */}

                    <div className='flex flex-col gap-6 max-w-[600px]'>
                        <h1 className='text-primary text-7xl max-lg:text-6xl max-md:text-[56px] leading-[80px] font-heading font-bold justify-center z-10'>
                            <span className='text-white'>Setiap Goresan</span> Punya Makna.
                        </h1>

                        <p className='text-white/60 text-xl max-lg:text-xl max-md:text-[15px] mb-4 z-10'>
                            Platform digital pelestarian batik Nusantara — memadukan tradisi canting leluhur dengan kanvas kolaboratif masa depan.
                        </p>

                        <div className='flex max-md:flex-col max-md:w-full max-md:gap-3 gap-6 z-10'>
                            <Link href="/canvas" 
                                className="flex gap-2 justify-between items-center text-lg max-md:text-lg bg-primary text-background hover:bg-transparent 
                                border-2 border-transparent hover:border-primary px-6 py-3.5 rounded-[12px] font-semibold 
                                transition-all duration-200 hover:text-primary">
                                Coba Tutorial Gratis
                                <ArrowRight />
                            </Link>
                            <a href="#wastracanvas" 
                                className="text-lg flex items-center gap-2 max-md:text-lg border text-primary border-primary px-6 py-3.5 rounded-[12px] font-semibold hover:bg-primary 
                                hover:text-background duration-200 transition-all">
                                Lihat Selengkapnya
                                <ArrowDown />
                            </a>
                        </div>
                    </div>
                </section>

                {/* Fitur-Fitur Wastrakarya */}
                <section id="wastracanvas" className='w-full flex flex-col'>
                    <div className='h-px w-screen bg-primary/20'></div>
                    <div className='flex flex-col gap-20 w-full p-20 max-md:px-6 max-md:py-16 items-center'>
                        <div className='flex max-md:flex-col gap-4 justify-between items-end max-md:items-start w-full'>
                            <h2 className='font-heading font-bold text-5xl max-md:text-4xl text-primary'>
                                Kreativitas Berakar Tradisi
                            </h2>
                            <p className='text-white/60 text-lg text-end max-md:text-start max-w-[400px]'>
                                Alat bantu yang dirancang untuk desainer, pendidik, dan pegiat wastra masa kini.
                            </p>
                        </div>

                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                            {featureItems.map((item) => (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className='group bg-[#0B1612] border border-white/10 hover:border-primary/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300'
                                >
                                    <div className='relative h-52 w-full overflow-hidden bg-black/40'>
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                        />
                                        <div className='absolute inset-0 bg-gradient-to-t from-[#0B1612] via-transparent to-black/30' />
                                        <span className='absolute top-3.5 left-3.5 bg-black/60 backdrop-blur-sm text-primary text-xs font-medium px-3 py-1 rounded-full border border-white/10'>
                                            {item.badge}
                                        </span>
                                    </div>

                                    <div className='p-6 flex flex-col flex-1 justify-between gap-6'>
                                        <div>
                                            <h3 className='font-heading font-bold text-2xl text-white group-hover:text-primary transition-colors'>
                                                {item.title}
                                            </h3>
                                            <p className='text-white/60 text-sm leading-relaxed mt-2'>
                                                {item.description}
                                            </p>
                                        </div>

                                        <div className='flex items-center justify-between text-xs font-semibold tracking-wider text-primary uppercase pt-4 border-t border-white/5'>
                                            <span>{item.cta}</span>
                                            <ArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="jendela-makna" className='w-full flex flex-col'>
                    <div className='h-px w-screen bg-primary/20'></div>
                    <div className='flex flex-col gap-20 w-full p-20 max-md:px-6 max-md:py-16 items-center'>
                        <div className='flex flex-col gap-4 justify-between items-start w-full'>
                                <span className='flex gap-5 font-semibold text-md text-primary tracking-widest items-center'>
                                    <div className='bg-primary p-1 w-fit h-fit rounded-xl'></div>
                                    KATALOG FILOSOFI
                                </span>
                            <h2 className='font-heading font-bold text-5xl max-md:text-4xl text-primary'>
                                Jendela Makna
                            </h2>
                            <p className='text-white/60 text-lg text-start'>
                                Pilih kartu motif untuk membuka telaah mendalam informasi setiap motif.
                            </p>
                        </div>

                        <div className='relative w-full'>
                            <div className='pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent z-10' />
                            <div className='pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent z-10' />

                            <button
                                type='button'
                                onClick={() => scrollJendela('left')}
                                aria-label='Geser ke kiri'
                                className='absolute left-2 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-black/70 backdrop-blur-sm border border-primary/40 text-primary hover:bg-primary hover:text-background flex items-center justify-center transition-colors shadow-lg'
                            >
                                <ChevronLeft className='w-5 h-5' />
                            </button>

                            <button
                                type='button'
                                onClick={() => scrollJendela('right')}
                                aria-label='Geser ke kanan'
                                className='absolute right-2 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-black/70 backdrop-blur-sm border border-primary/40 text-primary hover:bg-primary hover:text-background flex items-center justify-center transition-colors shadow-lg'
                            >
                                <ChevronRight className='w-5 h-5' />
                            </button>

                            <div
                                ref={jendelaScrollRef}
                                className='flex gap-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-4 snap-x snap-mandatory scroll-smooth'
                            >
                                {BATIK_MOTIFS.filter((m) => m.id !== 'polos').map((item) => {
                                    const photo = MOTIF_PHOTO_MAP[item.id];
                                    const filteredDrawings = drawings.filter((drawing) => {
       if (!searchQuery.trim()) return true;
       const q = searchQuery.toLowerCase();
       return (
           (drawing.title || '').toLowerCase().includes(q) ||
           (drawing.motif || '').toLowerCase().includes(q)
       );
   });

   return (
                                        <button
                                            key={item.id}
                                            type='button'
                                            onClick={() => setSelectedMotifModal(item)}
                                            className='group relative shrink-0 w-[260px] sm:w-[290px] aspect-square rounded-2xl overflow-hidden border border-white/10 hover:border-primary/50 bg-[#0B1612] snap-start transition-all duration-300 flex flex-col justify-end p-6 text-left'
                                        >
                                            {photo ? (
                                                <img
                                                    src={photo}
                                                    alt={item.name}
                                                    className='absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                                />
                                            ) : (
                                                <div className='absolute inset-0 flex items-center justify-center [&_svg]:w-28 [&_svg]:h-28 group-hover:scale-110 transition-transform duration-500'>
                                                    {item.svgIcon}
                                                </div>
                                            )}
                                            <div className='absolute inset-0 bg-gradient-to-t from-[#06120F] via-[#06120F]/35 to-transparent' />
                                            <div className='relative z-10 flex items-center justify-between gap-3 w-full'>
                                                <div>
                                                    <h3 className='font-heading font-bold text-2xl text-white group-hover:text-primary transition-colors'>
                                                        {item.name}
                                                    </h3>
                                                    {item.origin && (
                                                        <p className='text-xs text-white/65 mt-0.5'>{item.origin}</p>
                                                    )}
                                                </div>
                                                <span className='size-9 rounded-full bg-black/60 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors shrink-0'>
                                                    <Eye className='w-4 h-4' />
                                                </span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Alur Berkarya: Dari Filosofi Menjadi Karya */}
                <section className='relative w-full overflow-hidden border-t border-primary/20 bg-[#071612]'>
                    <img
                        src="/hero.webp"
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-20 z-0 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background via-[#071612]/80 to-background z-0 pointer-events-none" />

                    <div className='relative z-10 w-full max-w-5xl mx-auto px-6 md:px-14 py-24 md:py-28 flex flex-col items-center text-center gap-6'>
                        <span className='text-[11px] font-semibold tracking-[0.22em] uppercase text-primary'>
                            ALUR BERKARYA
                        </span>
                        <h2 className='font-heading text-4xl md:text-5xl font-semibold text-white tracking-tight'>
                            DARI FILOSOFI MENJADI KARYA
                        </h2>
                        <p className='text-white/65 text-sm md:text-base max-w-xl leading-relaxed'>
                            Dari pemahaman pakem sakral, penarikan malam panas, hingga aplikasi karya modern yang berdaya tahan.
                        </p>

                        <div className='mt-4 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs font-semibold tracking-[0.2em] uppercase'>
                            <div className='flex items-center gap-2.5 text-white'>
                                <span className='size-2 rounded-full bg-primary shadow-[0_0_10px_#EEC74E]' />
                                <span>01 · MAKNA</span>
                            </div>
                            <span className='hidden sm:inline-block h-px w-10 bg-white/20' />
                            <div className='flex items-center gap-2.5 text-white/75'>
                                <span className='size-2 rounded-full bg-primary/60' />
                                <span>02 · GORES</span>
                            </div>
                            <span className='hidden sm:inline-block h-px w-10 bg-white/20' />
                            <div className='flex items-center gap-2.5 text-white/75'>
                                <span className='size-2 rounded-full bg-primary/60' />
                                <span>03 · WUJUD</span>
                            </div>
                        </div>

                        <div className='mt-4'>
                            <Link
                                href='/canvas'
                                className='inline-flex items-center gap-2.5 rounded-xl border border-primary/40 bg-[#0B1E18]/90 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-primary hover:bg-primary hover:text-[#071612] transition-all duration-200'
                            >
                                <span>JELAJAHI PROSES</span>
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Paket & Hak Akses: Guest, Regular, Subscription */}
                <section id="paket" className='w-full border-t border-primary/20 bg-background py-20 px-6 md:px-14'>
                    <div className='max-w-6xl mx-auto flex flex-col gap-12'>
                        <div className='text-center max-w-2xl mx-auto space-y-3'>
                            <span className='text-[11px] font-semibold tracking-[0.2em] uppercase text-primary'>
                                PAKET &amp; HAK AKSES
                            </span>
                            <h2 className='font-heading text-4xl md:text-5xl font-semibold text-white'>
                                Pilih Pengalaman Berkarya Anda
                            </h2>
                            <p className='text-sm md:text-base text-white/60'>
                                Mulai dari eksplorasi tutorial sebagai tamu, studio lengkap &amp; 3D Mockup gratis, hingga kolaborasi penuh dengan pola premium.
                            </p>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch'>
                            {/* Tier 1: Guest */}
                            <div className='rounded-2xl border border-white/10 bg-[#0B1E18]/70 p-7 flex flex-col justify-between gap-6'>
                                <div className='space-y-4'>
                                    <span className='inline-block rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-white/70'>
                                        GUEST
                                    </span>
                                    <div>
                                        <h3 className='font-heading text-2xl font-semibold text-white'>Mode Tutorial</h3>
                                        <p className='mt-1 text-2xl font-heading font-bold text-white/80'>Tanpa Akun</p>
                                    </div>
                                    <ul className='space-y-2.5 text-xs text-white/70 pt-2 border-t border-white/10'>
                                        <li className='flex items-start gap-2'><Check size={14} className='text-primary shrink-0 mt-0.5' /><span>Akses tutorial interaktif WastraCanvas</span></li>
                                        <li className='flex items-start gap-2'><Check size={14} className='text-primary shrink-0 mt-0.5' /><span>Simulasi dasar pensil &amp; malam</span></li>
                                        <li className='flex items-start gap-2 text-white/40'><span>• Tidak termasuk simpan cloud &amp; 3D Mockup</span></li>
                                    </ul>
                                </div>
                                <Link href="/canvas" className='w-full text-center rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white hover:border-primary/50 hover:text-primary transition-colors'>
                                    Coba Tutorial
                                </Link>
                            </div>

                            {/* Tier 2: Regular */}
                            <div className='rounded-2xl border border-white/15 bg-[#0B1E18] p-7 flex flex-col justify-between gap-6'>
                                <div className='space-y-4'>
                                    <span className='inline-block rounded-md bg-white/10 border border-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-white'>
                                        REGULAR
                                    </span>
                                    <div>
                                        <h3 className='font-heading text-2xl font-semibold text-white'>Kreator Mandiri</h3>
                                        <p className='mt-1 text-2xl font-heading font-bold text-primary'>Gratis</p>
                                    </div>
                                    <ul className='space-y-2.5 text-xs text-white/75 pt-2 border-t border-white/10'>
                                        <li className='flex items-start gap-2'><Check size={14} className='text-primary shrink-0 mt-0.5' /><span>Semua fitur studio WastraCanvas</span></li>
                                        <li className='flex items-start gap-2'><Check size={14} className='text-primary shrink-0 mt-0.5' /><span>Simpan karya &amp; akses 3D Mockup + Kamera AI</span></li>
                                        <li className='flex items-start gap-2 text-white/45'><span>• Tidak bisa kolaborasi &amp; membuat ruang kelas</span></li>
                                    </ul>
                                </div>
                                <Link href="/register" className='w-full text-center rounded-xl border border-primary/40 bg-primary/10 py-2.5 text-xs font-semibold text-primary hover:bg-primary hover:text-[#071612] transition-colors'>
                                    Daftar Gratis
                                </Link>
                            </div>

                            {/* Tier 3: Subscription */}
                            <div className='relative rounded-2xl border border-primary/50 bg-[#0E241C] p-7 flex flex-col justify-between gap-6 shadow-xl shadow-primary/5'>
                                <span className='absolute -top-3 right-6 rounded-full bg-primary px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#071612]'>
                                    Promo Spesial
                                </span>
                                <div className='space-y-4'>
                                    <span className='inline-flex items-center gap-1.5 rounded-md bg-primary/15 border border-primary/35 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-primary'>
                                        <Crown size={11} />
                                        SUBSCRIPTION
                                    </span>
                                    <div>
                                        <h3 className='font-heading text-2xl font-semibold text-white'>Atelier Penuh</h3>
                                        <p className='mt-1 font-heading text-2xl font-bold text-primary'>
                                            Rp 49.000 <span className='text-xs font-sans font-normal text-white/60 line-through'>Rp 79.000</span>
                                        </p>
                                    </div>
                                    <ul className='space-y-2.5 text-xs text-white/85 pt-2 border-t border-white/10'>
                                        <li className='flex items-start gap-2'><Check size={14} className='text-primary shrink-0 mt-0.5' /><span>Semua fitur Regular + 3D Mockup</span></li>
                                        <li className='flex items-start gap-2'><Check size={14} className='text-primary shrink-0 mt-0.5' /><span>Kolaborasi real-time &amp; berbagi tautan</span></li>
                                        <li className='flex items-start gap-2'><Check size={14} className='text-primary shrink-0 mt-0.5' /><span>Buat ruang kelas &amp; akses desain pola premium</span></li>
                                    </ul>
                                </div>
                                <button
                                    type='button'
                                    onClick={() => setShowSubscriptionModal(true)}
                                    className='w-full rounded-xl bg-primary py-2.5 text-xs font-semibold text-[#071612] hover:bg-primary-hover transition-colors'
                                >
                                    Beli Paket Subscription
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className='relative w-full h-fit max-h-screen items-center justify-center flex flex-col bg-background overflow-hidden'>
                    <img src="megamendung.svg" alt="" className='size-[1000px] absolute -top-[200px] -left-[600px] z-0 pointer-events-none'/>
                    <img src="megamendung.svg" alt="" className='size-[1000px] absolute -bottom-[200px] -right-[600px] z-0 pointer-events-none'/>
                    <div className='relative z-10 min-h-[75vh] w-full px-20 py-24 max-md:px-6 max-md:py-16 items-center justify-center flex flex-col gap-10'>
                        <h3 className='font-heading text-6xl max-md:text-4xl leading-tight font-normal text-white max-w-[800px] text-center'>
                            <span className='text-primary'>“Merawat warisan leluhur,</span> menghidupkannya lewat inovasi.”
                        </h3>
                        <div className='h-px max-w-[100px] w-full bg-primary/60'></div>
                        <div className='flex flex-col items-center gap-5 w-full max-w-md'>
                            <p className='font-heading text-white text-2xl max-md:text-xl text-center'>
                                Bermitra dengan Wastrakarya
                            </p>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    showToast('Terima kasih! Email Anda telah kami catat.', 'success');
                                    e.currentTarget.reset();
                                }}
                                className='flex max-sm:flex-col gap-2 w-full'
                            >
                                <input
                                    type='email'
                                    required
                                    placeholder='Masukkan email Anda'
                                    className='flex-1 rounded-lg bg-transparent px-4 py-3 text-white/90 placeholder:text-white/40 border border-white/20 focus:border-primary focus:ring-1 focus:ring-primary text-md outline-none transition-colors'
                                />
                                <button
                                    type='submit'
                                    className='flex gap-2 justify-center items-center text-lg bg-primary text-background hover:bg-transparent border-2 border-transparent hover:border-primary px-6 py-3 rounded-[12px] font-semibold transition-all duration-200 hover:text-primary shrink-0'
                                >
                                    Kirim
                                </button>
                            </form>
                        </div>
                    </div>
                </section>

                <div className='flex flex-col w-full bg-background'>
                    <img src="ombak.svg" alt="" />
                    <Footer />
                </div>
            </>
        ) : (
            <>
                <section className='flex flex-col gap-12 min-h-screen py-28 max-md:py-24 justify-start px-6 md:px-14 max-w-6xl mx-auto w-full'>
                    {/* Hero Greeting Banner */}
                    <div className='relative w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0B1E18] flex max-lg:flex-col justify-between items-center p-8 md:p-10 gap-8'>
                        <img
                            src='/hero.webp'
                            alt=''
                            className='absolute inset-y-0 right-0 w-1/2 max-lg:w-full h-full object-cover opacity-30 pointer-events-none'
                        />
                        <div className='absolute inset-0 bg-gradient-to-r from-[#0B1E18] via-[#0B1E18]/90 to-transparent pointer-events-none' />

                        <div className='relative z-10 flex flex-col gap-4 max-w-2xl'>
                            <h1 className='text-primary text-4xl md:text-5xl font-heading font-semibold leading-tight'>
                                {getGreeting()}, <span className='italic font-normal text-white'>{auth.user.name}!</span>
                            </h1>
                            <p className='text-white/70 text-sm md:text-base leading-relaxed'>
                                Mau desain apa hari ini? Lanjutkan kanvas pribadi atau mulai eksplorasi geometri pakem adiluhung bersama canting digital.
                            </p>
                            <div className='flex flex-wrap items-center gap-2.5 mt-1 text-xs text-white/80'>
                                <span className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10'>
                                    <span className={`size-2 rounded-full ${isPremium ? 'bg-primary' : 'bg-white/40'}`} />
                                    {isPremium ? 'Mode Kolaborasi Aktif' : 'Akun Reguler · Studio Pribadi'}
                                </span>
                                <span className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10'>
                                    <Palette className='w-3.5 h-3.5 text-primary' />
                                    {drawings.length} Proyek Berjalan
                                </span>
                                <span className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10'>
                                    <GraduationCap className='w-3.5 h-3.5 text-primary' />
                                    {classrooms.length} Ruang Kelas
                                </span>
                            </div>
                        </div>

                        <div className='relative z-10 shrink-0 max-lg:w-full flex justify-end'>
                            <Link
                                href='/canvas'
                                className='inline-flex items-center justify-center gap-2.5 bg-primary text-[#071612] hover:bg-primary-hover px-6 py-3 rounded-xl font-semibold text-sm transition-colors max-lg:w-full shadow-lg shadow-primary/10'
                            >
                                <PenTool className='w-4 h-4' />
                                <span>+ Buat Desain Baru</span>
                            </Link>
                        </div>
                    </div>

                    {/* Promo Banner untuk Pengguna Regular */}
                    {!isPremium && (
                        <div className='rounded-2xl border border-primary/35 bg-gradient-to-r from-[#0E241C] via-[#0B1E18] to-[#122920] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4'>
                            <div className='flex items-start gap-3.5'>
                                <div className='rounded-xl bg-primary/15 border border-primary/30 p-2.5 text-primary shrink-0'>
                                    <Crown className='w-5 h-5' />
                                </div>
                                <div>
                                    <div className='flex items-center gap-2'>
                                        <span className='text-[10px] font-bold uppercase tracking-[0.16em] text-primary'>
                                            PROMO SUBSCRIPTION
                                        </span>
                                        <span className='rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary'>
                                            Hemat 38%
                                        </span>
                                    </div>
                                    <h3 className='font-heading text-xl font-semibold text-white mt-0.5'>
                                        Buka Kolaborasi Real-Time, Buat Ruang Kelas &amp; Pola Batik Premium
                                    </h3>
                                    <p className='text-xs text-white/65 mt-1'>
                                        Akun Regular hanya mendukung studio pribadi &amp; 3D Mockup. Upgrade sekarang hanya Rp 49.000/bulan.
                                    </p>
                                </div>
                            </div>
                            <button
                                type='button'
                                onClick={() => setShowSubscriptionModal(true)}
                                className='shrink-0 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-[#071612] hover:bg-primary-hover transition-colors'
                            >
                                <Crown className='w-3.5 h-3.5' />
                                <span>Beli Paket Subscription</span>
                            </button>
                        </div>
                    )}

                    {/* Section 1: Lanjutkan Mendesain */}
                    <div id='lanjutkan-mendesain' className='flex flex-col gap-6 w-full'>
                        <div className='flex max-md:flex-col w-full items-start md:items-center gap-4 justify-between'>
                            <div className='flex items-center gap-3'>
                                <h2 className='font-heading font-semibold text-white text-2xl md:text-3xl'>
                                    Lanjutkan Mendesain
                                </h2>
                                <span className='rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70'>
                                    {filteredDrawings.length} Kanvas
                                </span>
                            </div>

                            <div className='relative w-full md:w-72'>
                                <Search className='w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none' />
                                <input
                                    type='text'
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder='Cari nama motif atau proyek...'
                                    className='w-full rounded-xl bg-[#0B1E18] border border-white/10 pl-10 pr-4 py-2 text-xs md:text-sm text-white placeholder:text-white/40 focus:border-primary/60 focus:ring-1 focus:ring-primary/40 outline-none transition-colors'
                                />
                            </div>
                        </div>

                        {filteredDrawings.length > 0 ? (
                            <div className='grid gap-5 w-full grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1'>
                                {filteredDrawings.map((drawing) => (
                                    <DesignCard
                                        key={drawing.id}
                                        title={drawing.title || drawing.motif || 'Desain Wastrakarya'}
                                        lastEdited={drawing.updated_at ? `Diedit ${new Date(drawing.updated_at).toLocaleString('id-ID')}` : undefined}
                                        thumbnailUrl={drawing.data_url || null}
                                        onClick={() => router.visit(`/canvas/${drawing.id}`)}
                                        onRename={(newTitle) => handleRename(drawing.id, newTitle)}
                                        onDelete={() => setConfirmDelete({ id: drawing.id, title: drawing.title || drawing.motif || 'Desain Wastrakarya' })}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className='rounded-2xl border border-dashed border-white/10 bg-[#0B1E18]/50 py-12 px-6 text-center'>
                                <p className='text-white/65 text-sm'>
                                    {searchQuery.trim()
                                        ? `Tidak ada desain yang cocok dengan "${searchQuery}".`
                                        : 'Belum ada desain tersimpan. Klik "+ Buat Desain Baru" di atas untuk mulai berkarya.'}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Section 2: Ruang Kelas Anda */}
                    <div id='ruang-kelas' className='flex flex-col gap-6 w-full pt-4 border-t border-white/10'>
                        <div className='flex max-lg:flex-col w-full items-start lg:items-center gap-5 justify-between'>
                            <div>
                                <div className='flex items-center gap-2.5'>
                                    <GraduationCap className='w-5 h-5 text-primary' />
                                    <h2 className='font-heading font-semibold text-white text-2xl md:text-3xl'>
                                        Ruang Kelas Anda
                                    </h2>
                                </div>
                                <p className='text-xs md:text-sm text-white/60 mt-1'>
                                    Belajar membatik bersama instruktur dan rekan seniman di ruang studio terhubung.
                                </p>
                            </div>

                            <div className='flex flex-wrap items-center gap-2.5 w-full lg:w-auto'>
                                <form onSubmit={handleJoinClass} className='flex gap-2 flex-1 sm:flex-initial'>
                                    <input
                                        type='text'
                                        placeholder='Masukkan Kode Kelas'
                                        value={classCode}
                                        disabled={isJoining}
                                        onChange={(e) => setClassCode(e.target.value)}
                                        className='w-full sm:w-44 rounded-xl bg-[#0B1E18] px-3.5 py-2 text-xs md:text-sm text-white placeholder:text-white/40 border border-white/15 focus:border-primary/60 focus:ring-1 focus:ring-primary/40 uppercase outline-none transition-colors'
                                    />
                                    <button
                                        type='submit'
                                        disabled={isJoining || !classCode.trim()}
                                        className='rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs md:text-sm font-medium text-white hover:border-primary/50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                    >
                                        {isJoining ? 'Memeriksa...' : 'Gabung'}
                                    </button>
                                </form>

                                <button
                                    type='button'
                                    onClick={() => (isPremium ? setIsCreateModalOpen(true) : setShowSubscriptionModal(true))}
                                    className='inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs md:text-sm font-semibold text-[#071612] hover:bg-primary-hover transition-colors'
                                >
                                    {isPremium ? <Plus className='w-4 h-4' /> : <Crown className='w-4 h-4' />}
                                    <span>Buat Kelas</span>
                                </button>
                            </div>
                        </div>

                        {classrooms.length > 0 ? (
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                {classrooms.map((cls) => (
                                    <Link
                                        key={cls.id}
                                        href={`/classroom/${cls.code}`}
                                        className='group rounded-2xl bg-[#0B1E18] border border-white/10 hover:border-primary/45 p-6 flex flex-col justify-between gap-5 transition-all duration-200'
                                    >
                                        <div className='space-y-3'>
                                            <span className='inline-block font-mono text-[11px] font-semibold tracking-wider text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-md'>
                                                Kode: {cls.code}
                                            </span>
                                            <h3 className='font-heading text-xl md:text-2xl font-semibold text-white group-hover:text-primary transition-colors'>
                                                {cls.name}
                                            </h3>
                                        </div>

                                        <div className='flex items-center justify-end pt-3 border-t border-white/10'>
                                            <span className='inline-flex items-center gap-1.5 text-xs font-medium text-white/75 group-hover:text-primary transition-colors'>
                                                <span>Masuk Ruang Kelas</span>
                                                <ArrowRight className='w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5' />
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className='rounded-2xl border border-dashed border-white/10 bg-[#0B1E18]/50 py-10 px-6 text-center'>
                                <p className='text-white/60 text-sm'>
                                    Anda belum bergabung ke ruang kelas mana pun. Masukkan kode kelas atau buat kelas baru di atas.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Quote Card */}
                    <div className='rounded-2xl border border-white/10 bg-[#0B1E18]/70 px-6 py-7 md:px-10'>
                        <blockquote className='font-heading italic text-lg md:text-xl text-white/85'>
                            “Goresan malam bukan sekadar garis, melainkan doa, napas, dan kesabaran adiluhung.”
                        </blockquote>
                        <p className='mt-2 text-xs text-primary/90 font-medium'>
                            — Ki Danang Sutrisno, Empu Batik Surakarta
                        </p>
                    </div>
                </section>

                <footer className='w-full border-t border-white/10 px-6 md:px-14 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/45'>
                    <p>© 2026 Wastrakarya. Studio Pembelajaran &amp; Konservasi Digital Batik Nusantara.</p>
                    <p>Pelestarian Adiluhung Berbasis Teknologi Digital Atelier</p>
                </footer>

                {/* Modal Buat Kelas Baru */}
                {isCreateModalOpen && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
                        onClick={() => setIsCreateModalOpen(false)}
                    >
                        <div
                            className="w-full max-w-md rounded-2xl bg-[#0B1E18] border border-white/10 p-6 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 className="mb-1.5 font-heading text-2xl font-semibold text-white">Buat Kelas Baru</h3>
                            <p className="mb-5 text-sm text-white/60">
                                Masukkan nama kelas untuk mulai mengajak siswa atau rekan belajar mendesain bersama.
                            </p>
                            <form onSubmit={handleCreateClass} className="flex flex-col gap-4">
                                <div>
                                    <label className="text-xs text-white/80 font-medium mb-1.5 block">
                                        Nama Kelas
                                    </label>
                                    <input
                                        type="text"
                                        autoFocus
                                        placeholder="Contoh: Batik Nusantara XII-RPL"
                                        value={newClassName}
                                        disabled={isCreating}
                                        onChange={(e) => setNewClassName(e.target.value)}
                                        className="w-full rounded-xl bg-[#071612] border border-white/15 px-4 py-2.5 text-white outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
                                    />
                                </div>
                                <div className="flex justify-end gap-3 mt-2">
                                    <button
                                        type="button"
                                        onClick={() => setIsCreateModalOpen(false)}
                                        className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-white/75 transition-colors hover:bg-white/5"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isCreating || !newClassName.trim()}
                                        className="rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-[#071612] transition-colors hover:bg-primary-hover disabled:opacity-50"
                                    >
                                        {isCreating ? 'Menyimpan...' : 'Buat Kelas'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {confirmDelete && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
                        onClick={() => setConfirmDelete(null)}
                    >
                        <div
                            className="w-full max-w-sm rounded-2xl bg-[#0B1E18] border border-white/10 p-6 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 className="mb-2 font-heading text-xl font-semibold text-white">Hapus Desain?</h3>
                            <p className="mb-6 text-sm text-white/65">
                                Desain <span className="font-medium text-white">"{confirmDelete.title}"</span> akan dihapus permanen dan tidak bisa dikembalikan.
                            </p>
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setConfirmDelete(null)}
                                    className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-white/75 transition-colors hover:bg-white/5"
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(confirmDelete.id)}
                                    className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-500"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </>
        )}
        
    </div>
   )
}
