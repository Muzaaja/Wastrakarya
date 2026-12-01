import Navbar from '@/Components/Wastrakarya/Navbar';
import SubscriptionModal from '@/Components/WastraCanvas/SubscriptionModal';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight, Crown, Lock, ShieldAlert, UserRound } from 'lucide-react';
import { useState } from 'react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

const TABS = [
    { id: 'profile', label: 'Profil saya', icon: UserRound },
    { id: 'security', label: 'Keamanan akun', icon: Lock },
    { id: 'danger', label: 'Hapus akun', icon: ShieldAlert },
];

export default function Edit({
    mustVerifyEmail,
    status,
    stats = { drawings_count: 0, classrooms_count: 0 },
}) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const isPremium = Boolean(user?.has_active_subscription);
    const [activeTab, setActiveTab] = useState('profile');
    const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

    const formattedExpiry = user?.subscription_expires_at
        ? new Intl.DateTimeFormat('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
          }).format(new Date(user.subscription_expires_at))
        : null;

    return (
        <div className="min-h-screen bg-[#071612] text-white flex flex-col">
            <Head title="Profil Saya" />
            <Navbar />

            <main className="flex-1 w-full max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-16">
                {/* Back Button, Breadcrumb & Header */}
                <div className="mb-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-xs md:text-sm text-white/70 hover:text-primary transition-colors"
                        >
                            <ArrowLeft size={16} />
                            <span>Kembali ke Beranda</span>
                        </Link>

                        <nav className="flex items-center gap-2 text-xs text-white/50">
                            <Link href="/" className="hover:text-primary transition-colors">
                                Beranda
                            </Link>
                            <span>/</span>
                            <span className="text-white/80">Profil saya</span>
                        </nav>
                    </div>
                    <h1 className="font-heading text-3xl md:text-4xl font-semibold text-white">
                        Ruang pribadi Anda
                    </h1>
                    <p className="mt-1.5 text-sm text-white/60">
                        Kelola identitas, langganan, dan keamanan akun Wastrakarya Anda.
                    </p>
                </div>

                {/* 2-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Sidebar */}
                    <aside className="lg:col-span-4 space-y-5">
                        {/* User Identity & Nav Card */}
                        <div className="rounded-2xl border border-white/10 bg-[#0B1E18]/90 p-6">
                            <div className="flex flex-col items-center text-center pb-6 border-b border-white/10">
                                <div className="relative mb-4">
                                    <div className="flex size-20 items-center justify-center rounded-full bg-primary/15 text-primary font-heading text-3xl font-bold ring-2 ring-primary/70 shadow-lg">
                                        {user?.name?.charAt(0).toUpperCase() || 'W'}
                                    </div>
                                    {isPremium && (
                                        <span
                                            title="Akun Premium"
                                            className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-primary text-[#071612] shadow"
                                        >
                                            <Crown size={14} />
                                        </span>
                                    )}
                                </div>

                                <h2 className="font-heading text-xl font-semibold text-white">
                                    {user?.name}
                                </h2>

                                <span
                                    className={`mt-2 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-bold tracking-[0.15em] uppercase ${
                                        isPremium
                                            ? 'bg-primary/15 text-primary border border-primary/30'
                                            : 'bg-white/5 text-white/60 border border-white/10'
                                    }`}
                                >
                                    {isPremium ? 'PREMIUM' : 'REGULER (GRATIS)'}
                                </span>

                                <p className="mt-2.5 text-xs text-white/50">
                                    {isPremium ? 'Anggota Premium Wastrakarya' : 'Pengguna Reguler Wastrakarya'}
                                </p>
                            </div>

                            {/* Tab Navigation */}
                            <nav className="py-4 space-y-1">
                                {TABS.map((tab) => {
                                    const Icon = tab.icon;
                                    const isActive = activeTab === tab.id;
                                    const isDanger = tab.id === 'danger';

                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                                                isActive
                                                    ? isDanger
                                                        ? 'bg-red-500/15 text-red-300 border-l-2 border-red-400'
                                                        : 'bg-white/5 text-white border-l-2 border-primary'
                                                    : isDanger
                                                      ? 'text-red-300/70 hover:bg-red-500/10 hover:text-red-300'
                                                      : 'text-white/65 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <Icon size={16} className={isActive && !isDanger ? 'text-primary' : ''} />
                                            <span>{tab.label}</span>
                                        </button>
                                    );
                                })}
                            </nav>

                            {/* Logout */}
                            <div className="pt-3 border-t border-white/10">
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-white/60 hover:text-primary hover:bg-white/5 transition-colors"
                                >
                                    <span>Keluar dari akun</span>
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        </div>

                        {/* Creative Footprint Stats Card */}
                        <div className="rounded-2xl border border-white/10 bg-[#0B1E18]/90 p-6">
                            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white/50 mb-4">
                                JEJAK KREATIF ANDA
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="font-heading text-3xl font-semibold text-white">
                                        {stats.drawings_count}
                                    </p>
                                    <p className="mt-1 text-xs text-white/55">
                                        Kanvas berjalan
                                    </p>
                                </div>
                                <div>
                                    <p className="font-heading text-3xl font-semibold text-white">
                                        {stats.classrooms_count}
                                    </p>
                                    <p className="mt-1 text-xs text-white/55">
                                        Ruang kelas
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Right Main Content */}
                    <section className="lg:col-span-8 space-y-6">
                        {activeTab === 'profile' && (
                            <>
                                <div className="rounded-2xl border border-white/10 bg-[#0B1E18]/90 p-6 md:p-8">
                                    <UpdateProfileInformationForm
                                        mustVerifyEmail={mustVerifyEmail}
                                        status={status}
                                    />
                                </div>

                                <div className="rounded-2xl border border-white/10 bg-[#0B1E18]/90 p-6 md:p-8">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div>
                                            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-primary mb-1">
                                                STATUS KEANGGOTAAN
                                            </p>
                                            <h3 className="font-heading text-xl font-semibold text-white">
                                                {isPremium ? 'Paket Kolaborasi Premium Aktif' : 'Paket Reguler (Gratis)'}
                                            </h3>
                                            <p className="mt-1 text-sm text-white/60">
                                                {isPremium
                                                    ? formattedExpiry
                                                        ? `Akses penuh kolaborasi real-time, pembuatan ruang kelas, dan pola premium aktif hingga ${formattedExpiry}.`
                                                        : 'Akses penuh ke seluruh fitur kolaborasi, pembuatan ruang kelas, dan pola batik premium.'
                                                    : 'Anda dapat mengakses semua fitur studio dan 3D Mockup. Upgrade ke Subscription untuk kolaborasi, membuat ruang kelas, dan pola premium.'}
                                            </p>
                                        </div>
                                        {isPremium ? (
                                            <span className="shrink-0 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-[#071612]">
                                                Aktif
                                            </span>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setShowSubscriptionModal(true)}
                                                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-[#071612] hover:bg-primary-hover transition-colors"
                                            >
                                                <Crown size={14} />
                                                <span>Upgrade ke Subscription</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'security' && (
                            <div className="rounded-2xl border border-white/10 bg-[#0B1E18]/90 p-6 md:p-8">
                                <UpdatePasswordForm />
                            </div>
                        )}

                        {activeTab === 'danger' && (
                            <div className="rounded-2xl border border-red-500/25 bg-[#121615]/90 p-6 md:p-8">
                                <DeleteUserForm />
                            </div>
                        )}
                    </section>
                </div>
            </main>

            <SubscriptionModal
                isOpen={showSubscriptionModal}
                onClose={() => setShowSubscriptionModal(false)}
            />

            <footer className="w-full border-t border-white/10 px-6 md:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/45">
                <p>© 2026 Wastrakarya. Studio Pembelajaran & Konservasi Digital Batik Nusantara.</p>
                <Link href="/" className="text-primary hover:underline">
                    Pusat bantuan
                </Link>
            </footer>
        </div>
    );
}
