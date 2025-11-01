# AgilEdge Backend Setup Guide 🚀

## Overview
This guide will help you set up the AgilEdge backend with NextAuth authentication, MongoDB database, and all the necessary API routes.

## Prerequisites
- Node.js 18+ 
- MongoDB Atlas account (or local MongoDB)
- Git

## Step 1: Environment Setup

### 1.1 Database Configuration
1. Create a MongoDB Atlas cluster or use a local MongoDB instance
2. Update the `.env.local` file with your database connection string:

```env
# Database
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/agiledge"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google OAuth (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# Ollama (for later AI features)
OLLAMA_BASE_URL="http://localhost:11434"
```

### 1.2 Generate NextAuth Secret
Run this command to generate a secure secret:
```bash
openssl rand -base64 32
```

## Step 2: Database Setup

### 2.1 Push Database Schema
```bash
npx prisma db push
```

### 2.2 Generate Prisma Client
```bash
npx prisma generate
```

## Step 3: Install Dependencies

The following dependencies have been installed:
- `@prisma/client` - Database ORM
- `prisma` - Database toolkit
- `next-auth` - Authentication
- `@next-auth/prisma-adapter` - NextAuth database adapter
- `bcryptjs` - Password hashing
- `@types/bcryptjs` - TypeScript types for bcryptjs

## Step 4: Authentication Setup

### 4.1 NextAuth Configuration
The NextAuth configuration is located at `app/api/auth/[...nextauth]/route.ts` and includes:
- Credentials provider (email/password)
- Google OAuth provider (optional)
- JWT session strategy
- Role-based authentication

### 4.2 Registration API
The registration API is at `app/api/register/route.ts` and includes:
- Input validation with Zod
- Password hashing with bcryptjs
- User creation with role assignment

## Step 5: API Routes

### 5.1 Teams API (`/api/teams`)
- `GET` - List user's teams (managed and member teams)
- `POST` - Create new team (Agile Masters only)

### 5.2 Tasks API (`/api/tasks`)
- `GET` - List tasks with optional filtering
- `POST` - Create new task

### 5.3 Daily Check-ins API (`/api/checkins`)
- `GET` - List check-ins with optional filtering
- `POST` - Submit daily check-in (one per day per user)

### 5.4 Health Check API (`/api/health`)
- `GET` - Database connection test and basic stats

## Step 6: Middleware

The middleware (`middleware.ts`) provides:
- Route protection for dashboard pages
- Authentication redirects
- Role-based access control

## Step 7: Testing the Setup

### 7.1 Start the Development Server
```bash
npm run dev
```

### 7.2 Test Health Check
Visit `http://localhost:3000/api/health` to verify database connectivity.

### 7.3 Test Authentication
1. Visit `http://localhost:3000/register`
2. Create a new account
3. Try logging in at `http://localhost:3000/login`

## Step 8: Database Models

### User Model
- Basic user information (name, email, password)
- Role-based access (AGILE_MASTER, EMPLOYEE)
- Company association

### Team Model
- Team information (name, description)
- Manager relationship
- Member relationships

### Task Model
- Task details (title, description, story points)
- Status tracking (TODO, IN_PROGRESS, REVIEW, DONE)
- Priority levels (LOW, MEDIUM, HIGH, URGENT)
- Assignment and sprint relationships

### Daily Check-in Model
- Mood tracking (HAPPY, NEUTRAL, STRESSED, OVERWHELMED)
- Energy level (1-10 scale)
- Blockers and comments

## Step 9: Next Steps

### 9.1 Google OAuth Setup (Optional)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials
3. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
4. Update environment variables

### 9.2 Ollama AI Integration (Future)
1. Install Ollama locally
2. Pull AI models
3. Implement burnout prediction APIs

### 9.3 Production Deployment
1. Set up MongoDB Atlas for production
2. Configure environment variables
3. Deploy to Vercel or similar platform

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Verify MongoDB connection string
   - Check network connectivity
   - Ensure database exists

2. **Authentication Errors**
   - Verify NEXTAUTH_SECRET is set
   - Check NEXTAUTH_URL configuration
   - Ensure Prisma client is generated

3. **TypeScript Errors**
   - Run `npx prisma generate` after schema changes
   - Check NextAuth type declarations in `types/next-auth.d.ts`

### Development Tips

1. **Database Reset**
   ```bash
   npx prisma db push --force-reset
   ```

2. **View Database**
   ```bash
   npx prisma studio
   ```

3. **Generate Types**
   ```bash
   npx prisma generate
   ```

## API Documentation

### Authentication Endpoints
- `POST /api/auth/signin` - Sign in with credentials
- `POST /api/auth/signout` - Sign out
- `POST /api/register` - Register new user

### Data Endpoints
- `GET /api/teams` - List user's teams
- `POST /api/teams` - Create team
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `GET /api/checkins` - List check-ins
- `POST /api/checkins` - Submit check-in

### Utility Endpoints
- `GET /api/health` - Health check

## Security Considerations

1. **Password Security**
   - Passwords are hashed with bcryptjs (12 rounds)
   - Never store plain text passwords

2. **Authentication**
   - JWT tokens for session management
   - Secure cookie handling
   - CSRF protection

3. **Database Security**
   - Input validation with Zod
   - SQL injection prevention via Prisma
   - Role-based access control

## Performance Optimization

1. **Database Indexing**
   - Email indexes for user lookup
   - Date indexes for check-ins
   - Team member relationship indexes

2. **API Optimization**
   - Selective field inclusion
   - Pagination for large datasets
   - Caching strategies

This setup provides a solid foundation for the AgilEdge platform with proper authentication, database management, and API structure ready for frontend integration. 