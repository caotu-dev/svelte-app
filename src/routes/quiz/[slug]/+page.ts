// page will need to load some data before it can be rendered (before the +page.svelte)

// Otherwise use page.server.ts function can only run on the server
// if it needs to fetch data from a database
// or access private environment variables

import type { PageLoad } from "./$types";

export const load: PageLoad = ({ params }) => {
  return {
    post: {
      title: `Title for ${params?.slug} goes here`,
      content: `Content for ${params?.slug} goes here`,
    },
  };
};
