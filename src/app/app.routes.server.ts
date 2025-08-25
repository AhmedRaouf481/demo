import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // CSR route: let client render (no SSR).
  { path: 'csr', renderMode: RenderMode.Client },

  // SSR route: render on server at request time.
  { path: 'ssr', renderMode: RenderMode.Server },

  // SSG route: prerender at build time.
  { path: 'ssg', renderMode: RenderMode.Prerender },

  // Fallback for anything else (can prerender basic shell or defer to client)
  { path: '**', renderMode: RenderMode.Prerender }
];
