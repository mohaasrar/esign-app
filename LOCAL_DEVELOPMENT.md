# Local Development Guide

This guide will help you run the E-Signature app locally for development with hot reloading.

## Prerequisites

- Node.js 18+ installed
- Docker and Docker Compose installed
- npm or yarn package manager

## Quick Start

### Option 1: Automated Script (Recommended)

```bash
# Run the automated setup script
./start-local.sh
```

This script will:
- Start the PostgreSQL database in Docker
- Start the NestJS backend in development mode
- Start the Next.js frontend in development mode
- Test both services and provide status

### Option 2: Manual Setup

#### 1. Start Database
```bash
# Start only the PostgreSQL database
docker compose up db -d
```

#### 2. Start Backend
```bash
# Navigate to backend directory
cd backend

# Install dependencies (if not already done)
npm install

# Start in development mode
npm run start:dev
```

#### 3. Start Frontend (New Terminal)
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (if not already done)
npm install

# Start in development mode
npm run dev
```

## Development URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Database**: localhost:5432

## Development Features

### Backend (NestJS)
- **Hot Reloading**: Automatically restarts on file changes
- **TypeScript**: Full TypeScript support with type checking
- **Database**: PostgreSQL with TypeORM
- **API Documentation**: Available at http://localhost:3001/signature

### Frontend (Next.js)
- **Hot Reloading**: Instant updates on file changes
- **TypeScript**: Full TypeScript support
- **Tailwind CSS**: Utility-first CSS framework
- **App Router**: Modern Next.js 14 app directory structure

## File Structure

```
esign-app/
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── signature/       # Signature module
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/                # Next.js frontend
│   ├── app/
│   │   ├── contract/[id]/   # Dynamic contract pages
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── types/               # TypeScript declarations
│   ├── package.json
│   └── tsconfig.json
├── uploads/                  # Generated files (signatures & PDFs)
├── docker-compose.yml        # Database configuration
└── start-local.sh           # Development startup script
```

## Development Workflow

1. **Make Changes**: Edit files in your preferred editor
2. **Auto Reload**: Both frontend and backend will automatically reload
3. **Test**: Visit http://localhost:3000 to test changes
4. **Debug**: Use browser dev tools and backend logs for debugging

## Common Commands

### Backend Commands
```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run start:dev

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint
```

### Frontend Commands
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Database Commands
```bash
# Start database
docker compose up db -d

# Stop database
docker compose down

# View database logs
docker compose logs db

# Connect to database
docker compose exec db psql -U esign_user -d esign_db
```

## Troubleshooting

### Port Conflicts
If ports 3000 or 3001 are already in use:
```bash
# Find processes using the ports
lsof -i :3000
lsof -i :3001

# Kill the processes
kill -9 <PID>
```

### Database Connection Issues
```bash
# Check if database is running
docker ps | grep esign_db

# Restart database
docker compose restart db

# Check database logs
docker compose logs db
```

### Dependency Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Permission Issues (macOS/Linux)
```bash
# Fix npm cache permissions
sudo chown -R $(whoami) ~/.npm
```

## Environment Variables

### Backend (.env)
```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=esign_user
DATABASE_PASSWORD=esign_password
DATABASE_NAME=esign_db
NODE_ENV=development
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Stopping Development

### Stop All Services
```bash
# Stop the startup script
Ctrl+C

# Stop database
docker compose down
```

### Stop Individual Services
```bash
# Find process IDs
ps aux | grep -E "(npm|node)" | grep -v grep

# Kill specific processes
kill -9 <PID>
```

## Production vs Development

| Feature | Development | Production |
|---------|-------------|------------|
| Hot Reloading | ✅ Enabled | ❌ Disabled |
| File Watching | ✅ Enabled | ❌ Disabled |
| Source Maps | ✅ Enabled | ❌ Disabled |
| Minification | ❌ Disabled | ✅ Enabled |
| Database | Local PostgreSQL | Production PostgreSQL |
| File Storage | Local uploads/ | Cloud Storage (S3) |

## Next Steps

1. **Start Development**: Run `./start-local.sh`
2. **Visit App**: Go to http://localhost:3000
3. **Test Features**: Try signing a contract
4. **Make Changes**: Edit code and see live updates
5. **Debug**: Use browser dev tools and backend logs

Happy coding! 🚀
