import type { StaticImageData } from 'next/image';

export interface ExperienceDescription {
  first: string;
  second?: string;
}

export interface ExperienceItem {
  companyName: string;
  descriptions: ExperienceDescription;
}

export interface ProjectData {
  title: string;
  status: string;
  description: string;
}

export interface ToolImage extends StaticImageData {
  alt: string;
}

export interface Translations {
  hello: {
    morning: string;
    afternoon: string;
    evening: string;
  };
  sidebar: {
    theme: string;
    language: string;
    socialMedia: string;
  };
  footer: string;
  resume: string;
  experiences: {
    title: string;
    softeam: ExperienceItem;
    crably: ExperienceItem;
    blu: ExperienceItem;
  };
  projects: {
    title: string;
    repositoryButton: string;
    projectButton: string;
    list: ProjectData[];
  };
}
