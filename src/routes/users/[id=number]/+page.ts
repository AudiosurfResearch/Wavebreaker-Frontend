import { getPlayer } from '#lib/api/index.js';
import type { PageLoad } from './$types';
import { BACKEND_BASE_URL } from '$app/env/public';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({ params, fetch }) => {
  const result = await getPlayer({ fetch, baseUrl: BACKEND_BASE_URL, path: { id: params.id }, query: { withStats: true } });

  if (result.error) {
    error(result.response!.status, result.error.error);
  }

  return {
    player: result.data
  };
};
