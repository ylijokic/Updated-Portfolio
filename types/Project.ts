import type { PortableTextBlock } from '@portabletext/react';

export type ProjectCard = {
  _id: string;
  name: string;
  slug: string;
  imageTwo: string | null;
  imageTwoAlt: string | null;
  showSmall: boolean | null;
};

export type Project = ProjectCard & {
  _createdAt: Date;
  image: string;
  imageAlt: string | null;
  imageWidth: number;
  imageHeight: number;
  url: string;
  urlTwo: string;
  content: PortableTextBlock[];
};
