import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

import {
    getTournament,
    updateTournament,
    deleteTournament
} from '$lib/server/services/tournamentService';

export const GET: RequestHandler = async ({ params }) => {
    const tournament = await getTournament(Number(params.id));

    if (!tournament) {
        return json({ error: 'Tournament not found' }, { status: 404 });
    }

    return json(tournament);
};

export const PUT: RequestHandler = async ({ params, request }) => {
    try {
        const body = await request.json();

        return json(
            await updateTournament(Number(params.id), {
                name: body.name,
                location: body.location,
                date: new Date(body.date)
            })
        );
    } catch {
        return json({ error: 'Failed to update tournament' }, { status: 500 });
    }
};

export const DELETE: RequestHandler = async ({ params }) => {
    try {
        await deleteTournament(Number(params.id));

        return json({
            message: 'Tournament deleted successfully'
        });
    } catch {
        return json(
            { error: 'Tournament has players or matches and cannot be deleted.' },
            { status: 400 }
        );
    }
};
