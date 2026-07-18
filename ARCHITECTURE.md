# FarmAssist AI - Architecture Documentation

## Project Scaffold Complete ✅

This document provides a detailed overview of the FarmAssist AI project architecture and structure.

## 📁 Folder Structure

```
farm-assist-ai/
├── src/
│   ├── config/                    # Configuration management
│   │   ├── environment.ts         # Environment variables & config loading
│   │   ├── logger.ts              # Logging configuration
│   │   └── constants.ts           # Application constants
│   │
│   ├── database/                  # Database layer
│   │   ├── connection.ts          # SQLite connection management
│   │   └── migrations/            # Database migration files
│   │
│   ├── middleware/                # Middleware & cross-cutting concerns
│   │   ├── errorHandler.ts        # Centralized error handling
│   │   └── requestLogger.ts       # Request/response logging
│   │
│   ├── modules/                   # Feature modules
│   │   └── farm/                  # FarmAssist module
│   │       └── farm.module.ts     # Module definition
│   │
│   ├── services/                  # Business logic services (placeholder)
│   │   └── .gitkeep
│   │
│   ├── tools/                     # MCP tools (placeholder)
│   │   └── .gitkeep
│   │
│   ├── resources/                 # MCP resources (placeholder)
│   │   └── .gitkeep
│   │
│   ├── models/                    # Database models (placeholder)
│   │   └── .gitkeep
│   │
│   ├── schemas/                   # Zod validation schemas (placeholder)
│   │   └── .gitkeep
│   │
│   ├── types/                     # TypeScript type definitions
│   │   ├── index.ts               # Type exports
│   │   ├── api.ts                 # API types
│   │   └── domain.ts              # Domain entity types
│   │
│   ├── utils/                     # Utility functions
│   │   ├── validators.ts          # Input validation utilities
│   │   └── helpers.ts             # Common helper functions
│   │
│   ├── constants/                 # Constants index
│   │   └── index.ts
│   │
│   ├── health/                    # Health checks
│   │   └── system.health.ts       # System health check
│   │
│   ├── widgets/                   # Frontend widgets (React)
│   │   └── (managed separately)
│   │
│   ├── app.module.ts              # Root application module
│   └── index.ts                   # Entry point
│
├── .env.example                   # Environment template
├── .env.local                     # Local environment (git-ignored)
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies & scripts
├── tsconfig.json                  # TypeScript configuration
├── README.md                      # Project README
└── ARCHITECTURE.md                # This file
```

## 🏛️ Clean Architecture Layers

### 1. **Configuration Layer** (`src/config/`)
Manages all environment-dependent configuration:
- Environment variable loading
- Logger setup
- Application constants

### 2. **Database Layer** (`src/database/`)
Handles data persistence:
- SQLite connection management
- Database initialization
- Migration support

### 3. **Middleware Layer** (`src/middleware/`)
Cross-cutting concerns:
- Error handling and formatting
- Request/response logging
- Validation

### 4. **Service Layer** (`src/services/`)
Business logic implementation:
- Farm management
- Crop recommendations
- Weather integration
- Soil analysis

### 5. **MCP Layer** (`src/tools/`, `src/resources/`)
Model Context Protocol interfaces:
- Tools for user-invoked actions
- Resources for reference data
- Prompts for templates

### 6. **Type Layer** (`src/types/`)
Type definitions:
- API contracts
- Domain entities
- Request/response shapes

### 7. **Utility Layer** (`src/utils/`)
Reusable functions:
- Validation utilities
- Helper functions
- Data transformations

## 🗄️ Database Schema

### Core Tables

#### `farms`
Represents individual farms
- `id` - Unique identifier
- `name` - Farm name
- `latitude`, `longitude` - Geographic location
- `size` - Farm size in hectares
- `created_at`, `updated_at` - Timestamps

#### `crops`
Crop records for each farm
- `id` - Unique identifier
- `farm_id` - Reference to farm
- `type` - Crop type (wheat, corn, rice, etc.)
- `planting_date` - When crop was planted
- `expected_harvest_date` - Expected harvest
- `area` - Crop area in hectares
- `status` - Current status (planning, planted, growing, harvested)

#### `soil_data`
Soil health measurements
- `id` - Unique identifier
- `farm_id` - Reference to farm
- `crop_id` - Reference to crop (optional)
- `condition` - Soil condition rating
- `ph`, `moisture`, `nitrogen`, `phosphorus`, `potassium` - Soil metrics
- `recorded_at` - Measurement timestamp

#### `weather_logs`
Weather observations
- `id` - Unique identifier
- `farm_id` - Reference to farm
- `temperature`, `humidity`, `precipitation`, `wind_speed` - Weather metrics
- `condition` - Weather condition description
- `recorded_at` - Observation timestamp

#### `observations`
Farm observations and notes
- `id` - Unique identifier
- `farm_id` - Reference to farm
- `crop_id` - Reference to crop (optional)
- `type` - Observation type
- `description` - Observation details
- `severity` - Severity level (low, medium, high)
- `recorded_at` - Observation timestamp

## 🔧 Configuration

### Environment Variables

```env
# Server
NODE_ENV=development
PORT=3000
HOST=localhost

# Database
DATABASE_PATH=./farm-assist.db
DATABASE_URL=sqlite:./farm-assist.db

# Logging
LOG_LEVEL=info

# External APIs
WEATHER_API_URL=https://api.openweathermap.org
WEATHER_API_KEY=your_key_here

# Application
APP_NAME=FarmAssist AI
APP_VERSION=0.1.0
```

## 📦 Dependencies

### Core
- `@nitrostack/core` - NitroStack framework
- `zod` - Schema validation
- `dotenv` - Environment variable loading

### Development
- `typescript` - Type checking
- `@nitrostack/cli` - Build tools
- `@types/node` - Node.js types

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
# Edit .env.local with your settings
```

### 3. Initialize Database
```bash
npm run db:init
```

### 4. Start Development Server
```bash
npm run dev
```

## 📝 Development Guidelines

### Adding a New Service

1. Create service file in `src/services/`
2. Implement business logic
3. Export from service index
4. Inject into tools/resources as needed

### Adding a New Tool

1. Create tool file in `src/modules/farm/`
2. Implement `@Tool` decorated class
3. Register in `farm.module.ts` controllers
4. Add Zod schema in `src/schemas/`

### Adding a New Resource

1. Create resource file in `src/modules/farm/`
2. Implement `@Resource` decorated class
3. Register in `farm.module.ts` controllers
4. Define resource schema

### Database Migrations

1. Create migration file in `src/database/migrations/`
2. Implement up/down functions
3. Run migrations during deployment

## 🔐 Error Handling

The application uses a centralized error handling system:

```typescript
import { AppError } from './middleware/errorHandler.js';

// Throw application errors
throw new AppError(
  'INVALID_CROP_TYPE',
  'The specified crop type is not supported',
  400,
  { supportedTypes: ['wheat', 'corn', 'rice'] }
);
```

## 📊 Logging

Use the ExecutionContext logger in MCP tools/resources:

```typescript
@Tool({
  name: 'get-farm-data',
  description: 'Get farm data'
})
export class GetFarmDataTool {
  async execute(ctx: ExecutionContext) {
    ctx.logger.info('Fetching farm data', { farmId: 'farm_123' });
    // Implementation
  }
}
```

## ✅ Validation

Use Zod schemas for input validation:

```typescript
import { z } from 'zod';

const FarmSchema = z.object({
  name: z.string().min(1),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  size: z.number().positive(),
});

const farm = FarmSchema.parse(input);
```

## 🎯 Next Steps

The architecture is now ready for implementation:

1. **Implement Services** - Add business logic services
2. **Create Schemas** - Define Zod validation schemas
3. **Implement Tools** - Create MCP tools
4. **Implement Resources** - Create MCP resources
5. **Database Setup** - Create migration files
6. **Frontend** - Build React UI components

## 📚 References

- [NitroStack Documentation](https://nitrostack.dev)
- [Model Context Protocol](https://modelcontextprotocol.io)
- [Zod Documentation](https://zod.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

**Architecture scaffolding completed on 2026-07-18**
