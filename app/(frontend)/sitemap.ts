import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/posts/queries'
import { WORK_CASES } from '@/lib/site/content'
import { getPostHref } from '@/lib/site/writing'
import { locales, projectSlugs } from '@/lib/cv/profile'

export const dynamic = 'force-static'
const baseUrl = 'https://terry90918.github.io'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPosts()).filter((post) => post.status === 'published')
  const paths = [
    '/',
    '/about',
    '/story',
    '/work',
    '/posts',
    '/posts/ai-daily',
    '/posts/openai',
    '/posts/pstack',
    '/posts/harness2',
    ...WORK_CASES.map((work) => `/work/${work.slug}`),
  ]
  const cvRoutes = ['', '/contact', ...projectSlugs.map((slug) => `/case-study/${slug}`)]
  const cvPaths = locales.flatMap((locale) => cvRoutes.map((route) => `/cv/${locale}${route}`))
  const postPaths = posts.map(getPostHref)

  return [...paths, ...cvPaths, ...postPaths].map((path) => ({ url: `${baseUrl}${path}` }))
}
