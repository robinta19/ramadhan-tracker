
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const allProgress = await prisma.quranProgress.findMany();
        console.log('Total records in QuranProgress:', allProgress.length);

        const userGroups = {};
        for (const p of allProgress) {
            if (!userGroups[p.userId]) userGroups[p.userId] = [];
            userGroups[p.userId].push(p);
        }

        for (const userId in userGroups) {
            if (userGroups[userId].length > 1) {
                console.log(`User ${userId} has ${userGroups[userId].length} records. Keeping the newest one.`);
                const sorted = userGroups[userId].sort((a, b) => b.updatedAt - a.updatedAt);
                const [keep, ...remove] = sorted;
                for (const r of remove) {
                    await prisma.quranProgress.delete({ where: { id: r.id } });
                }
            }
        }
        console.log('Cleanup finished.');
    } catch (err) {
        console.error('Error during cleanup:', err);
    } finally {
        await prisma.$disconnect();
    }
}

main();
