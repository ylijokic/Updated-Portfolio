import { getProjects } from '@/sanity/sanity-utils';
import ProjectGrid from './ProjectGrid';

export const metadata = {
  title: 'Projects',
  description:
    'Explore Charlie Ylijoki’s web, Android, and command-line projects.',
};

export default async function Projects() {
  const projects = await getProjects();

  return (
    <div>
      <h1 className='text-3xl font-bold tracking-tight text-white sm:text-4xl'>
        My Projects
      </h1>
      <ProjectGrid projects={projects} heading='h2' />
    </div>
  );
}
