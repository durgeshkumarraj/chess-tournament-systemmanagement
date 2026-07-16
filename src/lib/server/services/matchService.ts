import prisma from '$lib/server/db';

type PlayerRecord = {
	id: number;
	name: string;
	email: string;
	rating: number;
};

type RankedPlayer = {
	player: PlayerRecord;
	wins: number;
};

function shuffle<T>(items: T[]) {
	const copy = [...items];

	for (let index = copy.length - 1; index > 0; index -= 1) {
		const randomIndex = Math.floor(Math.random() * (index + 1));
		[copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
	}

	return copy;
}

export async function generateRandomMatches(tournamentId: number) {
	const tournamentPlayers = await prisma.tournamentPlayer.findMany({
		where: { tournamentId },
		include: { player: true }
	});

	if (tournamentPlayers.length < 2) {
		throw new Error('At least two players are required to generate matches.');
	}

	let activePlayers = shuffle<PlayerRecord>(
		tournamentPlayers.map((entry: { player: PlayerRecord }) => entry.player)
	);
	const matches: Array<{
		tournamentId: number;
		playerOneId: number;
		playerTwoId: number;
		winnerId: number;
	}> = [];

	while (activePlayers.length > 1) {
		const roundPlayers = shuffle(activePlayers);
		const advancingPlayers: PlayerRecord[] = [];

		for (let index = 0; index < roundPlayers.length; index += 2) {
			const playerOne = roundPlayers[index];
			const playerTwo = roundPlayers[index + 1];

			if (!playerTwo) {
				advancingPlayers.push(playerOne);
				continue;
			}

			const winner = Math.random() >= 0.5 ? playerOne : playerTwo;
			advancingPlayers.push(winner);

			matches.push({
				tournamentId,
				playerOneId: playerOne.id,
				playerTwoId: playerTwo.id,
				winnerId: winner.id
			});
		}

		activePlayers = advancingPlayers;
	}

	await prisma.match.deleteMany({
		where: { tournamentId }
	});

	await prisma.match.createMany({
		data: matches
	});

	return prisma.match.findMany({
		where: { tournamentId },
		include: {
			playerOne: true,
			playerTwo: true,
			winner: true
		},
		orderBy: { id: 'asc' }
	});
}

export async function getMatches(tournamentId: number) {
	return prisma.match.findMany({
		where: { tournamentId },
		include: {
			playerOne: true,
			playerTwo: true,
			winner: true
		},
		orderBy: { id: 'asc' }
	});
}

export async function getRankings(tournamentId: number) {
	const tournamentPlayers = await prisma.tournamentPlayer.findMany({
		where: { tournamentId },
		include: { player: true }
	});

	const matches = await prisma.match.findMany({
		where: { tournamentId }
	});

	if (matches.length === 0) {
		return [];
	}

	const winCounts = new Map<number, number>();

	for (const match of matches) {
		winCounts.set(match.winnerId, (winCounts.get(match.winnerId) ?? 0) + 1);
	}

	return tournamentPlayers
		.map(({ player }: { player: PlayerRecord }): RankedPlayer => ({
			player,
			wins: winCounts.get(player.id) ?? 0
		}))
		.sort((first: RankedPlayer, second: RankedPlayer) => {
			if (second.wins !== first.wins) return second.wins - first.wins;
			return second.player.rating - first.player.rating;
		})
		.slice(0, 3)
		.map((entry: RankedPlayer, index: number) => ({
			place: index + 1,
			...entry
		}));
}
