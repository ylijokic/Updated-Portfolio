import Image from 'next/image';
import Link from 'next/link';
import { getProjects } from '@/sanity/sanity-utils';
import ProjectGrid, { featuredSlugs } from './projects/ProjectGrid';

const experience = [
  {
    company: 'eBay',
    role: 'Software Engineer',
    dates: 'Aug 2025 – Present',
    highlights: [
      <>
        Built self-service tools that helped{' '}
        <strong className='font-semibold text-white'>
          migrate more than 8,500 events
        </strong>{' '}
        and simplified tasks that had taken up to four hours per event.
      </>,
      'Led development of the Live Event tile for the eBay LiveHub redesign on desktop and mobile. Live Quality Viewers increased by 1.97% in the US and 2.72% in the UK, leading to a rollout in all markets.',
      'Optimized the tile with TypeScript, GraphQL, and Marko, cutting the compressed JavaScript bundle by 27.2 KB and contributing to a 3.71% increase in Total Live Views.',
    ],
  },
  {
    company: 'Keyfactor',
    role: 'Software Engineer',
    dates: 'Apr 2024 – Aug 2025',
    highlights: [
      <>
        Led development of a Node.js tool that helps customers{' '}
        <strong className='font-semibold text-white'>
          pinpoint the cause of application downtime
        </strong>{' '}
        by searching and analyzing AWS CloudWatch logs.
      </>,
      'Built a dashboard with React, TypeScript, and Material UI that lets sales teams manage pending and closed deals in real time.',
    ],
  },
  {
    company: 'LogicGate',
    role: 'Frontend Software Engineer',
    dates: 'Mar 2023 – Dec 2023',
    highlights: [
      <>
        <strong className='font-semibold text-white'>
          Cut dashboard chart load times by about 50%
        </strong>{' '}
        using D3.
      </>,
      'Developed accessible interfaces with Angular and TypeScript and wrote two technical specs connecting UI designs to API contracts.',
      'Built REST endpoints, business logic, and data models with Java Spring Boot.',
    ],
  },
  {
    company: 'Hudl',
    role: 'Full Stack Software Engineer',
    dates: 'Sep 2021 – Mar 2023',
    highlights: [
      <>
        <strong className='font-semibold text-white'>
          Built responsive interfaces
        </strong>{' '}
        with React and TypeScript and used Redux to manage complex application
        state.
      </>,
      'Contributed to backend microservices in C# and .NET.',
    ],
  },
];

export default async function Home() {
  const projects = await getProjects();
  const featured = featuredSlugs.flatMap((slug) =>
    projects.filter((project) => project.slug === slug)
  );

  return (
    <div className='space-y-12 md:space-y-16'>
      <section className='grid items-center gap-6 md:grid-cols-[1fr_14rem] md:gap-10 lg:grid-cols-[1fr_16rem]'>
        <Image
          src='/portrait.jpg'
          alt='Charlie Ylijoki'
          width={256}
          height={315}
          sizes='(min-width: 1024px) 256px, (min-width: 768px) 224px, 112px'
          fetchPriority='high'
          className='aspect-square w-28 rounded-full object-cover object-[center_30%] md:order-last md:aspect-auto md:w-full md:rounded-2xl'
        />
        <div>
          <h1 className='text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl'>
            Charlie Ylijoki
          </h1>
          <p className='mt-3 text-xl font-semibold text-teal'>
            Software Engineer at eBay
          </p>
          <p className='mt-4 max-w-[65ch] leading-relaxed sm:text-lg sm:leading-relaxed'>
            I build responsive web interfaces, interactive dashboards, and the
            APIs that power them. I specialize in frontend and full-stack
            development with TypeScript, React, Node.js, and GraphQL.
          </p>
          <div className='mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold'>
            <Link
              href='/projects'
              className='rounded-lg bg-teal px-4 py-3 text-dark transition-colors hover:bg-white'
            >
              View projects
            </Link>
            <Link
              href='https://www.linkedin.com/in/charles-ylijoki/'
              className='py-3 hover:text-teal'
            >
              LinkedIn
            </Link>
            <Link
              href='https://github.com/ylijokic'
              className='py-3 hover:text-teal'
            >
              GitHub
            </Link>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <h2 className='text-2xl font-bold tracking-tight text-white sm:text-3xl'>
            Featured projects
          </h2>
          <ProjectGrid projects={featured} featured />
        </section>
      )}

      <section>
        <h2 className='text-2xl font-bold tracking-tight text-white sm:text-3xl'>
          Experience
        </h2>
        {experience.map(({ company, role, dates, highlights }) => (
          <article
            key={company}
            className='mt-6 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-[14rem_1fr] md:gap-8 lg:grid-cols-[16rem_1fr]'
          >
            <div>
              <h3 className='text-xl font-bold text-white'>{company}</h3>
              <p className='mt-1 font-medium'>{role}</p>
              <p className='mt-1 text-sm'>{dates}</p>
            </div>
            <ul className='max-w-[70ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-teal'>
              {highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section>
        <h2 className='text-2xl font-bold tracking-tight text-white sm:text-3xl'>
          Education
        </h2>
        <p className='mt-5'>
          Oregon State University · B.S. in Computer Science, 2021
        </p>
        <p className='mt-2'>
          University of Massachusetts Amherst · B.S. in Environmental Science,
          2012
        </p>
      </section>
    </div>
  );
}
