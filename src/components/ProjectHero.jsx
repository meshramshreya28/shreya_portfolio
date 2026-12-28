'use client';

import { useEffect, useRef } from 'react';
import { opened } from '@/lib/open';
import { responsive } from '@/lib/images';

// The full-screen picture at the top of a project page, with the name over it.
export default function ProjectHero({ project, hero }) {
    const header = useRef(null);
    const image = useRef(null);

    useEffect(() => {
        // The name is already there when the page was opened from the small window
        if (document.documentElement.hasAttribute('data-opening')) header.current.classList.add('is-there');
        window.scrollTo({ top: 0, behavior: 'instant' });
        image.current.decode().then(opened, opened);
    }, []);

    return (
        <header className="story-hero" ref={header}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={image} {...responsive(hero.src)} src={hero.src} alt={project.imageAlt} width={hero.size[0]} height={hero.size[1]} fetchPriority="high" style={{ objectPosition: `${hero.focus[0]}% ${hero.focus[1]}%` }} />
            <div className="story-title">
                <div>
                    <h1><span>{project.title}</span></h1>
                    <p><span>{project.kind}</span></p>
                </div>
                {project.liveUrl && (
                    <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit the ${project.title} website, opens in a new tab`}>
                        Visit website
                    </a>
                )}
            </div>
        </header>
    );
}