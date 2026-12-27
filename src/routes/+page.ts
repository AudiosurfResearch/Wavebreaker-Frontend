import { stats } from '#lib/api/index.js';
import type { PageLoad } from './$types';
import { BACKEND_BASE_URL } from '$app/env/public';

export const load: PageLoad = async ({ fetch }) => {
  const result = await stats({ fetch, baseUrl: BACKEND_BASE_URL });

  return {
    serverStats: {
      data: result.data,
      error: result.error
    }
  };
};
