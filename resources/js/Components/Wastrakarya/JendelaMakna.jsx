import { Link } from '@inertiajs/react';
import { PenTool, X } from 'lucide-react';

export const MOTIF_PHOTO_MAP = {};

const MOTIF_ARCHIVE_DETAILS = {
    kawung: {
        subtitle: 'Kesucian hati, pengendalian diri, dan keseimbangan.',
        history:
            'Motif kuno sejak era Mataram (abad ke-13) yang dahulu termasuk batik larangan khusus kalangan keraton.',
        symbolUsage:
            'Empat bulatan lonjong (buah kolang-kaling) melambangkan empat arah mata angin dengan satu titik pusat pengendali batin; kini bebas dipakai di acara formal maupun kasual.',
        functionLabel: 'Busana Adat & Resmi',
        eraBadge: 'Pakem Mataram',
    },
    parang: {
        subtitle: 'Semangat pantang menyerah dan kesinambungan hidup.',
        history:
            'Diciptakan oleh Sultan Agung Hanyakrakusuma dengan inspirasi ombak samudra selatan yang tak pernah berhenti menghantam karang.',
        symbolUsage:
            'Garis diagonal berbentuk huruf S berkesinambungan melambangkan keteguhan jiwa, keberanian, dan ikatan keluarga yang tak terputus.',
        functionLabel: 'Upacara Adat & Kebesaran',
        eraBadge: 'Pakem Keraton',
    },
    ceplok: {
        subtitle: 'Keteraturan semesta, keharmonisan, dan keteguhan batin.',
        history:
            'Berkembang luas di Jawa Tengah sebagai representasi kosmologi simetris dalam seni hias tradisional Nusantara.',
        symbolUsage:
            'Pola geometris berulang menyerupai kuntum teratai melambangkan kemurnian niat dan keseimbangan dalam bermasyarakat.',
        functionLabel: 'Busana Resmi & Pernikahan',
        eraBadge: 'Pakem Klasik',
    },
    truntum: {
        subtitle: 'Cinta kasih yang tumbuh bersemi dan ketulusan abadi.',
        history:
            'Diciptakan oleh Kanjeng Ratu Kencana (permaisuri Sunan Pakubuwana III) sebagai simbol kasih sayang yang kembali tumbuh bagai bintang di malam hari.',
        symbolUsage:
            'Bunga melati kecil bertaburan melambangkan tuntunan orang tua kepada putra-putrinya dalam mengarungi kehidupan baru.',
        functionLabel: 'Busana Orang Tua Pengantin',
        eraBadge: 'Pakem Surakarta',
    },
    sidomukti: {
        subtitle: 'Harapan akan kemuliaan, kesejahteraan, dan kebahagiaan.',
        history:
            'Motif klasik berlatar sogan cokelat yang secara turun-temurun dikenakan dalam prosesi sakral masyarakat Jawa.',
        symbolUsage:
            'Ornamen sayap dan meru melambangkan cita-cita luhur, ketenteraman lahir batin, serta kehidupan yang berkecukupan.',
        functionLabel: 'Busana Pernikahan Adat',
        eraBadge: 'Pakem Sogan',
    },
};

export default function JendelaMakna({
    isOpen,
    onClose,
    motif = null,
    isLoggedIn = false,
}) {
    if (!isOpen || !motif) {
        return null;
    }

    const details = MOTIF_ARCHIVE_DETAILS[motif.id] ?? {
        subtitle: motif.category || 'Pakem Klasik Nusantara',
        history:
            'Bagian dari khazanah pakem batik Nusantara yang diwariskan lintas generasi melalui teknik canting dan malam.',
        symbolUsage: motif.description,
        functionLabel: 'Busana Tradisional & Modern',
        eraBadge: 'Arsip Pakem',
    };

    const photoSrc = MOTIF_PHOTO_MAP[motif.id];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="relative z-10 w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-white/10 bg-[#081712] p-5 sm:p-6 md:p-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
                        JENDELA MAKNA · ARSIP PAKEM ADILUHUNG
                    </span>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup Jendela Makna"
                        className="rounded-lg border border-white/10 p-1.5 text-white/60 hover:text-white hover:border-white/25 transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Body */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
                    {/* Left Column: Image + Metadata */}
                    <div className="md:col-span-5 space-y-4">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B1E18]">
                            {photoSrc ? (
                                <img
                                    src={photoSrc}
                                    alt={motif.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center [&_svg]:h-24 [&_svg]:w-24">
                                    {motif.svgIcon}
                                </div>
                            )}
                            <span className="absolute bottom-3 left-3 rounded-md bg-black/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white/90">
                                {details.eraBadge}
                            </span>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-[#0B1E18]/80 divide-y divide-white/10 text-xs">
                            <div className="flex items-center justify-between px-4 py-2.5">
                                <span className="text-white/45 uppercase tracking-wider text-[10px]">
                                    ASAL
                                </span>
                                <span className="font-medium text-white/90">
                                    {motif.origin || 'Nusantara'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between px-4 py-2.5">
                                <span className="text-white/45 uppercase tracking-wider text-[10px]">
                                    KLASIFIKASI
                                </span>
                                <span className="font-medium text-white/90">
                                    {motif.category || 'Klasik'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between px-4 py-2.5">
                                <span className="text-white/45 uppercase tracking-wider text-[10px]">
                                    FUNGSI
                                </span>
                                <span className="font-medium text-white/90">
                                    {details.functionLabel}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Editorial Story */}
                    <div className="md:col-span-7 flex flex-col justify-between space-y-5">
                        <div>
                            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white">
                                {motif.name}
                            </h2>
                            <p className="mt-1 font-heading italic text-sm text-primary/90">
                                {details.subtitle}
                            </p>
                        </div>

                        <div className="space-y-4 border-t border-white/10 pt-4 text-sm leading-relaxed">
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-primary mb-1">
                                    • SEJARAH
                                </p>
                                <p className="text-white/75">{details.history}</p>
                            </div>

                            <div className="border-t border-white/5 pt-3">
                                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-primary mb-1">
                                    • MAKNA & FILOSOFI
                                </p>
                                <p className="text-white/75">{motif.description}</p>
                            </div>

                            <div className="border-t border-white/5 pt-3">
                                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-primary mb-1">
                                    • SIMBOL & PENGGUNAAN
                                </p>
                                <p className="text-white/75">{details.symbolUsage}</p>
                            </div>
                        </div>

                        <div className="pt-2 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                            >
                                Tutup
                            </button>
                            <Link
                                href={isLoggedIn ? '/canvas' : '/login'}
                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-[#071612] hover:bg-primary-hover transition-colors"
                            >
                                <PenTool size={14} />
                                <span>Gunakan di Studio</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
