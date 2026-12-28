'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { openProject, prepare } from '@/lib/open';
import { responsive } from '@/lib/images';

// The next project waits at the end of the page. Its window opens the same way as on the home page.
export default function NextProject({ project }) {
    const picture = useRef(null);
    const router = useRouter();
    const path = `/work/${project.id}`;

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { prepare(project.id); observer.disconnect(); }
        }, { rootMargin: '400px' });
        observer.observe(picture.current);
        return () => observer.disconnect();
    }, [project.id]);

    const open = (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return; // a new tab, if the visitor wants one
        event.preventDefault();
        openProject(project.id, picture.current.getBoundingClientRect(), () => router.push(path));
    };

    return (
        <Link className="story-next" href={path} onClick={open} data-own-move>
            <span className="story-next-words">
                <small>Next project</small>
                <strong>{project.title}</strong>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={picture} {...responsive(project.window, '(max-width: 820px) 100vw, 50vw')} src={project.window} alt="" width="880" height="1100" loading="lazy" />
        </Link>
    );
}