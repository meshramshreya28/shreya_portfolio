// The small table of facts about a project. Empty facts are left out.
export default function ProjectFacts({ project }) {
    const facts = [
        ['My role', project.role],
        ['The challenge', project.challenge],
        ['What I did', project.solution],
        ['Built with', project.tech.join(', ')],
    ].filter(([, value]) => value);

    return (
        <dl>
            {facts.map(([name, value]) => (
                <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
            ))}
        </dl>
    );
}