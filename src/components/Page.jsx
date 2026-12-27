import Contact from './Contact';

// The frame around every page except the home page.
// `bare` leaves out the standard heading, for a page that draws its own hero (with its own h1).
export default function Page({ title, lead, children, data, headClass, bare }) {
  return (
    <>
      <main id="top" className="page">
        {data && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': data }) }}
          />
        )}
        {!bare && (
          <header className={`page-head ${headClass || ''}`.trim()}>
            <h1>{title}</h1>
            {lead && <p>{lead}</p>}
          </header>
        )}
        {children}
      </main>
      <Contact line={false} />
    </>
  );
}