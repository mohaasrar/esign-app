# E-Signature App

A full-stack web application for digital contract signing built with Next.js, NestJS, and PostgreSQL.

## Features

- **Contract Management**: View contract details including company name, price, validity date, amount, and non-compliance fee
- **Digital Signatures**: Sign contracts using a signature pad with `react-signature-canvas`
- **PDF Generation**: Automatically generate signed PDFs with embedded signatures using `pdf-lib`
- **Database Auditing**: Track all signatures with IP address, user agent, and timestamp
- **Docker Support**: Fully containerized application with Docker Compose

## Tech Stack

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **react-signature-canvas** for signature capture
- **Axios** for API communication

### Backend
- **NestJS** with TypeScript
- **TypeORM** for database operations
- **PostgreSQL** for data persistence
- **pdf-lib** for PDF generation
- **Multer** for file handling

### Infrastructure
- **Docker Compose** for orchestration
- **PostgreSQL 15** database
- **Node.js 18** runtime

## Project Structure

```
esign-app/
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── signature/       # Signature module
│   │   │   ├── entities/    # Database entities
│   │   │   ├── dto/         # Data transfer objects
│   │   │   ├── signature.controller.ts
│   │   │   ├── signature.service.ts
│   │   │   └── signature.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── Dockerfile
├── frontend/                # Next.js frontend
│   ├── app/
│   │   ├── contract/[id]/   # Dynamic contract page
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml       # Docker orchestration
└── README.md
```

## Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ (for local development)
- Git (for cloning the repository)

### Option 1: Docker (Production-like)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd esign-app
   ```

2. **Start the application**
   ```bash
   docker compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Database: localhost:5432

### Option 2: Local Development (Recommended for Development)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd esign-app
   ```

2. **Start with automated script**
   ```bash
   ./start-local.sh
   ```

3. **Or start manually**
   ```bash
   # Start database only
   docker compose up db -d
   
   # Start backend (Terminal 1)
   cd backend && npm install && npm run start:dev
   
   # Start frontend (Terminal 2)
   cd frontend && npm install && npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Database: localhost:5432

### Test the Application

- Navigate to http://localhost:3000
- Click on "View Contract #1" or "View Contract #2"
- Sign the contract using the signature pad
- Click "Sign Contract" to submit
- Download the generated PDF

> **Note**: For detailed local development instructions, see [LOCAL_DEVELOPMENT.md](./LOCAL_DEVELOPMENT.md)

## API Endpoints

### POST /signature

Submit a contract signature for processing.

**Request Body:**
```json
{
  "contractId": "string",
  "companyName": "string",
  "price": "number",
  "validityDate": "string",
  "amount": "number",
  "noncomplianceFee": "number",
  "signature": "string" // base64 PNG data
}
```

**Response:**
```json
{
  "signedPdfUrl": "string",
  "signatureId": "number"
}
```

## Database Schema

### Signatures Table

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL PRIMARY KEY | Unique identifier |
| contractId | VARCHAR | Contract identifier |
| companyName | VARCHAR | Company name |
| price | DECIMAL(10,2) | Contract price |
| validityDate | VARCHAR | Contract validity date |
| amount | DECIMAL(10,2) | Contract amount |
| noncomplianceFee | DECIMAL(10,2) | Non-compliance fee |
| signaturePath | VARCHAR | Path to signature PNG file |
| pdfPath | VARCHAR | Path to generated PDF |
| ip | VARCHAR | Client IP address |
| userAgent | VARCHAR | Client user agent |
| signedAt | TIMESTAMP | Signature timestamp |

## Development

### Running Individual Services

**Backend only:**
```bash
cd backend
npm install
npm run start:dev
```

**Frontend only:**
```bash
cd frontend
npm install
npm run dev
```

**Database only:**
```bash
docker compose up db
```

### Environment Variables

The application uses the following environment variables:

**Backend:**
- `DATABASE_HOST`: Database host (default: localhost)
- `DATABASE_PORT`: Database port (default: 5432)
- `DATABASE_USERNAME`: Database username (default: esign_user)
- `DATABASE_PASSWORD`: Database password (default: esign_password)
- `DATABASE_NAME`: Database name (default: esign_db)

**Frontend:**
- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:3001)

## File Storage

- **Development**: Files are stored in the `uploads/` directory
- **Production**: Consider using AWS S3 or similar cloud storage with presigned URLs

## Security Considerations

- Input validation using class-validator
- CORS configuration for frontend-backend communication
- IP address and user agent tracking for audit purposes
- File upload restrictions (PNG signatures only)

## Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000, 3001, and 5432 are available
2. **Database connection**: Wait for PostgreSQL to be ready before starting backend
3. **File permissions**: Ensure the `uploads/` directory is writable
4. **Signature submission errors**: Check browser console for detailed error messages

### Debugging Signature Issues

If you get "Failed to process signature" error:

1. **Check browser console**: Open Developer Tools (F12) and look for error messages
2. **Test API directly**: Visit http://localhost:3000/test-signature to test the API
3. **Check backend logs**: Look at the terminal where the backend is running
4. **Verify environment variables**: Ensure `NEXT_PUBLIC_API_URL` is set to `http://localhost:3001`

### Environment Variables

For local development, create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Logs

View logs for specific services:
```bash
docker compose logs frontend
docker compose logs backend
docker compose logs db
```

### Reset Database

To reset the database and start fresh:
```bash
docker compose down -v
docker compose up --build
```

## Production Deployment

For production deployment:

1. **Use environment-specific configurations**
2. **Implement proper file storage (S3, etc.)**
3. **Add authentication and authorization**
4. **Set up SSL/TLS certificates**
5. **Configure proper logging and monitoring**
6. **Use production database with backups**

## License

This project is licensed under the MIT License.
