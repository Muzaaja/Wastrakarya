import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { Check } from 'lucide-react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'), { preserveScroll: true });
    };

    return (
        <section className={className}>
            <header className="pb-5 mb-6 border-b border-white/10">
                <h2 className="font-heading text-2xl font-semibold text-white">
                    Informasi profil
                </h2>
                <p className="mt-1 text-sm text-white/60">
                    Informasi ini membantu Anda terhubung dengan sesama pegiat wastra.
                </p>
            </header>

            <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <InputLabel
                            htmlFor="name"
                            value="Nama lengkap"
                            className="text-xs font-medium text-white/80 mb-2"
                        />
                        <TextInput
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            isFocused
                            autoComplete="name"
                            variant="atelier"
                            placeholder="Nama lengkap Anda"
                        />
                        <InputError className="mt-2" message={errors.name} />
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="email"
                            value="Alamat email"
                            className="text-xs font-medium text-white/80 mb-2"
                        />
                        <TextInput
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            autoComplete="username"
                            variant="atelier"
                            placeholder="nama@email.com"
                        />
                        <InputError className="mt-2" message={errors.email} />
                    </div>
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
                        Email Anda belum terverifikasi.{' '}
                        <Link
                            href={route('verification.send')}
                            method="post"
                            as="button"
                            className="font-semibold underline hover:text-primary transition-colors"
                        >
                            Kirim ulang email verifikasi.
                        </Link>
                        {status === 'verification-link-sent' && (
                            <p className="mt-2 text-xs font-medium text-emerald-300">
                                Tautan verifikasi baru telah dikirim ke email Anda.
                            </p>
                        )}
                    </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-white/45">
                        Lengkapi profil untuk saling mengenal di ruang kelas.
                    </p>

                    <div className="flex items-center gap-3">
                        <Transition
                            show={recentlySuccessful}
                            enter="transition ease-in-out"
                            enterFrom="opacity-0"
                            leave="transition ease-in-out"
                            leaveTo="opacity-0"
                        >
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                                <Check size={14} />
                                Tersimpan
                            </span>
                        </Transition>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-[#071612] hover:bg-primary-hover transition-colors disabled:opacity-60"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan perubahan'}
                        </button>
                    </div>
                </div>
            </form>
        </section>
    );
}
