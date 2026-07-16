import prisma from '$lib/server/db';

export async function getTournaments() {
    return prisma.tournament.findMany({
        orderBy: {
            id: 'asc'
        }
    });
}

export async function getTournament(id: number) {
    return prisma.tournament.findUnique({
        where: { id }
    });
}

export async function createTournament(data: {
    name: string;
    location: string;
    date: Date;
}) {
    return prisma.tournament.create({
        data
    });
}

export async function updateTournament(
    id: number,
    data: {
        name: string;
        location: string;
        date: Date;
    }
) {
    return prisma.tournament.update({
        where: { id },
        data
    });
}

export async function deleteTournament(id: number) {
    return prisma.tournament.delete({
        where: { id }
    });
}