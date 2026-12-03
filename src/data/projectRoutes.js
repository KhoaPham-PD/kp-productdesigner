import aliases from './projectSlugAliases.json'

export function canonicalProjectPath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const slug = aliases[path.slice(1)]
  return slug ? `/${slug}` : path
}
