# FarmAssist AI

An AI-powered farming assistant built with NitroStack MCP, designed to help farmers make data-driven decisions about crop management, soil health, and weather patterns.

## 🎯 Project Overview

FarmAssist AI is a production-ready MCP (Model Context Protocol) application that provides intelligent farming assistance through:

- **Crop Recommendations** - AI-powered suggestions based on farm conditions
- **Weather Alerts** - Real-time weather monitoring and alerts
- **Soil Analysis** - Soil health tracking and recommendations
- **Farm Observations** - Logging and tracking farm observations

## 🏗️ Architecture

The project follows **clean architecture** principles with clear separation of concerns:

```
src/
├── config/              # Configuration management
│   ├── environment.ts   # Environment variables
│   ├── logger.ts        # Logging configuration
│   └── constants.ts     # Application constants
├── database/            # Database layer
│   ├── connection.ts    # SQLite connection management
│   └── migrations/      # Database migrations
├── middleware/          # Middleware & utilities
│   ├── errorHandler.ts  # Error handling
│   └── requestLogger.ts # Request logging
├── modules/             # Feature modules
│   └── farm/            # FarmAssist module
│       └── farm.module.ts
├── services/            # Business logic services
├── tools/               # MCP tools (future)
├── resources/           # MCP resources (future)
├── models/              # Database models
├── schemas/             # Zod validation schemas
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
│   ├── validators.ts    # Validation utilities
│   └── helpers.ts       # Helper functions
├── constants/           # Application constants
└── health/              # Health checks
```

## 🛠️ Tech Stack

### Backend
- **NitroStack SDK** - MCP server framework
- **Node.js** - Runtime environment
- **TypeScript** - Type-safe development
- **Zod** - Schema validation
- **SQLite** - Lightweight database

### Frontend (Future)
- **React** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling

## 📋 Prerequisites

- Node.js 18+ 
- npm 9+
- SQLite 3+

## 🚀 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd farm-assist-ai
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 4. Initialize database
```bash
npm run db:init
```

## 📖 Development

### Start development server
```bash
npm run dev
```

The MCP server will start on `localhost:3000` by default.

### Build for production
```bash
npm run build
```

### Run production server
```bash
npm start
```

## 🗄️ Database Schema

### Tables

#### `farms`
- `id` (TEXT, PRIMARY KEY)
- `name` (TEXT)
- `latitude` (REAL)
- `longitude` (REAL)
- `address` (TEXT)
- `size` (REAL) - in hectares
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

#### `crops`
- `id` (TEXT, PRIMARY KEY)
- `farm_id` (TEXT, FOREIGN KEY)
- `type` (TEXT)
- `planting_date` (DATETIME)
- `expected_harvest_date` (DATETIME)
- `area` (REAL) - in hectares
- `status` (TEXT) - planning, planted, growing, harvested
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

#### `soil_data`
- `id` (TEXT, PRIMARY KEY)
- `farm_id` (TEXT, FOREIGN KEY)
- `crop_id` (TEXT, FOREIGN KEY)
- `condition` (TEXT) - poor, fair, good, excellent
- `ph` (REAL)
- `moisture` (REAL) - percentage
- `nitrogen` (REAL) - ppm
- `phosphorus` (REAL) - ppm
- `potassium` (REAL) - ppm
- `recorded_at` (DATETIME)
- `created_at` (DATETIME)

#### `weather_logs`
- `id` (TEXT, PRIMARY KEY)
- `farm_id` (TEXT, FOREIGN KEY)
- `temperature` (REAL) - Celsius
- `humidity` (REAL) - percentage
- `precipitation` (REAL) - mm
- `wind_speed` (REAL) - km/h
- `condition` (TEXT)
- `recorded_at` (DATETIME)
- `created_at` (DATETIME)

#### `observations`
- `id` (TEXT, PRIMARY KEY)
- `farm_id` (TEXT, FOREIGN KEY)
- `crop_id` (TEXT, FOREIGN KEY)
- `type` (TEXT)
- `description` (TEXT)
- `severity` (TEXT) - low, medium, high
- `recorded_at` (DATETIME)
- `created_at` (DATETIME)

## 🔧 Configuration

### Environment Variables

See `.env.example` for all available configuration options:

- `NODE_ENV` - Environment (development, production, test)
- `PORT` - Server port (default: 3000)
- `HOST` - Server host (default: localhost)
- `DATABASE_PATH` - SQLite database file path
- `LOG_LEVEL` - Logging level (debug, info, warn, error)
- `WEATHER_API_URL` - Weather API endpoint
- `WEATHER_API_KEY` - Weather API key

## 📚 Project Structure Details

### Configuration Layer (`src/config/`)
- **environment.ts** - Environment variable loading and validation
- **logger.ts** - Logging configuration and interfaces
- **constants.ts** - Application-wide constants

### Database Layer (`src/database/`)
- **connection.ts** - SQLite connection management
- **migrations/** - Database schema migrations

### Middleware (`src/middleware/`)
- **errorHandler.ts** - Centralized error handling
- **requestLogger.ts** - Request/response logging

### Utilities (`src/utils/`)
- **validators.ts** - Input validation functions
- **helpers.ts** - Common utility functions

### Types (`src/types/`)
- **api.ts** - API request/response types
- **domain.ts** - Business domain types

## 🔐 Error Handling

The application uses a centralized error handling system:

```typescript
import { AppError } from './middleware/errorHandler.js';

throw new AppError(
  'INVALID_CROP_TYPE',
  'The specified crop type is not supported',
  400,
  { supportedTypes: ['wheat', 'corn', 'rice'] }
);
```

## 📝 Logging

Use the ExecutionContext logger in tools/resources:

```typescript
@Tool({
  name: 'get-farm-data',
  description: 'Get farm data'
})
export class GetFarmDataTool {
  async execute(ctx: ExecutionContext) {
    ctx.logger.info('Fetching farm data', { farmId: 'farm_123' });
    // ...
  }
}
```

## 🧪 Testing

```bash
npm run test
```

## 📦 Building

### Development build
```bash
npm run build:dev
```

### Production build
```bash
npm run build
```

## 🚢 Deployment

1. Build the application: `npm run build`
2. Set production environment variables in `.env.local`
3. Run: `npm start`

## 📄 License

MIT

## 👥 Contributing

Contributions are welcome! Please follow the project's architecture guidelines and ensure all tests pass before submitting a pull request.

## 📞 Support

For issues and questions, please open an issue on the repository.

---

**Built with ❤️ using NitroStack MCP**
