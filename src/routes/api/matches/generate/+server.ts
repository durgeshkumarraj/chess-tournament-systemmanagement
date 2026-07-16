import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

import { generateRandomMatches } from '$lib/server/services/matchService';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();
		const tournamentId = Number(body.tournamentId);

		if (!tournamentId) {
			return json({ error: 'Tournament is required' }, { status: 400 });
		}

		return json(await generateRandomMatches(tournamentId), { status: 201 });
	} catch (error) {
		return json(
			{ error: error instanceof Error ? error.message : 'Failed to generate matches' },
			{ status: 400 }
		);
	}
};
