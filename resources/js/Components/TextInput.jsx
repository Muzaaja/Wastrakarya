import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export default forwardRef(function TextInput(
    {
        type = 'text',
        className = '',
        isFocused = false,
        variant = 'default',
        ...props
    },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    const baseClasses =
        variant === 'atelier'
            ? 'w-full rounded-xl border border-white/15 bg-[#071511]/85 px-4 py-3 text-sm text-white placeholder-white/35 shadow-none transition-colors duration-200 focus:border-primary/70 focus:outline-none focus:ring-1 focus:ring-primary/40 hover:border-white/25 '
            : variant === 'underlined'
              ? 'w-full rounded-none border-0 border-b-2 border-primary/50 bg-transparent px-1 py-2 text-white placeholder-white/30 shadow-none transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-0 hover:border-primary/80 '
              : 'rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary ';

    return (
        <input
            {...props}
            type={type}
            className={`${baseClasses}${className}`}
            ref={localRef}
        />
    );
});
