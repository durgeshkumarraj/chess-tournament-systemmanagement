import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

import {
	createPlayer,
	getPlayers
} from '$lib/server/services/playerService';

export const GET: RequestHandler = async () => {
	return json(await getPlayers());
};

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();

		const player = await createPlayer({
			name: body.name,
			email: body.email,
			rating: Number(body.rating)
		});

		return json(player, { status: 201 });
	} catch (error: any) {
		if (error.code === 'P2002') {
			return json(
				{ error: 'Email already exists' },
				{ status: 400 }
			);
		}

		console.error(error);

		return json(
			{ error: 'Internal Server Error' },
			{ status: 500 }
		);
	}
};
