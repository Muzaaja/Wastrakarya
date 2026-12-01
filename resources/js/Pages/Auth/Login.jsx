import Checkbox from '@/Components/Checkbox';
import GoogleAuthButton from '@/Components/Auth/GoogleAuthButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout
            image="/hero.webp"
            badge="WARISAN NUSANTARA"
            eyebrow="KEMBALI KE AKAR KREATIVITAS"
            quote="Setiap goresan punya makna."
            subquote="Lanjutkan perjalanan kreatif Anda. Belajar, berkolaborasi, dan merawat batik bersama."
            caption="TRADISI LELUHUR, KANVAS MASA DEPAN."
        >
            <Head title="Masuk" />

            <div className="mb-8">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-2">
                    RUANG KREATIF ANDA
                </p>
                <h1 className="font-heading text-3xl md:text-4xl font-semibold text-white">
                    Selamat datang kembali
                </h1>
                <p className="mt-2 text-sm text-white/60">
                    Masuk untuk melanjutkan karya dan eksplorasi Anda.
                </p>
            </div>

            {status && (
                <div className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <InputLabel
                        htmlFor="email"
                        value="Alamat email"
                        className="text-xs font-medium text-white/80 mb-2"
                    />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        variant="atelier"
                        autoComplete="username"
                        placeholder="Masukkan alamat email Anda"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password"
                        value="Kata sandi"
                        className="text-xs font-medium text-white/80 mb-2"
                    />

                    <div className="relative">
                        <TextInput
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            variant="atelier"
                            className="pr-11"
                            autoComplete="current-password"
                            placeholder="Masukkan kata sandi"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute inset-y-0 right-3 flex items-center text-white/45 hover:text-primary transition-colors"
                            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                        >
                            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                    </div>

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center cursor-pointer">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            className="rounded border-white/25 bg-[#071511] text-primary focus:ring-primary focus:ring-offset-background"
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-xs text-white/70 select-none">
                            Ingat saya
                        </span>
                    </label>

                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="text-xs text-primary/90 hover:text-primary underline-offset-4 hover:underline transition-colors"
                        >
                            Lupa kata sandi?
                        </Link>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full rounded-xl bg-primary py-3 px-6 text-sm font-semibold text-[#071612] hover:bg-primary-hover transition-all duration-200 disabled:opacity-60 disabled:cursor-wait shadow-lg shadow-primary/10"
                >
                    {processing ? 'Memproses...' : 'Masuk'}
                </button>

                <GoogleAuthButton label="Masuk dengan Google" />

                <div className="pt-4 border-t border-white/10 text-center space-y-2">
                    <p className="text-xs text-white/60">
                        Belum memiliki akun?{' '}
                        <Link
                            href={route('register')}
                            className="font-semibold text-primary hover:text-primary-hover underline-offset-4 hover:underline"
                        >
                            Daftar sekarang
                        </Link>
                    </p>
                    <p className="text-[11px] text-white/40">
                        Ruang aman untuk belajar dan berkarya bersama.
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
