'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { openNote } from '@/lib/openNote';
import { responsive } from '@/lib/images';

// The next post at the end of a post. Its picture grows to fill the screen, the same way the blog cards open.
export default function NextNote({ href, image, children }) {
    const picture = useRef(null);
    const router = useRouter();

    const open = (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return; // a new tab, if the visitor wants one
        event.preventDefault();
        openNote(image, picture.current.getBoundingClientRect(), href, () => router.push(href));
    };

    return (
        <Link className="post-next" href={href} onClick={open} data-own-move>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={picture} {...responsive(image)} src={image} alt="" width="1200" height="630" loading="lazy" />
            {children}
        </Link>
    );
}