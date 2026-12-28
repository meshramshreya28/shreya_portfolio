import { notFound } from 'next/navigation';
import Choices from '@/components/Choices';
import Contact from '@/components/Contact';
import NextProject from '@/components/NextProject';
import ProjectHero from '@/components/ProjectHero';
import { address, pageInfo, trail } from '@/lib/seo';
import { projects, site } from '@/data/site';
import { stories } from '@/data/stories';
import { responsive } from '@/lib/images';

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ slug: id }));

const find = async (params) => {
    const { slug } = await params;
    return projects.find((project) => project.id === slug);
};

export async function generateMetadata({ params }) {
    const project = await find(params);
    if (!project) return {};
    const info = pageInfo({
        title: `${project.title}: ${project.kind.charAt(0).toLowerCase()}${project.kind.slice(1)}`,
        description: `${project.title} by Shreya Meshram. ${project.text} ${project.challenge}`,
        path: `/work/${project.id}`,
    });
    return { ...info, openGraph: { ...info.openGraph, images: [{ url: project.image, width: 1600, height: 730, alt: project.imageAlt }] } };
}

export default async function ProjectPage({ params }) {
    const project = await find(params);
    if (!project) notFound();
    const story = stories[project.id];
    const next = projects[(projects.indexOf(project) + 1) % projects.length];
    const facts = [['My role', project.role], ['Built with', project.tech.join(', ')]].filter(([, value]) => value);

    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            trail(['Work', '/work'], [project.title, `/work/${project.id}`]),
            {
                '@type': 'CreativeWork',
                name: project.title,
                description: project.text,
                image: `${address}${project.image}`,
                url: `${address}/work/${project.id}`,
                creator: { '@type': 'Person', name: site.name, url: address },
                ...(project.liveUrl && { sameAs: project.liveUrl }),
            },
        ],
    };

    return (
        <>
            <main id="top" className="story" key={project.id}>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
                <ProjectHero project={project} hero={story.hero} />

                <section className="story-start">
                    <h2>{project.challenge}</h2>
                    <div>
                        <p>{project.text}</p>
                        {facts.length > 0 && (
                            <dl>{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
                        )}
                    </div>
                </section>

                <div className="story-screen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img {...responsive(project.image)} src={project.image} alt={project.imageAlt} width="1600" height="730" loading="lazy" style={{ objectPosition: story.screen }} />
                </div>

                <section className="story-built">
                    <h2>What I <em>built</em></h2>
                    <ul>{story.built.map((line) => <li key={line}>{line}</li>)}</ul>
                </section>

                {story.choices && <Choices {...story.choices} />}

                {story.pair && (
                    <div className="story-pair">
                        {story.pair.map((picture) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={picture.src} {...responsive(picture.src, '(max-width: 820px) 100vw, 60vw')} src={picture.src} alt={picture.alt} width={picture.size[0]} height={picture.size[1]} loading="lazy" />
                        ))}
                    </div>
                )}

                <NextProject project={next} />
            </main>
            <Contact line={false} />
        </>
    );
}