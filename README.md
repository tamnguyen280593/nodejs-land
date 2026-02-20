# Real Estate Backend API

Professional NestJS backend for real estate management system.

## Features

- ✅ Full CRUD operations for Properties
- ✅ TypeORM integration with MySQL
- ✅ Swagger API documentation
- ✅ Input validation with class-validator
- ✅ Exception handling
- ✅ Pagination and filtering
- ✅ Professional project structure

## Installation

```bash
# Install dependencies
npm install
```

## Configuration

1. Copy `.env.example` to `.env`
2. Update database credentials in `.env` file

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=real_estate_db
DB_SYNCHRONIZE=true
DB_LOGGING=false
PORT=3000
```

## Running the application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## API Documentation

Once the application is running, visit:
- Swagger UI: http://localhost:3000/api

## API Endpoints

### Properties

- `GET /properties` - Get all properties (with pagination and filters)
- `GET /properties/:id` - Get a property by ID
- `POST /properties` - Create a new property
- `PATCH /properties/:id` - Update a property
- `DELETE /properties/:id` - Delete a property

### Query Parameters (GET /properties)

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `type` - Filter by property type (apartment, house, land, villa, condo)
- `status` - Filter by status (available, sold, rented, pending)
- `location` - Filter by location
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter

## Property Fields

- `title` (string, required) - Property title
- `description` (string, optional) - Property description
- `price` (number, required) - Property price
- `location` (string, required) - Property location
- `type` (enum, required) - Property type: apartment, house, land, villa, condo
- `status` (enum, optional) - Property status: available, sold, rented, pending

## Project Structure

```
src/
├── common/           # Shared utilities, DTOs, filters
├── config/           # Configuration files
├── modules/          # Feature modules
│   └── property/     # Property module
│       ├── dto/      # Data Transfer Objects
│       ├── entities/ # TypeORM entities
│       ├── property.controller.ts
│       ├── property.service.ts
│       └── property.module.ts
├── app.module.ts     # Root module
└── main.ts           # Application entry point
```

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## License

MIT

