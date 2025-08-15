import type { PageLoad } from "./$types";

export const load: PageLoad = ({ params }) => {
  return {
    post: {
      title: `Hello quiz page`,
      content: `Content for quiz page`,
    },
  };
};
