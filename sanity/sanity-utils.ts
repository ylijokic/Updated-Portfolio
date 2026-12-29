import { createClient, groq } from 'next-sanity';
import { cache } from 'react';
import type { Project, ProjectCard } from '@/types/Project';
import config from './config/client-config';

const client = createClient(config);

export async function getProjects(): Promise<ProjectCard[]> {
  return client.fetch(
    groq`*[_type == "project"]{
            _id,
            name,
            "slug": slug.current,
            "imageTwo": imageTwo.asset->url,
            "imageTwoAlt": imageTwo.alt,
            showSmall
        }`
  );
}

export const getProject = cache(
  async (slug: string): Promise<Project | null> => {
    return client.fetch(
      groq`*[_type == "project" && slug.current == $slug][0]{
            _id,
            _createdAt,
            name,
            "slug": slug.current,
            "image": image.asset->url,
            "imageAlt": image.alt,
            "imageWidth": image.asset->metadata.dimensions.width,
            "imageHeight": image.asset->metadata.dimensions.height,
            "imageTwo": imageTwo.asset->url,
            "imageTwoAlt": imageTwo.alt,
            url,
            urlTwo,
            showSmall,
            content
        }`,
      { slug }
    );
  }
);
