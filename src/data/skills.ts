export interface Skill {
  name: string;
  category: string;
  usedIn: string;
}

export const skills: Skill[] = [
  { name: 'NEXT.JS', category: 'Frontend Development', usedIn: 'Portfolio, MachinaFusion' },
  { name: 'REACT', category: 'Frontend Development', usedIn: 'Wealthora' },
  { name: 'TYPESCRIPT', category: 'Web Development', usedIn: 'Portfolio' },
  { name: 'JAVASCRIPT', category: 'Web Development', usedIn: 'Jobtidal' },
  { name: 'TAILWIND CSS', category: 'Design Implementation', usedIn: 'Wealthora, Portfolio' },
  { name: 'PYTHON', category: 'Backend Development', usedIn: 'ResumeBuddy' },
  { name: 'FLASK', category: 'Backend Development', usedIn: 'ResumeBuddy' },
  { name: 'MYSQL', category: 'Database', usedIn: 'Jobtidal' },
  { name: 'HTML', category: 'Markup', usedIn: 'All Projects' },
  { name: 'CSS', category: 'Styling', usedIn: 'All Projects' },
];
