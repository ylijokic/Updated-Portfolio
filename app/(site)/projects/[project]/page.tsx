import { getProject } from '@/sanity/sanity-utils';
import { PortableText, toPlainText } from '@portabletext/react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { descriptions } from '../ProjectGrid';

type Props = {
  params: Promise<{ project: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { project: slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return {
    title: project.name,
    description: descriptions[slug]?.summary,
  };
}

export default async function Project({ params }: Props) {
  const { project: slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const blocks =
    project.content?.filter((block) => toPlainText(block).trim()) ?? [];
  const firstLine = blocks.length ? toPlainText(blocks[0]) : '';
  const hasStack = firstLine.includes('~~') || firstLine === 'C Programming';

  return (
    <article>
      <Link
        href='/projects'
        className='inline-block py-2 text-sm font-medium hover:text-teal'
      >
        <span aria-hidden='true'>← </span>All projects
      </Link>
      <h1 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
        {project.name}
      </h1>
      <div className='mt-6 flex flex-wrap gap-3 font-semibold'>
        {project.urlTwo && (
          <Link
            href={project.urlTwo}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-lg bg-teal px-4 py-3 text-dark hover:bg-white'
          >
            View live project
          </Link>
        )}
        {project.url && (
          <Link
            href={project.url}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-lg border border-white/20 px-4 py-3 text-white hover:border-teal'
          >
            View on GitHub
          </Link>
        )}
      </div>
      <div className='mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10'>
        {project.image && (
          <Image
            src={project.image}
            unoptimized={project.image.endsWith('.gif')}
            alt={project.imageAlt || descriptions[slug]?.alt || project.name}
            width={project.imageWidth}
            height={project.imageHeight}
            sizes={
              project.showSmall ? '270px' : '(min-width: 1024px) 502px, 90vw'
            }
            className='mx-auto h-auto rounded-xl'
          />
        )}
        <div className='max-w-[65ch] space-y-5 leading-relaxed'>
          {hasStack && (
            <p className='text-sm font-medium text-white'>
              {firstLine.replaceAll(' ~~ ', ' · ')}
            </p>
          )}
          <PortableText value={hasStack ? blocks.slice(1) : blocks} />
        </div>
      </div>
    </article>
  );
}
