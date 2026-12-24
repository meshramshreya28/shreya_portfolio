import Link from 'next/link';
import Page from '@/components/Page';

export default function NotFound() {
    return (
        <Page title={<>This page <em>isn&apos;t here</em></>} lead="The link may have moved, or the page never existed.">
            <section className="not-found" aria-labelledby="not-found-title">
                <p id="not-found-title">Try one of these instead.</p>
                <div className="not-found-links">
                    <Link className="button" href="/">Back home</Link>
                    <Link className="text-link" href="/work">See the work</Link>
                    <Link className="text-link" href="/blog">Read the case studies</Link>
                </div>
            </section>
        </Page>
    );
}