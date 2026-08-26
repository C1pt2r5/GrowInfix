import type { CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;
export type Doc = CollectionEntry<'docs'>;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getAllTags(posts: BlogPost[]): string[] {
  const tags = new Set<string>();
  posts.forEach((post) => {
    post.data.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}

export function getPostsByTag(posts: BlogPost[], tag: string): BlogPost[] {
  return posts.filter((post) => post.data.tags.includes(tag));
}

export function getRelatedPosts(posts: BlogPost[], currentPost: BlogPost, limit = 3): BlogPost[] {
  const currentTags = new Set(currentPost.data.tags);
  const scored = posts
    .filter((post) => post.id !== currentPost.id)
    .map((post) => {
      const commonTags = post.data.tags.filter((tag) => currentTags.has(tag)).length;
      return { post, score: commonTags };
    })
    .sort((a, b) => b.score - a.score || new Date(b.post.data.date).getTime() - new Date(a.post.data.date).getTime())
    .slice(0, limit)
    .map(({ post }) => post);
  return scored;
}

export function getFeaturedProjects(projects: Project[]): Project[] {
  return projects.filter((p) => p.data.featured);
}

export function getProjectsByTech(projects: Project[], tech: string): Project[] {
  return projects.filter((p) => p.data.tech.includes(tech));
}

export function getAllTech(projects: Project[]): string[] {
  const tech = new Set<string>();
  projects.forEach((p) => p.data.tech.forEach((t) => tech.add(t)));
  return Array.from(tech).sort();
}

export function getAllTechSlugs(projects: Project[]): { slug: string; name: string }[] {
  const tech = new Map<string, string>();
  projects.forEach((p) => p.data.tech.forEach((t) => tech.set(slugify(t), t)));
  return Array.from(tech.entries()).map(([slug, name]) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name));
}