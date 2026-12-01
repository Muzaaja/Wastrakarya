import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { Check, Eye, EyeOff } from 'lucide-react';
import { useRef, useState } from 'react';

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (formErrors) => {
                if (formErrors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (formErrors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <header className="pb-5 mb-6 border-b border-white/10">
                <h2 className="font-heading text-2xl font-semibold text-white">
                    Keamanan akun
                </h2>
                <p className="mt-1 text-sm text-white/60">
                    Gunakan kata sandi yang panjang dan unik untuk melindungi karya Anda.
                </p>
            </header>

            <form onSubmit={updatePassword} className="space-y-5">
                <div>
                    <InputLabel
                        htmlFor="current_password"
                        value="Kata sandi saat ini"
                        className="text-xs font-medium text-white/80 mb-2"
                    />
                    <div className="relative">
                        <TextInput
                            id="current_password"
                            ref={currentPasswordInput}
                            value={data.current_password}
                            onChange={(e) =>
                                setData('current_password', e.target.value)
                            }
                            type={showCurrent ? 'text' : 'password'}
                            className="pr-11"
                            autoComplete="current-password"
                            variant="atelier"
                            placeholder="Masukkan kata sandi saat ini"
                        />
                        <button
                            type="button"
                            onClick={() => setShowCurrent((prev) => !prev)}
                            className="absolute inset-y-0 right-3 flex items-center text-white/45 hover:text-primary transition-colors"
                            aria-label="Toggle kata sandi saat ini"
                        >
                            {showCurrent ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                    </div>
                    <InputError
                        message={errors.current_password}
                        className="mt-2"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <InputLabel
                            htmlFor="password"
                            value="Kata sandi baru"
                            className="text-xs font-medium text-white/80 mb-2"
                        />
                        <div className="relative">
                            <TextInput
                                id="password"
                                ref={passwordInput}
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                type={showNew ? 'text' : 'password'}
                                className="pr-11"
                                autoComplete="new-password"
                                variant="atelier"
                                placeholder="Minimal 8 karakter"
                            />
                            <button
                                type="button"
                                onClick={() => setShowNew((prev) => !prev)}
                                className="absolute inset-y-0 right-3 flex items-center text-white/45 hover:text-primary transition-colors"
                                aria-label="Toggle kata sandi baru"
                            >
                                {showNew ? <EyeOff size={17} /> : <Eye size={17} />}
                            </button>
                        </div>
                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Konfirmasi kata sandi baru"
                            className="text-xs font-medium text-white/80 mb-2"
                        />
                        <TextInput
                            id="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            type="password"
                            autoComplete="new-password"
                            variant="atelier"
                            placeholder="Ulangi kata sandi baru"
                        />
                        <InputError
                            message={errors.password_confirmation}
                            className="mt-2"
                        />
                    </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                            <Check size={14} />
                            Kata sandi diperbarui
                        </span>
                    </Transition>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-primary/50 hover:text-primary transition-colors disabled:opacity-60"
                    >
                        {processing ? 'Menyimpan...' : 'Ubah kata sandi'}
                    </button>
                </div>
            </form>
        </section>
    );
}
