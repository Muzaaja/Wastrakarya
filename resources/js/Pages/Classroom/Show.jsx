import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Users, Trash2, Copy, Check, Plus, Palette } from 'lucide-react';
import Navbar from '@/Components/Wastrakarya/Navbar';
import Footer from '@/Components/Wastrakarya/Footer';
import DesignCard from '@/Components/Wastrakarya/DesignCard';
import ToastNotification from '@/Components/WastraCanvas/ToastNotification';
import { getCanvasPath, getJsonRequestHeaders, getRequestHeaders } from '@/Components/WastraCanvas/http';
import useToast from '@/Components/WastraCanvas/hooks/useToast';

export default function Show({ classroom, isAdmin, members = [], drawings = [] }) {
    const { auth } = usePage().props;
    const [copied, setCopied] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [confirmDeleteDrawing, setConfirmDeleteDrawing] = useState(null); // { id, title }
    const [isCreatingDrawing, setIsCreatingDrawing] = useState(false);
    const { toastMessage, toastType, showToast } = useToast();

    // Fungsi salin kode kelas ke clipboard
    function handleCopyCode() {
        navigator.clipboard.writeText(classroom.code);
        setCopied(true);
        showToast('Kode kelas disalin ke clipboard.', 'info');
        setTimeout(() => setCopied(false), 2000);
    }

    // Fungsi ubah nama desain kelas
    function handleRenameDrawing(drawingId, newTitle) {
        fetch(`/api/user-drawings/${drawingId}`, {
            method: 'PUT',
            headers: getJsonRequestHeaders(),
            body: JSON.stringify({ title: newTitle }),
        }).then((res) => {
            if (!res.ok) {
                showToast('Gagal mengubah nama desain.', 'error');
                return;
            }
            router.reload({
                only: ['drawings'],
                onSuccess: () => {
                    showToast('Nama desain berhasil diperbarui!', 'info');
                },
            });
        }).catch(() => {
            showToast('Terjadi kesalahan koneksi.', 'error');
        });
    }

    // Fungsi hapus karya kelas
    function handleDeleteDrawing(drawingId) {
        fetch(`/api/user-drawings/${drawingId}`, {
            method: 'DELETE',
            headers: getRequestHeaders(),
        }).then((res) => {
            setConfirmDeleteDrawing(null);
            if (!res.ok) {
                showToast('Gagal menghapus desain.', 'error');
                return;
            }
            router.reload({
                only: ['drawings'],
                onSuccess: () => {
                    showToast('Desain berhasil dihapus.', 'info');
                },
            });
        }).catch(() => {
            setConfirmDeleteDrawing(null);
            showToast('Terjadi kesalahan koneksi.', 'error');
        });
    }

    // Fungsi hapus kelas (Khusus Admin)
    function handleDeleteClass() {
        router.delete(`/classroom/${classroom.code}`, {
            onSuccess: () => {
                setConfirmDelete(false);
            },
        });
    }

    // Fungsi buat kanvas baru untuk kelas
    function handleCreateClassDrawing() {
        setIsCreatingDrawing(true);
        router.post(`/classroom/${classroom.code}/drawings`, {}, {
            onFinish: () => setIsCreatingDrawing(false),
        });
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#071612] text-white">
            <ToastNotification message={toastMessage} type={toastType} />
            <Head title={`Kelas ${classroom.name}`} />
            <Navbar />

            <main className="flex-1 w-full max-w-6xl mx-auto px-6 md:px-10 py-12 pt-28 flex flex-col gap-8">
                {/* Top Bar: Kembali & Breadcrumb */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-white/70 hover:text-primary transition-colors w-fit text-sm"
                    >
                        <ArrowLeft size={16} />
                        <span>Kembali ke Beranda</span>
                    </Link>

                    <nav className="text-xs text-white/50 flex items-center gap-2">
                        <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
                        <span>/</span>
                        <span>Ruang Kelas</span>
                        <span>/</span>
                        <span className="text-primary font-medium">{classroom.name} ({classroom.code})</span>
                    </nav>
                </div>

                {/* Header Kelas Atelier */}
                <div className="relative overflow-hidden flex max-md:flex-col justify-between items-start md:items-center gap-6 bg-[#0B1E18]/90 p-7 md:p-9 rounded-2xl border border-white/10">
                    <div className="pointer-events-none absolute -right-12 -top-12 size-64 rounded-full border border-primary/15" />
                    <div className="pointer-events-none absolute -right-4 -top-4 size-44 rounded-full border border-primary/10" />

                    <div className="relative z-10 flex flex-col gap-2">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-primary font-semibold">
                            • RUANG KELAS ATELIER
                        </span>
                        <h1 className="text-3xl md:text-5xl font-bold font-heading text-white">
                            {classroom.name}
                        </h1>
                        <p className="text-sm text-white/60">
                            Dibuat oleh: <span className="text-white font-medium">{classroom.owner?.name || 'Admin'}</span>
                        </p>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-3 bg-[#071612] border border-white/15 px-4 py-2.5 rounded-xl">
                            <span className="text-[11px] text-white/50 uppercase tracking-wider">Kode Kelas:</span>
                            <span className="font-mono text-sm font-bold tracking-widest text-primary">
                                {classroom.code}
                            </span>
                            <button
                                type="button"
                                onClick={handleCopyCode}
                                title="Salin Kode"
                                className="p-1.5 hover:bg-white/10 rounded-lg text-white/65 hover:text-primary transition-colors"
                            >
                                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                            </button>
                        </div>

                        {isAdmin && (
                            <button
                                type="button"
                                onClick={() => setConfirmDelete(true)}
                                className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                                title="Hapus Kelas Ini"
                            >
                                <Trash2 size={15} />
                                <span>Hapus Kelas</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Bagian Konten: Karya Kelas (Kiri) & Anggota Kelas (Kanan) */}
                <div className="flex max-lg:flex-col gap-10 mt-4 justify-between items-start">
                    {/* Kolom Kiri: Karya Bersama Kelas */}
                    <div className="flex flex-1 flex-col gap-6 w-full">
                        <div className="flex max-sm:flex-col justify-between items-start sm:items-center gap-4">
                            <div>
                                <div className="flex items-center gap-2 text-2xl font-semibold text-primary">
                                    <Palette className="text-primary" size={24} />
                                    <h2>Karya Bersama ({drawings.length})</h2>
                                </div>
                            </div>

                            <button
                                type="button"
                                disabled={isCreatingDrawing}
                                onClick={handleCreateClassDrawing}
                                className="flex gap-2 justify-between items-center text-base bg-primary text-background hover:bg-transparent 
                                border-2 border-transparent hover:border-primary px-5 py-2.5 rounded-[12px] font-semibold 
                                transition-all duration-200 hover:text-primary disabled:opacity-50 shrink-0"
                            >
                                <Plus size={18} />
                                {isCreatingDrawing ? 'Membuat...' : 'Buat Desain Kelas'}
                            </button>
                        </div>

                        {drawings.length > 0 ? (
                            <div className="grid gap-4 w-full grid-cols-3 max-xl:grid-cols-2 max-sm:grid-cols-1">
                                {drawings.map((drawing) => {
                                    const canDelete = isAdmin || (auth?.user?.id && Number(drawing.user_id) === Number(auth.user.id));
                                    const canRename = isAdmin || (auth?.user?.id && Number(drawing.user_id) === Number(auth.user.id));

                                    return (
                                        <DesignCard
                                            key={drawing.id}
                                            title={drawing.title || drawing.motif || 'Desain Kelas'}
                                            lastEdited={drawing.updated_at ? `Diedit ${new Date(drawing.updated_at).toLocaleString('id-ID')}` : undefined}
                                            thumbnailUrl={drawing.data_url || null}
                                            onClick={() => router.visit(getCanvasPath(drawing))}
                                            onRename={canRename ? (newTitle) => handleRenameDrawing(drawing.id, newTitle) : undefined}
                                            onDelete={canDelete ? () => setConfirmDeleteDrawing({ id: drawing.id, title: drawing.title || drawing.motif || 'Desain Kelas' }) : undefined}
                                        />
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-[#1e1f21] border border-dashed border-white/10 rounded-2xl gap-3">
                                <Palette size={40} className="text-primary/60" />
                                <h3 className="font-semibold text-lg text-white">Belum ada karya di kelas ini</h3>
                                <p className="text-gray-400 text-sm max-w-sm">
                                    Ayo mulai karya pertama kelas kamu! Klik tombol "Buat Desain Kelas" di atas untuk mulai mabar menggambar bersama.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Kolom Kanan: Daftar Anggota Kelas */}
                    <div className="flex flex-col gap-4 w-full lg:w-[340px] shrink-0 rounded-2xl border border-white/10 bg-[#0B1E18]/90 p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-lg font-heading font-semibold text-white">
                                <Users size={18} className="text-primary" />
                                <h2>Daftar Anggota ({members.length}/40)</h2>
                            </div>
                            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/60">
                                Maks. 40
                            </span>
                        </div>

                        <div className="flex flex-col gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                            {members.map((member) => (
                                <div
                                    key={member.id}
                                    className="flex items-center justify-between p-3 rounded-xl bg-[#071612] border border-white/10"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 text-primary font-bold flex items-center justify-center text-xs shrink-0">
                                            {member.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="flex flex-col min-w-0">
                                            <span className="font-medium text-white text-sm truncate">{member.name}</span>
                                            <span className="text-[11px] text-white/50 truncate">{member.email}</span>
                                        </div>
                                    </div>

                                    {member.id === classroom.user_id && (
                                        <span className="text-[10px] bg-primary/15 text-primary border border-primary/30 font-semibold px-2 py-0.5 rounded shrink-0">
                                            Admin
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="rounded-xl border border-white/10 bg-[#071612]/80 p-4 space-y-1.5">
                            <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-primary">
                                ETIKA CANTING KELAS
                            </p>
                            <p className="text-xs text-white/60 leading-relaxed">
                                Semua anggota memiliki hak akses kanvas bersama. Hormati pakem dasar motif adiluhung dan simpan karya secara berkala.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleCopyCode}
                            className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-medium text-white/80 hover:border-primary/40 hover:text-primary transition-colors"
                        >
                            <Copy size={14} />
                            <span>Salin Kode Undangan ({classroom.code})</span>
                        </button>
                    </div>
                </div>
            </main>

            {/* Modal Konfirmasi Hapus Kelas */}
            {confirmDelete && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                    onClick={() => setConfirmDelete(false)}
                >
                    <div 
                        className="w-full max-w-sm rounded-2xl bg-[#1e1f21] p-6 shadow-2xl ring-1 ring-white/10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="mb-2 text-2xl font-semibold text-white">Hapus Kelas Ini?</h3>
                        <p className="mb-6 text-lg text-gray-400">
                            Kelas <span className="font-medium text-white">"{classroom.name}"</span> beserta semua anggotanya akan dihapus permanen.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setConfirmDelete(false)}
                                className="rounded-lg px-4 py-2 text-md font-medium text-gray-300 hover:bg-white/10 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={handleDeleteClass}
                                className="rounded-lg bg-red-600 px-4 py-2 text-md font-semibold text-white hover:bg-red-700 transition-colors"
                            >
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Konfirmasi Hapus Desain Kelas */}
            {confirmDeleteDrawing && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                    onClick={() => setConfirmDeleteDrawing(null)}
                >
                    <div 
                        className="w-full max-w-sm rounded-2xl bg-[#1e1f21] p-6 shadow-2xl ring-1 ring-white/10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="mb-2 text-xl font-semibold text-white">Hapus Desain Kelas?</h3>
                        <p className="mb-6 text-sm text-gray-400">
                            Desain <span className="font-medium text-white">"{confirmDeleteDrawing.title}"</span> akan dihapus permanen dari kelas dan tidak bisa dikembalikan.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setConfirmDeleteDrawing(null)}
                                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-300 hover:bg-white/10 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={() => handleDeleteDrawing(confirmDeleteDrawing.id)}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                            >
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className='flex flex-col w-full bg-background'>
                <img src="/ombak.svg" alt="" />
                <Footer />
            </div>
        </div>
    );
}