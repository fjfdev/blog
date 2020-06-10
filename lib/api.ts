import fs from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import { IPost } from '../components/Post/Post.interface';

const postsDirectory = join(process.cwd(), '_posts');

export function getPostSlugs() {
  return fs.readdirSync(postsDirectory);
}

export function getPostBySlug(slug: string, fields: string[] = []) {
  const realSlug = slug.replace(/\.md$/, '');
  const fullPath = join(postsDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  const postFiltered: IPost = {} as IPost;

  fields.forEach((field) => {
    if (field === 'slug') {
      postFiltered[field] = realSlug;
    }
    if (field === 'content') {
      postFiltered[field] = content;
    }

    if (data[field]) {
      postFiltered[field] = data[field];
    }
  });

  return postFiltered;
}

export function getAllPosts(fields: string[] = []) {
  const slugs = getPostSlugs();
  const posts = slugs.map((slug) => getPostBySlug(slug, fields)).sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
  return posts;
}
