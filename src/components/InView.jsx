'use client';

import { useEffect, useRef, useState } from 'react';

// Adds "is-in" to its element the first time it scrolls into view, so CSS can play a reveal once.
export default function InView({ as: Tag = 'div', className = '', children, ...rest }) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
                observer.disconnect();
            }
        }, { threshold: 0.2 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag ref={ref} className={`${className} ${inView ? 'is-in' : ''}`.trim()} {...rest}>
            {children}
        </Tag>
    );
}