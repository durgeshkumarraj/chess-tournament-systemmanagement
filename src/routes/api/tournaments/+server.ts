import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

import {
    getTournaments,
    createTournament
} from '$lib/server/services/tournamentService';

export const GET: RequestHandler = async () => {
    return json(await getTournaments());
};

export const POST: RequestHandler = async ({ request }) => {
    try {
        const body = await request.json();

        const tournament = await createTournament({
            name: body.name,
            location: body.location,
            date: new Date(body.date)
        });

        return json(tournament, { status: 201 });
    } catch {
        return json({ error: 'Failed to create tournament' }, { status: 500 });
    }
};
