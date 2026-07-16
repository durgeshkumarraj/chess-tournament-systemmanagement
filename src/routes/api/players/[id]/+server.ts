import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

import {
    getPlayer,
    updatePlayer,
    deletePlayer
} from '$lib/server/services/playerService';

// GET one player
export const GET: RequestHandler = async ({ params }) => {
    const player = await getPlayer(Number(params.id));

    if (!player) {
        return json({ message: 'Player not found' }, { status: 404 });
    }

    return json(player);
};

// UPDATE player
export const PUT: RequestHandler = async ({ params, request }) => {
    try {
        const body = await request.json();

        const player = await updatePlayer(Number(params.id), {
            name: body.name,
            email: body.email,
            rating: Number(body.rating)
        });

        return json(player);
    } catch (error: any) {
        if (error.code === 'P2002') {
            return json({ error: 'Email already exists' }, { status: 400 });
        }

        return json({ error: 'Failed to update player' }, { status: 500 });
    }
};

// DELETE player
export const DELETE: RequestHandler = async ({ params }) => {
    try {
        await deletePlayer(Number(params.id));

        return json({
            message: 'Player deleted successfully'
        });
    } catch {
        return json(
            { error: 'Player is linked to tournaments or matches and cannot be deleted.' },
            { status: 400 }
        );
    }
};
