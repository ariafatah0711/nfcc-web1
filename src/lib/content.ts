import yaml from "js-yaml";

export type BlogCategory = "Beginner" | "CTF Writeups" | "Tools" | "Cybersecurity News";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: BlogCategory;
  excerpt: string;
  content: string;
  coverImage?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  year: number;
  event: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

export interface TeamYear {
  year: number;
  members: TeamMember[];
}

interface BlogFrontmatter {
  slug?: string;
  title: string;
  date: string | Date;
  author: string;
  category: BlogCategory;
  excerpt: string;
  coverImage?: string;
}

interface GallerySchema {
  events: string[];
  items: GalleryItem[];
}

interface TeamSchema {
  years: TeamYear[];
}

const blogPostsRaw = import.meta.glob("../../content/blog/posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

const galleryRaw = import.meta.glob("../../content/gallery.yml", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

const teamRaw = import.meta.glob("../../content/team.yml", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

function parseSingleYaml<T>(source: Record<string, string>, label: string): T {
  const first = Object.values(source)[0];

  if (!first) {
    throw new Error(`Missing YAML file for ${label}.`);
  }

  return yaml.load(first) as T;
}

function normalizeDate(input: string | Date): string {
  if (input instanceof Date) {
    return input.toISOString().slice(0, 10);
  }

  return String(input);
}

function parseMarkdownFrontmatter(raw: string): { data: BlogFrontmatter; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);

  if (!match) {
    throw new Error("Blog markdown is missing YAML frontmatter.");
  }

  const data = yaml.load(match[1]) as BlogFrontmatter;
  const content = raw.slice(match[0].length);

  return { data, content };
}

export const blogPosts: BlogPost[] = Object.entries(blogPostsRaw)
  .map(([path, raw]) => {
    const parsed = parseMarkdownFrontmatter(raw);
    const fm = parsed.data;
    const filename = path.split("/").pop() ?? path.split("\\").pop() ?? path;
    const fallbackSlug = filename.replace(/\.md$/i, "");

    return {
      slug: fm.slug ?? fallbackSlug,
      title: fm.title,
      date: normalizeDate(fm.date),
      author: fm.author,
      category: fm.category,
      excerpt: fm.excerpt,
      coverImage: fm.coverImage,
      content: parsed.content.trim(),
    } satisfies BlogPost;
  })
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const gallery = parseSingleYaml<GallerySchema>(galleryRaw, "gallery");

export const galleryEvents = gallery.events;
export const galleryData = gallery.items;

const team = parseSingleYaml<TeamSchema>(teamRaw, "team");

export const teamData = team.years;
