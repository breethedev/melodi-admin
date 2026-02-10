<p align="center">
  <a href="https://www.medusajs.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/59018053/229103275-b5e482bb-4601-46e6-8142-244f531cebdb.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://user-images.githubusercontent.com/59018053/229103726-e5b529a3-9b3f-4970-8a1f-c6af37f087bf.svg">
    <img alt="Medusa logo" src="https://user-images.githubusercontent.com/59018053/229103726-e5b529a3-9b3f-4970-8a1f-c6af37f087bf.svg">
    </picture>
  </a>
</p>
<h1 align="center">
  Melodi Admin Backend
</h1>

<h4 align="center">
  <a href="https://docs.medusajs.com">Medusa Documentation</a> |
  <a href="../melodi">Frontend Repository</a>
</h4>

<p align="center">
  E-commerce backend and admin API for the Melodi music platform
</p>

## About Melodi Admin

This is the backend API and admin system for the Melodi music platform. Built with [Medusa.js](https://medusajs.com), it provides:

- **Marketplace Module**: Custom marketplace functionality for music products and services
- **E-commerce API**: Product catalog, cart, checkout, and order management
- **Admin Dashboard**: Content management and analytics interface
- **User Management**: Authentication, profiles, and subscription handling
- **Payment Processing**: Secure transaction handling and billing

## Features

- 🎵 **Music Marketplace**: Specialized commerce modules for digital music products
- 🛒 **E-commerce Core**: Full-featured shopping cart and checkout experience
- 👥 **User Management**: Authentication and profile management
- 📊 **Admin Dashboard**: Comprehensive backend management interface
- 🔧 **API-First**: RESTful APIs for seamless frontend integration
- 🔒 **Secure**: Built-in authentication and authorization

## Tech Stack

- **Framework**: Medusa.js v2.13+
- **Database**: PostgreSQL (production) / SQLite (development)
- **Runtime**: Node.js 20+
- **Language**: TypeScript
- **Testing**: Jest with integration test suites

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL (for production)
- yarn or npm

### Installation

```bash
cd melodi-admin
yarn install
```

### Development

```bash
# Start development server
yarn dev

# Seed database with sample data
yarn seed

# Run tests
yarn test:unit
yarn test:integration:http
```

### Production

```bash
# Build the application
yarn build

# Start production server
yarn start
```

## Project Structure

```
src/
├── admin/           # Admin dashboard customizations
├── api/             # API route definitions
│   ├── admin/       # Admin API endpoints
│   ├── store/       # Storefront API endpoints
│   └── vendors/     # Vendor-specific endpoints
├── jobs/            # Background job definitions
├── links/           # Data model relationships
├── modules/         # Custom business logic
│   └── marketplace/ # Music marketplace functionality
├── scripts/         # Utility scripts and seeders
├── subscribers/     # Event handlers
└── workflows/       # Business process flows
```

## API Endpoints

The backend provides several API groups:

- **Store API** (`/store/*`): Customer-facing e-commerce endpoints
- **Admin API** (`/admin/*`): Management and analytics endpoints
- **Vendor API** (`/vendors/*`): Marketplace vendor management

## Environment Configuration

Copy `.env.template` to `.env` and configure:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/melodi_admin
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret
STORE_CORS=http://localhost:3000
ADMIN_CORS=http://localhost:9000
AUTH_CORS=http://localhost:3000
```

## Development Resources

### Medusa.js Documentation

- [Medusa v2 Documentation](https://docs.medusajs.com/learn/introduction) - Framework fundamentals
- [Commerce Modules](https://docs.medusajs.com/learn/fundamentals/modules/commerce-modules) - Core e-commerce functionality
- [Custom Modules](https://docs.medusajs.com/learn/customization/modules) - Building custom business logic
- [Admin Development](https://docs.medusajs.com/learn/administration) - Admin dashboard customization

### Related Repositories

- [Melodi Frontend](../melodi) - Main music platform and marketing site

### Support

For Medusa-specific issues, visit:

- [Medusa GitHub Discussions](https://github.com/medusajs/medusa/discussions)
- [Medusa Discord Community](https://discord.com/invite/medusajs)
