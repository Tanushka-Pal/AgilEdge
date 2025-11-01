# AgilEdge - Agile Project Management Platform

A comprehensive agile project management platform with burnout tracking, team management, and performance analytics.

## 🚀 Features

- **Authentication**: NextAuth.js with email/password and Google OAuth
- **Team Management**: Create and manage teams with role-based access
- **Task Management**: Create, assign, and track tasks with story points
- **Burnout Tracking**: Comprehensive burnout assessment and monitoring system
- **Performance Analytics**: Velocity charts, burnout trends, and team insights
- **Daily Check-ins**: Mood tracking and team communication
- **Responsive Design**: Modern UI with dark/light mode support

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Shadcn/ui components
- **Authentication**: NextAuth.js
- **Database**: MongoDB with Prisma ORM
- **Charts**: Recharts for data visualization
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AgilEdge
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   Create `.env.local` file:
   ```env
   # Database
   DATABASE_URL="mongodb://localhost:27017/agiledge"

   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"

   # Google OAuth (optional)
   GOOGLE_CLIENT_ID=""
   GOOGLE_CLIENT_SECRET=""
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

## 🌐 Deployment

### Vercel Deployment

1. **Push your code to GitHub**

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js

3. **Configure Environment Variables**
   In your Vercel project settings, add:
   ```env
   DATABASE_URL="your-mongodb-connection-string"
   NEXTAUTH_URL="https://your-domain.vercel.app"
   NEXTAUTH_SECRET="your-secret-key"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ```

4. **Database Setup**
   - Set up a MongoDB database (MongoDB Atlas recommended)
   - Update `DATABASE_URL` in Vercel environment variables
   - Run database migrations if needed

### Build-Time Fixes

The application includes build-time optimizations to prevent deployment errors:

- **Mock Prisma Client**: During build time, a mock client is used to prevent database connection errors
- **API Route Protection**: All API routes check for database availability before executing Prisma operations
- **Graceful Fallbacks**: Routes return empty data or error messages when database is unavailable

## 🔧 Configuration

### Database Schema

The application uses Prisma with MongoDB. Key models include:

- **User**: Authentication and role management
- **Team**: Team management with Agile Masters
- **Task**: Task tracking with story points and priorities
- **BurnoutAssessment**: Comprehensive burnout tracking
- **DailyCheckin**: Team mood and communication tracking

### Authentication

- **Credentials Provider**: Email/password authentication
- **Google OAuth**: Optional Google sign-in
- **Role-based Access**: AGILE_MASTER and EMPLOYEE roles

## 📊 Burnout Tracking System

The burnout tracking system includes:

- **12 Assessment Metrics**: Emotional exhaustion, workload, physical symptoms, work environment
- **AI Recommendations**: Personalized suggestions based on assessment data
- **Trend Analysis**: Historical data visualization and risk level tracking
- **Risk Levels**: LOW, MODERATE, HIGH, CRITICAL

## 🎨 UI Components

Built with Shadcn/ui components:
- Cards, buttons, forms, and navigation
- Charts and data visualization
- Responsive design with dark/light mode
- Glass morphism effects

## 🚀 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Project Structure

```
AgilEdge/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── login/            # Authentication pages
│   └── register/
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   ├── charts/           # Chart components
│   └── ui/               # UI components
├── lib/                  # Utilities and configurations
├── prisma/               # Database schema
└── types/                # TypeScript type definitions
```

## 🔒 Security

- **Authentication**: NextAuth.js with JWT sessions
- **Authorization**: Role-based access control
- **Input Validation**: Zod schema validation
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, etc.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

---

**AgilEdge** - Empowering teams with intelligent agile project management and burnout prevention.
