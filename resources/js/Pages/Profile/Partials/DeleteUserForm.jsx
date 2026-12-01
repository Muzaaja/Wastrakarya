import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const confirmationInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        confirmation: '',
    });

    const isConfirmed =
        data.confirmation.trim().toLowerCase() === 'hapus akun';

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => confirmationInput.current?.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header className="pb-5 border-b border-red-500/20 flex items-start gap-3">
                <div className="rounded-xl bg-red-500/10 p-2.5 text-red-400 border border-red-500/25 shrink-0">
                    <AlertTriangle size={20} />
                </div>
                <div>
                    <h2 className="font-heading text-2xl font-semibold text-red-300">
                        Hapus akun permanen
                    </h2>
                    <p className="mt-1 text-sm text-white/60 leading-relaxed">
                        Setelah akun dihapus, seluruh karya batik, ruang kelas yang Anda buat, dan data pribadi Anda akan dihapus secara permanen dan tidak dapat dipulihkan.
                    </p>
                </div>
            </header>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-red-500/20 bg-red-950/20 p-4">
                <p className="text-xs text-white/65">
                    Pastikan Anda telah mengunduh seluruh karya penting sebelum melanjutkan.
                </p>
                <button
                    type="button"
                    onClick={confirmUserDeletion}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-500/35 bg-red-500/15 px-5 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-500/25 transition-colors"
                >
                    <Trash2 size={16} />
                    <span>Hapus akun saya</span>
                </button>
            </div>

            {confirmingUserDeletion && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
                    onClick={closeModal}
                >
                    <div
                        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0B1E18] p-6 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="font-heading text-2xl font-semibold text-white">
                            Konfirmasi hapus akun
                        </h3>
                        <p className="mt-2 mb-5 text-sm text-white/65">
                            Semua data dan karya Anda akan dihapus permanen. Ketik{' '}
                            <span className="font-semibold text-red-300">
                                hapus akun
                            </span>{' '}
                            di bawah ini untuk mengonfirmasi.
                        </p>

                        <form onSubmit={deleteUser} className="space-y-4">
                            <div>
                                <InputLabel
                                    htmlFor="delete_account_confirmation"
                                    value='Ketik "hapus akun"'
                                    className="text-xs font-medium text-white/80 mb-2"
                                />
                                <TextInput
                                    id="delete_account_confirmation"
                                    type="text"
                                    ref={confirmationInput}
                                    value={data.confirmation}
                                    onChange={(e) =>
                                        setData('confirmation', e.target.value)
                                    }
                                    variant="atelier"
                                    isFocused
                                    autoComplete="off"
                                    placeholder="hapus akun"
                                />
                                <InputError
                                    message={errors.confirmation}
                                    className="mt-2"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white/75 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing || !isConfirmed}
                                    className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? 'Menghapus...' : 'Ya, hapus akun'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}
