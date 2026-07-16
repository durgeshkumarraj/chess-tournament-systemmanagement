import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

import { getRankings } from '$lib/server/services/matchService';

export const GET: RequestHandler = async ({ url }) => {
	const tournamentId = Number(url.searchParams.get('tournamentId'));

	if (!tournamentId) {
		return json({ error: 'Tournament is required' }, { status: 400 });
	}

	return json(await getRankings(tournamentId));
};
