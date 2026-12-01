import React, { useState } from "react";
import { X, Crown, Sparkles, Users, GraduationCap, ArrowRight, CheckCircle2 } from "lucide-react";

export default function SubscriptionModal({ isOpen, onClose }) {
    const [showCheckoutInfo, setShowCheckoutInfo] = useState(false);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
            onClick={onClose}
        >
            <div
                className="bg-[#0E1E18] border border-[#CDB988]/40 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col text-[#F5EFEB] relative"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Glow Background Accent */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-56 h-56 bg-[#CDB988]/20 rounded-full blur-3xl pointer-events-none" />

                {/* Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 text-[#7E9385] hover:text-[#F5EFEB] p-1.5 rounded-xl hover:bg-[#142920] transition-colors z-10"
                    title="Tutup"
                >
                    <X size={18} />
                </button>

                {/* Header Modal */}
                <div className="pt-7 pb-4 px-6 flex flex-col items-center text-center relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#9B8049] to-[#E2CEAB] p-0.5 shadow-lg shadow-[#CDB988]/20 mb-3 flex items-center justify-center">
                        <div className="w-full h-full bg-[#0E1E18] rounded-[14px] flex items-center justify-center text-[#E2CEAB]">
                            <Crown size={26} className="text-[#CDB988]" />
                        </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CDB988]/15 border border-[#CDB988]/35 text-[#E2CEAB] text-[10px] font-semibold uppercase tracking-wider mb-2">
                        <Sparkles size={11} />
                        <span>Promo Paket Subscription</span>
                    </div>

                    <h3 className="font-heading font-bold text-2xl text-[#E2CEAB]">
                        Buka Akses Penuh Wastrakarya
                    </h3>
                    <p className="text-xs text-[#A5B8AC] mt-1.5 max-w-sm leading-relaxed">
                        Nikmati kolaborasi real-time, buat ruang kelas sendiri, dan akses seluruh desain pola batik premium.
                    </p>

                    <div className="mt-4 w-full rounded-2xl border border-[#CDB988]/30 bg-[#091611] px-4 py-3 flex items-center justify-between">
                        <div className="text-left">
                            <p className="text-[10px] uppercase tracking-wider text-[#CDB988] font-semibold">
                                Paket Subscription Bulanan
                            </p>
                            <p className="text-xs text-[#7E9385]">
                                Akses penuh seluruh fitur &amp; pola premium
                            </p>
                        </div>
                        <div className="text-right">
                            <span className="text-[11px] line-through text-[#7E9385] block">
                                Rp 79.000
                            </span>
                            <span className="font-heading text-xl font-bold text-[#E2CEAB]">
                                Rp 49.000<span className="text-[11px] font-sans font-normal text-[#A5B8AC]">/bln</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Benefits List */}
                <div className="px-6 py-2 flex flex-col gap-2.5 relative z-10">
                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#091611] border border-[#182C24]">
                        <div className="p-2 rounded-xl bg-[#142920] text-[#CDB988] shrink-0 mt-0.5">
                            <Users size={16} />
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-[#F5EFEB]">
                                Kolaborasi Real-Time &amp; Berbagi Kanvas
                            </h4>
                            <p className="text-[11px] text-[#7E9385] mt-0.5">
                                Undang teman via email atau bagikan tautan publik untuk membatik bersama secara langsung.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#091611] border border-[#182C24]">
                        <div className="p-2 rounded-xl bg-[#142920] text-[#CDB988] shrink-0 mt-0.5">
                            <GraduationCap size={16} />
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-[#F5EFEB]">
                                Buat &amp; Kelola Ruang Kelas
                            </h4>
                            <p className="text-[11px] text-[#7E9385] mt-0.5">
                                Buat ruang kelas dengan kode undangan khusus untuk membimbing hingga 40 peserta.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#091611] border border-[#182C24]">
                        <div className="p-2 rounded-xl bg-[#142920] text-[#CDB988] shrink-0 mt-0.5">
                            <Crown size={16} />
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-[#F5EFEB]">
                                Desain Pola Batik Premium (Truntum, Sidomukti, Nitik)
                            </h4>
                            <p className="text-[11px] text-[#7E9385] mt-0.5">
                                Akses penuh koleksi pakem eksklusif serta seluruh fitur 3D Mockup &amp; Kamera AI.
                            </p>
                        </div>
                    </div>
                </div>

                {showCheckoutInfo && (
                    <div className="mx-6 mt-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-300" />
                        <span>
                            Untuk aktivasi paket Subscription saat ini, silakan hubungi tim kami atau administrator melalui <strong>wastrakarya@gmail.com</strong> dengan menyertakan email akun Anda.
                        </span>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="p-6 flex flex-col gap-2 relative z-10">
                    <button
                        type="button"
                        onClick={() => setShowCheckoutInfo(true)}
                        className="w-full bg-gradient-to-r from-[#D5BD8A] to-[#C4AC79] hover:from-[#C4AC79] hover:to-[#B39B68] text-[#0A1612] font-semibold text-sm py-3 px-4 rounded-xl shadow-lg shadow-[#CDB988]/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                        <span>Beli Paket Subscription</span>
                        <ArrowRight size={16} />
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full text-xs text-[#7E9385] hover:text-[#BACDC2] py-1.5 transition-colors text-center"
                    >
                        Mungkin Nanti
                    </button>
                </div>
            </div>
        </div>
    );
}
