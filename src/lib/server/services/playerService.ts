import prisma from '../db';

export async function getPlayers() {
    return prisma.player.findMany({
        orderBy: {
            id: 'asc'
        }
    });
}

export async function getPlayer(id: number) {
    return prisma.player.findUnique({
        where: { id }
    });
}

export async function createPlayer(data: {
    name: string;
    email: string;
    rating: number;
}) {
    return prisma.player.create({
        data
    });
}

export async function updatePlayer(
    id: number,
    data: {
        name: string;
        email: string;
        rating: number;
    }
) {
    return prisma.player.update({
        where: { id },
        data
    });
}

export async function deletePlayer(id: number) {
    return prisma.player.delete({
        where: { id }
    });
}