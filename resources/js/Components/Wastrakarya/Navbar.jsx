import Dropdown from '@/Components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, ChevronDown, LogIn, UserRound } from 'lucide-react';

export default function Navbar() {
    const { auth } = usePage().props;
    const isLoggedIn = !!auth?.user;

    return (
        <nav className="fixed top-0 left-0 w-full px-4 sm:px-6 md:px-14 py-3 border-b border-white/10 bg-[#071612]/90 backdrop-blur-md flex justify-between items-center z-50">
            {/* Logo */}
            <Link href="/" className="flex gap-2 items-center group shrink-0">
                <img
                    src="/logo-wastrakarya.svg"
                    alt="Wastrakarya Logo"
                    className="size-8 sm:size-9 object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="text-lg sm:text-xl md:text-2xl font-heading font-semibold text-primary">
                    Wastrakarya
                </span>
            </Link>

            <div className="flex gap-2 sm:gap-3 items-center">
                {!isLoggedIn ? (
                    <>
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-1.5 font-sans bg-transparent text-white/80 hover:text-primary text-xs sm:text-sm px-2.5 sm:px-4 py-2 rounded-xl font-medium transition-colors duration-200"
                        >
                            <span>Masuk</span>
                            <LogIn size={15} className="hidden sm:inline" />
                        </Link>

                        <Link
                            href="/register"
                            className="inline-flex items-center gap-1.5 font-sans bg-primary text-[#071612] hover:bg-primary-hover text-xs sm:text-sm px-3.5 sm:px-5 py-2 rounded-xl font-semibold transition-colors duration-200"
                        >
                            <span>Mulai Berkarya</span>
                            <ArrowRight size={15} />
                        </Link>
                    </>
                ) : (
                    <div className="relative">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-white hover:border-primary/40 transition-colors focus:outline-none"
                                >
                                    <span className="flex size-6 items-center justify-center rounded-full bg-primary text-[#071612]">
                                        <UserRound size={13} />
                                    </span>
                                    <span className="max-w-[140px] truncate">
                                        {auth.user.name}
                                    </span>
                                    <ChevronDown size={15} className="text-white/60" />
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content contentClasses="py-1.5 bg-[#0B1E18] border border-white/15 rounded-xl shadow-2xl">
                                <Dropdown.Link
                                    href={route('profile.edit')}
                                    className="!text-white/85 hover:!bg-white/10 hover:!text-primary"
                                >
                                    Profil Saya
                                </Dropdown.Link>
                                <Dropdown.Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="!text-white/85 hover:!bg-white/10 hover:!text-red-300"
                                >
                                    Keluar
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                )}
            </div>
        </nav>
    );
}
