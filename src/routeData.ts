import {defineRouteMiddleware} from '@astrojs/starlight/route-data';

const NO_SIDEBAR = ['blog/papers', 'blog/pensum', 'blog/about'];

export const onRequest = defineRouteMiddleware(context => {
  const route = context.locals.starlightRoute;
  const id = route.id.replace(/^(?:es|en)\//, '');
  if (NO_SIDEBAR.includes(id)) {
    route.hasSidebar = false;
  }
  // Fallback pages reuse the Spanish content. Keep them out of the search
  // index so results are not duplicated across locales.
  if (route.isFallback) {
    route.entry.data.pagefind = false;
  }
});
