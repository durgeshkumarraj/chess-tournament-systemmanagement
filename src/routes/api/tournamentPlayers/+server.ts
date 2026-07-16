import { json } from '@sveltejs/kit';
import prisma from '$lib/server/db';

export async function GET({ url }) {
	const tournamentId = Number(url.searchParams.get('tournamentId'));

	if (!tournamentId) {
		return json({ error: 'Tournament is required' }, { status: 400 });
	}

	const tournamentPlayers = await prisma.tournamentPlayer.findMany({
		where: { tournamentId },
		include: { player: true },
		orderBy: { id: 'asc' }
	});

	return json(tournamentPlayers);
}

export async function POST({ request }) {
	try {
		const { tournamentId, playerId } = await request.json();

		const result = await prisma.tournamentPlayer.create({
			data: {
				tournamentId,
				playerId
			}
		});

		return json(result);
	} catch (err: any) {
		if (err.code === 'P2002') {
			return json({ error: 'Player is already added to this tournament' }, { status: 400 });
		}

		return json(
			{
				error: err instanceof Error ? err.message : String(err)
			},
			{ status: 500 }
		);
	}
}
