import type { ProjectCard } from '@/types/Project';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export const featuredSlugs = [
  'nhl-team-dashboard',
  'full-stack-activity-finder',
  'flixster-android-app',
];

export const descriptions: Record<
  string,
  { summary: string; tools: string; alt: string }
> = {
  'nhl-team-dashboard': {
    alt: 'NHL team and player search dashboard',
    summary:
      'Search all 32 NHL teams and their active rosters by team or player name.',
    tools: 'Next.js · React · TypeScript',
  },
  'full-stack-activity-finder': {
    alt: 'Activity listings and participation controls',
    summary:
      'Host an activity, request to join one, and see who plans to attend.',
    tools: 'React · TypeScript · ASP.NET',
  },
  'flixster-android-app': {
    alt: 'Movie listings in the Flixster Android app',
    summary:
      'Browse new movie releases, check ratings, and watch trailers on Android.',
    tools: 'Java · Android Studio · TMDB API',
  },
  'small-shell-terminal': {
    alt: 'Linux terminal running shell commands',
    summary:
      'Run Linux commands in a shell that handles built-in commands and launches child processes.',
    tools: 'C · Linux',
  },
  'csv-file-parser': {
    alt: 'Command-line menu for selecting a movie CSV file',
    summary:
      'Read a movie catalog from a CSV file and export a separate list for each release year.',
    tools: 'C · Linked lists',
  },
  'simple-tweet-android-app': {
    alt: 'Twitter timeline in the Simple Tweet Android app',
    summary:
      'Read a Twitter timeline, post tweets, and scroll through older posts on Android.',
    tools: 'Java · Android Studio · Twitter API',
  },
  'angular-donut-shop': {
    alt: 'Donut menu with editing controls',
    summary: 'Manage a donut menu with tools to add, edit, and remove items.',
    tools: 'Angular · TypeScript · JSON Server',
  },
  'react-recipe-finder': {
    alt: 'Recipe search by ingredient',
    summary:
      'Find recipes using ingredients you have on hand and save your favorites.',
    tools: 'React · AWS Lambda · DynamoDB',
  },
  'nasa-natural-disaster-map': {
    alt: 'Map showing the locations of fires and volcanoes',
    summary:
      'Explore fires and volcanoes on an interactive map using NASA data.',
    tools: 'React · Node.js · Google Maps API',
  },
};

export default function ProjectGrid({
  projects,
  heading: Heading = 'h3',
  featured = false,
}: {
  projects: ProjectCard[];
  heading?: 'h2' | 'h3';
  featured?: boolean;
}) {
  return (
    <div
      className={`mt-6 grid gap-5 sm:grid-cols-2 ${featured ? '' : 'lg:grid-cols-3'}`}
    >
      {projects.map((project, index) => {
        const description = descriptions[project.slug];
        const lead = featured && index === 0;
        return (
          <Link
            key={project._id}
            href={`/projects/${project.slug}`}
            className={`group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] transition-colors hover:border-teal/60 hover:bg-white/[0.06] ${lead ? 'sm:col-span-2 md:flex-row' : ''}`}
          >
            {project.imageTwo && (
              <div
                className={`relative aspect-[5/3] bg-black/25 ${lead ? 'md:w-[55%] md:shrink-0' : ''}`}
              >
                <Image
                  src={project.imageTwo}
                  unoptimized={project.imageTwo.endsWith('.gif')}
                  alt={project.imageTwoAlt || ''}
                  fill
                  sizes={
                    project.showSmall
                      ? '160px'
                      : lead
                        ? '(min-width: 1024px) 528px, (min-width: 768px) 55vw, 92vw'
                        : featured
                          ? '(min-width: 1024px) 470px, (min-width: 640px) 46vw, 90vw'
                          : '(min-width: 1024px) 306px, (min-width: 640px) 46vw, 90vw'
                  }
                  className='object-contain'
                />
              </div>
            )}
            <div
              className={`flex flex-1 flex-col gap-3 p-5 ${lead ? 'md:justify-center md:gap-4 md:p-8' : ''}`}
            >
              <Heading
                className={`flex items-center justify-between gap-3 font-semibold text-white ${lead ? 'text-xl md:text-2xl' : 'text-lg'}`}
              >
                {project.name}
                {!lead && <ProjectArrow />}
              </Heading>
              {description && (
                <>
                  <p className={`leading-relaxed ${lead ? '' : 'flex-1'}`}>
                    {description.summary}
                  </p>
                  <p className='text-sm text-light'>{description.tools}</p>
                </>
              )}
              {lead && (
                <span className='mt-2 inline-flex items-center gap-2 font-semibold text-teal'>
                  View project <ProjectArrow />
                </span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function ProjectArrow() {
  return (
    <FaArrowRight
      aria-hidden='true'
      className='shrink-0 text-sm text-teal motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'
    />
  );
}
