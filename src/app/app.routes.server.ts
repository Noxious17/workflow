import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [

  // 🔥 dynamic route → client side only
  {
    path: 'job-detail/:id',
    renderMode: RenderMode.Client
  },

  // 🔥 baaki sab prerender ho sakta hai
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
