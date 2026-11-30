export type Route = 'home' | 'experience' | 'projects' | 'writing' | 'contact';

const ROUTES: Route[] = ['experience', 'projects', 'writing', 'contact'];

function hashSegments(): string[] {
  return (window.location.hash || '').replace(/^#\/?/, '').split('/');
}

export function routeFromHash(): Route {
  const [first] = hashSegments();
  return (ROUTES as string[]).includes(first) ? (first as Route) : 'home';
}

/** `#/writing/<slug>` opens a single article; any other hash has no slug. */
export function articleSlugFromHash(): string | null {
  const [first, slug] = hashSegments();
  return first === 'writing' && slug ? slug : null;
}
