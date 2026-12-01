import { Crown, Info, Lock } from "lucide-react";

export default function MotifGrid({
    hasActiveSubscription = false,
    motifs,
    onOpenDetails,
    onSelect,
    selectedMotif,
}) {
    if (motifs.length === 0) {
        return (
            <div className="text-center py-8 text-[#5C7265] text-sm">
                Tidak ada motif ditemukan
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-3">
            {motifs.map((motif) => (
                <div
                    key={motif.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelect(motif)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            onSelect(motif);
                        }
                    }}
                    className={`relative group flex flex-col items-center p-3 rounded-xl border transition-all ${
                        selectedMotif === motif.id
                            ? "bg-[#142920] border-[#CDB988] shadow-md ring-1 ring-[#CDB988]/30"
                            : "bg-[#08130E] border-[#182C24] hover:border-[#2A473A] hover:bg-[#0E1E18]"
                    }`}
                >
                    <div className="w-14 h-14 rounded-lg bg-[#0E1E18] border border-[#182C24] flex items-center justify-center mb-2 relative overflow-hidden">
                        {motif.svgIcon}
                    </div>
                    {motif.isPremium && (
                        <span
                            title={
                                hasActiveSubscription
                                    ? "Pola Premium (Aktif)"
                                    : "Pola Premium — Memerlukan Subscription"
                            }
                            className={`absolute top-2 right-2 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                                hasActiveSubscription
                                    ? "bg-[#CDB988]/20 text-[#E2CEAB] border border-[#CDB988]/40"
                                    : "bg-amber-500/15 text-amber-300 border border-amber-400/30"
                            }`}
                        >
                            {hasActiveSubscription ? (
                                <Crown size={9} />
                            ) : (
                                <Lock size={9} />
                            )}
                            <span>PRO</span>
                        </span>
                    )}
                    <span className="text-xs font-medium text-[#E2CEAB] text-center truncate w-full px-1">
                        {motif.name}
                    </span>
                    <span className="text-[10px] text-[#7E9385] text-center truncate w-full px-1">
                        {motif.origin}
                    </span>

                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            onOpenDetails(motif);
                        }}
                        className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-[#7E9385] hover:text-[#CDB988]"
                        title="Lihat detail filosofi motif"
                    >
                        <Info size={12} />
                    </button>
                </div>
            ))}
        </div>
    );
}
