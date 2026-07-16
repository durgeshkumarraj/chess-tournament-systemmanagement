import prisma from '$lib/server/db';

export async function addPlayerToTournament(
    tournamentId: number,
    playerId: number
) {
    return prisma.tournamentPlayer.create({
        data: {
            tournamentId,
            playerId
        }
    });
}

export async function getTournamentPlayers(tournamentId: number) {
    return prisma.tournamentPlayer.findMany({
        where: {
            tournamentId
        },
        include: {
            player: true
        }
    });
}