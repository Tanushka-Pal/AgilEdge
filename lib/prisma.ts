import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Check if we're in build time or if DATABASE_URL is not available
const isBuildTime = process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL
const isDevelopment = process.env.NODE_ENV === 'development'

// Create Prisma client with error handling for build-time
let prisma: PrismaClient

if (isBuildTime) {
  // During build time, create a mock client
  prisma = {
    $connect: async () => {},
    $disconnect: async () => {},
    user: { 
      count: async () => 0, 
      findMany: async () => [], 
      create: async () => ({} as any),
      findUnique: async () => null
    },
    team: { 
      count: async () => 0, 
      findMany: async () => [], 
      create: async () => ({} as any),
      findUnique: async () => null
    },
    task: { 
      count: async () => 0, 
      findMany: async () => [], 
      create: async () => ({} as any),
      findUnique: async () => null
    },
    burnoutAssessment: { 
      count: async () => 0, 
      findMany: async () => [], 
      create: async () => ({} as any),
      findFirst: async () => null
    },
    dailyCheckin: {
      count: async () => 0,
      findMany: async () => [],
      create: async () => ({} as any),
      findFirst: async () => null
    }
  } as any
} else {
  try {
    prisma = globalForPrisma.prisma ?? new PrismaClient({
      log: isDevelopment ? ['query', 'error', 'warn'] : ['error'],
    })
  } catch (error) {
    // Handle initialization errors gracefully
    console.warn('Prisma client initialization failed:', error)
    prisma = {
      $connect: async () => {},
      $disconnect: async () => {},
      user: { 
        count: async () => 0, 
        findMany: async () => [], 
        create: async () => ({} as any),
        findUnique: async () => null
      },
      team: { 
        count: async () => 0, 
        findMany: async () => [], 
        create: async () => ({} as any),
        findUnique: async () => null
      },
      task: { 
        count: async () => 0, 
        findMany: async () => [], 
        create: async () => ({} as any),
        findUnique: async () => null
      },
      burnoutAssessment: { 
        count: async () => 0, 
        findMany: async () => [], 
        create: async () => ({} as any),
        findFirst: async () => null
      },
      dailyCheckin: {
        count: async () => 0,
        findMany: async () => [],
        create: async () => ({} as any),
        findFirst: async () => null
      }
    } as any
  }
}

// Only set global in development
if (isDevelopment) {
  globalForPrisma.prisma = prisma
}

export { prisma } 