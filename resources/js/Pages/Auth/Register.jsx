import GoogleAuthButton from '@/Components/Auth/GoogleAuthButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout
            image="/hero.webp"
            badge="WARISAN NUSANTARA"
            eyebrow="SATU GORESAN, SEJUTA CERITA"
            quote="Warisan berlanjut. Dimulai dari Anda."
            subquote="Bergabunglah dengan ruang belajar dan berkarya yang merawat kekayaan batik Nusantara."
            caption="PAHAMI FILOSOFINYA, HIDUPKAN KARYANYA."
        >
            <Head title="Daftar" />

            <div className="mb-7">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-2">
                    MULAI PERJALANAN ANDA
                </p>
                <h1 className="font-heading text-3xl md:text-4xl font-semibold text-white">
                    Daftar Wastrakarya
                </h1>
                <p className="mt-2 text-sm text-white/60">
                    Buat akun dan dapatkan akses <span className="text-primary font-medium">Subscription gratis 1 bulan</span>.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <InputLabel
                        htmlFor="name"
                        value="Nama lengkap"
                        className="text-xs font-medium text-white/80 mb-1.5"
                    />

                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        variant="atelier"
                        autoComplete="name"
                        placeholder="Masukkan nama lengkap Anda"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />

                    <InputError message={errors.name} className="mt-1.5" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="email"
                        value="Alamat email"
                        className="text-xs font-medium text-white/80 mb-1.5"
                    />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        variant="atelier"
                        autoComplete="username"
                        placeholder="nama@email.com"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />

                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password"
                        value="Kata sandi"
                        className="text-xs font-medium text-white/80 mb-1.5"
                    />

                    <div className="relative">
                        <TextInput
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            variant="atelier"
                            className="pr-11"
                            autoComplete="new-password"
                            placeholder="Buat kata sandi"
                            onChange={(e) => setData('password', e.target.value)}
                            required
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
                    <p className="mt-1.5 text-[11px] text-white/45">
                        Gunakan minimal 8 karakter, kombinasi huruf dan angka.
                    </p>

                    <InputError message={errors.password} className="mt-1.5" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Konfirmasi kata sandi"
                        className="text-xs font-medium text-white/80 mb-1.5"
                    />

                    <div className="relative">
                        <TextInput
                            id="password_confirmation"
                            type={showConfirmPassword ? 'text' : 'password'}
                            name="password_confirmation"
                            value={data.password_confirmation}
                            variant="atelier"
                            className="pr-11"
                            autoComplete="new-password"
                            placeholder="Ulangi kata sandi Anda"
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            className="absolute inset-y-0 right-3 flex items-center text-white/45 hover:text-primary transition-colors"
                            aria-label={showConfirmPassword ? 'Sembunyikan konfirmasi kata sandi' : 'Lihat konfirmasi kata sandi'}
                        >
                            {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                    </div>

                    <InputError
                        message={errors.password_confirmation}
                        className="mt-1.5"
                    />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full mt-2 rounded-xl bg-primary py-3 px-6 text-sm font-semibold text-[#071612] hover:bg-primary-hover transition-all duration-200 disabled:opacity-60 disabled:cursor-wait shadow-lg shadow-primary/10"
                >
                    {processing ? 'Mendaftarkan...' : 'Buat akun'}
                </button>

                <GoogleAuthButton label="Daftar dengan Google" />

                <div className="pt-4 border-t border-white/10 text-center">
                    <p className="text-xs text-white/60">
                        Sudah memiliki akun?{' '}
                        <Link
                            href={route('login')}
                            className="font-semibold text-primary hover:text-primary-hover underline-offset-4 hover:underline"
                        >
                            Masuk
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
