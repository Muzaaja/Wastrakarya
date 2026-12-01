export default function GoogleAuthButton({ label = 'Lanjutkan dengan Google' }) {
    return (
        <div className="space-y-4">
            <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-white/10" />
                <span className="mx-3 shrink-0 text-[11px] uppercase tracking-[0.16em] text-white/40">
                    atau
                </span>
                <div className="flex-grow border-t border-white/10" />
            </div>

            <a
                href={route('auth.google')}
                className="w-full inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-[#071511]/90 px-5 py-3 text-sm font-medium text-white hover:border-primary/50 hover:bg-white/5 transition-all duration-200"
            >
                <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        fill="#EA4335"
                        d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.52 1.68 14.98.6 12 .6 7.36.6 3.36 3.26 1.4 7.14l3.73 2.9C6.02 7.32 8.77 5.04 12 5.04z"
                    />
                    <path
                        fill="#4285F4"
                        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.7 2.87c2.16-2 3.72-4.95 3.72-8.69z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M5.13 14.96A7.19 7.19 0 0 1 4.75 12c0-1.03.18-2.02.38-2.96l-3.73-2.9A11.38 11.38 0 0 0 .6 12c0 1.84.44 3.58 1.2 5.14l3.33-2.18z"
                    />
                    <path
                        fill="#34A853"
                        d="M12 23.4c3.24 0 5.95-1.07 7.94-2.91l-3.7-2.87c-1.07.72-2.44 1.15-4.24 1.15-3.23 0-5.98-2.28-6.87-5.31l-3.73 2.9C3.36 20.74 7.36 23.4 12 23.4z"
                    />
                </svg>
                <span>{label}</span>
            </a>
        </div>
    );
}
