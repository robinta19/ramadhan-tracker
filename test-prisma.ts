import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Testing Prisma connection...')
  try {
    const result = await prisma.$queryRaw`SELECT NOW()`
    console.log('Connection successful! Database time:', result)
  } catch (error) {
    console.error('Prisma connection failed:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
