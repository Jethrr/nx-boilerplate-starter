# Full Stack Starter Kit

<div align="center">
  <img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="60" alt="Nx Logo">
  <h3>🚀 Full-Stack TypeScript Monorepo with NestJS + Next.js</h3>
  <p>A production-ready starter kit with Swagger API documentation, TanStack Query, and auto-generated type-safe API clients.</p>
</div>

## ✨ Features

- **🏗️ Nx Monorepo** - Scalable workspace with shared dependencies
- **🔧 NestJS Backend** - TypeScript API with Swagger documentation
- **⚛️ Next.js Frontend** - React with App Router and Tailwind CSS
- **📚 Auto-Generated API Client** - Type-safe API calls from OpenAPI spec
- **🔄 TanStack Query** - Powerful data fetching and caching
- **📖 Interactive API Docs** - Swagger UI for backend documentation
- **🎨 Modern UI** - Beautiful, responsive design with Tailwind CSS
- **⚡ Hot Reload** - Fast development with both backend and frontend
- **🔒 Type Safety** - End-to-end TypeScript with generated types

## 🚀 Quick Start

### Prerequisites
Check .nvrcm file for node version and use NVM
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd promptquest
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development servers**
   ```bash
   # Run both backend and frontend
   npm run dev:all
   
   # Or run them separately
   npm run serve:backend  # Backend on http://localhost:3000
   npm run dev:web        # Frontend on http://localhost:4200
   ```

4. **Generate API client** (after backend is running)
   ```bash
   npm run generate:api
   ```

## 📁 Project Structure

```
promptquest/
├── apps/
│   ├── backend/                 # NestJS API Server
│   │   ├── src/
│   │   │   ├── main.ts         # Swagger configuration
│   │   │   └── app/
│   │   │       ├── users/      # Example users module
│   │   │       └── app.module.ts
│   │   └── package.json
│   └── web/                    # Next.js Frontend
│       ├── src/
│       │   ├── app/
│       │   │   ├── providers.tsx  # TanStack Query setup
│       │   │   ├── layout.tsx     # App layout
│       │   │   └── page.tsx       # Demo page
│       │   ├── hooks/
│       │   │   └── useUsers.ts    # Example API hook
│       │   └── lib/
│       │       └── api-client/    # Generated API client
│       └── package.json
├── packages/                   # Shared libraries
├── package.json               # Root package with scripts
└── README.md
```

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev:all` | 🚀 Run both backend and frontend simultaneously |
| `npm run serve:backend` | 🔧 Start NestJS backend server |
| `npm run dev:web` | ⚛️ Start Next.js frontend development server |
| `npm run generate:api` | 📦 Generate TypeScript API client from OpenAPI spec |
| `npm run build` | 🏗️ Build both applications |
| `npm run build:backend` | 🔧 Build only backend |
| `npm run build:web` | ⚛️ Build only frontend |

## 🔧 Backend (NestJS)

### Features
- **Swagger Documentation** - Interactive API docs at `/api`
- **OpenAPI JSON** - Available at `/api-json` for client generation
- **TypeScript** - Full type safety
- **Modular Architecture** - Easy to extend with new modules

### Adding New Endpoints

1. **Create a new module**
   ```bash
   npx nx g @nx/nest:module feature-name
   npx nx g @nx/nest:controller feature-name
   npx nx g @nx/nest:service feature-name
   ```

2. **Add Swagger decorators**
   ```typescript
   @ApiTags('feature')
   @Controller('feature')
   export class FeatureController {
     @Get()
     @ApiOperation({ summary: 'Get feature data' })
     @ApiResponse({ status: 200, description: 'Returns feature data' })
     findAll() {
       return this.featureService.findAll();
     }
   }
   ```

3. **Update app.module.ts**
   ```typescript
   @Module({
     imports: [],
     controllers: [AppController, FeatureController],
     providers: [AppService, FeatureService],
   })
   export class AppModule {}
   ```

## ⚛️ Frontend (Next.js)

### Features
- **App Router** - Latest Next.js routing system
- **TanStack Query** - Powerful data fetching and caching
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Full type safety with generated API types

### Using the Generated API Client

1. **Generate the client** (after backend changes)
   ```bash
   npm run generate:api
   ```

2. **Create a custom hook**
   ```typescript
   import { useQuery } from '@tanstack/react-query';
   import { YourService } from '../lib/api-client';

   export function useYourData() {
     return useQuery({
       queryKey: ['your-data'],
       queryFn: () => YourService.yourEndpoint(),
     });
   }
   ```

3. **Use in components**
   ```typescript
   'use client';
   import { useYourData } from '../hooks/useYourData';

   export default function YourComponent() {
     const { data, isLoading, error } = useYourData();
     
     if (isLoading) return <div>Loading...</div>;
     if (error) return <div>Error: {error.message}</div>;
     
     return <div>{JSON.stringify(data)}</div>;
   }
   ```

## 🔄 Development Workflow

### 1. Backend Development
```bash
# Start backend
npm run serve:backend

# Visit Swagger docs
open http://localhost:3000/api

# Check OpenAPI JSON
open http://localhost:3000/api-json
```

### 2. Frontend Development
```bash
# Generate API client
npm run generate:api

# Start frontend
npm run dev:web

# Visit frontend
open http://localhost:4200
```

### 3. Full-Stack Development
```bash
# Run everything
npm run dev:all
```

## 📦 Dependencies

### Backend
- `@nestjs/core` - NestJS framework
- `@nestjs/swagger` - Swagger integration
- `swagger-ui-express` - Swagger UI

### Frontend
- `next` - React framework
- `@tanstack/react-query` - Data fetching
- `tailwindcss` - CSS framework

### Development
- `openapi-typescript-codegen` - API client generation
- `concurrently` - Run multiple commands
- `nx` - Monorepo tooling

## 🌐 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api` | GET | Swagger UI documentation |
| `/api-json` | GET | OpenAPI JSON specification |
| `/api/users` | GET | Get all users |
| `/api` | GET | Welcome message |

## 🚀 Deployment

### Backend Deployment
```bash
# Build backend
npm run build:backend

# The built files will be in apps/backend/dist/
```

### Frontend Deployment
```bash
# Build frontend
npm run build:web

# The built files will be in apps/web/.next/
```

### Environment Variables
Create `.env.local` files as needed:
```bash
# Backend
PORT=3000
NODE_ENV=development

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Nx](https://nx.dev) - Monorepo tooling
- [NestJS](https://nestjs.com) - Backend framework
- [Next.js](https://nextjs.org) - Frontend framework
- [TanStack Query](https://tanstack.com/query) - Data fetching
- [Tailwind CSS](https://tailwindcss.com) - CSS framework

## 📞 Support

If you have any questions or need help, please:

1. Check the [API Setup Guide](API_SETUP.md)
2. Open an issue on GitHub
3. Contact the maintainers

---

<div align="center">
  <p>Made with ❤️ using Nx, NestJS, and Next.js</p>
  <p>
    <a href="https://nx.dev">Nx</a> •
    <a href="https://nestjs.com">NestJS</a> •
    <a href="https://nextjs.org">Next.js</a> •
    <a href="https://tanstack.com/query">TanStack Query</a>
  </p>
</div>
