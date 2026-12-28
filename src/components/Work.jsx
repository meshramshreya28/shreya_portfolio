'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useOneByOne from './useOneByOne';
import { projects } from '@/data/site';
import { openProject, prepare } from '@/lib/open';
import { responsive } from '@/lib/images';

export default function Work() {
  const section = useRef(null);
  const picture = useRef(null);
  const router = useRouter();
  const active = useOneByOne(section, projects.length);

  const project = projects[active];
  const path = `/work/${project.id}`;

  // Have the page and its big picture ready before the click, once the section is close.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      prepare(project.id);
      router.prefetch(path);
      observer.disconnect();
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, [project.id, path, router]);

  const place = (i) => (i === active ? 'is-on' : i < active ? 'is-past' : 'is-next');
  const open = (event) => {
    const link = event.target.closest('a');
    if (link && link !== event.currentTarget) return; // a link inside the picture does its own work
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // a new tab, if the visitor wants one
    event.preventDefault();
    openProject(project.id, picture.current.getBoundingClientRect(), () => router.push(path));
  };

  return (
    <section id="work" className="work" ref={section} style={{ '--count': projects.length }} aria-labelledby="work-title">
      {/* A click anywhere opens the project; the "View" link does the same for the keyboard and for Google. */}
      <div className="work-stage" onClick={open}>
        <div className="work-back" aria-hidden="true">
          {projects.map((item, i) => (
            <div key={item.id} className={place(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...responsive(item.back)} src={item.back} alt="" style={{ objectPosition: item.focus }} />
            </div>
          ))}
        </div>

        <div className="work-window" ref={picture}>
          {projects.map((item, i) => (
            <div key={item.id} className={place(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...responsive(item.window, '(max-width: 820px) 100vw, 50vw')} src={item.window} alt={item.imageAlt} width="880" height="1100" />
            </div>
          ))}
        </div>

        <ul className="work-names">
          {projects.map((item, i) => (
            <li key={item.id} className={place(i)}>
              <h3><span>{item.title}</span></h3>
              <p><span>{item.kind}</span></p>
            </li>
          ))}
        </ul>

        <Link className="work-view" href={path} onClick={open} data-own-move aria-label={`View ${project.title}`}>View</Link>

        <h2 id="work-title">Selected work</h2>
        <Link className="text-link" href="/work">See all work</Link>
      </div>
    </section>
  );
}