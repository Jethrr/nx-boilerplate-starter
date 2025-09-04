# PromptQuest API Setup Guide

This guide explains how to set up and use the Swagger + OpenAPI integration with TanStack Query in your Nx monorepo.

## 🚀 Quick Start

### 1. Start the Backend
```bash
npm run serve:backend
# or
npx nx serve backend
```

The backend will be available at:
- **API**: http://localhost:3000/api
- **Swagger UI**: http://localhost:3000/api
- **OpenAPI JSON**: http://localhost:3000/api-json

### 2. Generate API Client
```bash
npm run generate:api
```

This generates a typed API client in `apps/web/lib/api-client/` from your backend's OpenAPI spec.

### 3. Start the Frontend
```bash
npm run dev:web
# or
npx nx dev web
```

The frontend will be available at http://localhost:4200

### 4. Run Both Apps Together
```bash
npm run dev:all
```

## 📁 Project Structure

```
promptquest/
├── apps/
│   ├── backend/                 # NestJS API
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
│       │   │   ├── layout.tsx     # App layout with providers
│       │   │   └── page.tsx       # Demo page
│       │   ├── hooks/
│       │   │   └── useUsers.ts    # Example hook
│       │   └── lib/
│       │       └── api-client/    # Generated API client
│       └── package.json
└── package.json                 # Root package with scripts
```

## 🔧 Backend Setup (NestJS)

### Swagger Configuration
The backend is configured with Swagger in `apps/backend/src/main.ts`:

```typescript
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder()
  .setTitle('PromptQuest API')
  .setDescription('API documentation for PromptQuest backend')
  .setVersion('1.0')
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
```

### Example Users Endpoint
A sample users endpoint is available at `/api/users` with proper Swagger decorators.

## 🎨 Frontend Setup (Next.js)

### TanStack Query Setup
The frontend uses TanStack Query for data fetching, configured in `apps/web/src/app/providers.tsx`:

```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
        retry: 1,
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

### Example Hook
The `useUsers` hook demonstrates how to use TanStack Query with the generated API client:

```typescript
import { useQuery } from '@tanstack/react-query';
import { UsersService } from '../lib/api-client';

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => UsersService.usersControllerFindAll(),
  });
}
```

## 🔄 Development Workflow

### 1. Add New Backend Endpoints
1. Create controllers and services in `apps/backend/src/app/`
2. Add Swagger decorators (`@ApiTags`, `@ApiOperation`, `@ApiResponse`)
3. Update `app.module.ts` to include new modules

### 2. Regenerate API Client
After adding new endpoints:
```bash
npm run generate:api
```

### 3. Use Generated Client in Frontend
```typescript
import { useQuery } from '@tanstack/react-query';
import { YourNewService } from '../lib/api-client';

export function useYourNewData() {
  return useQuery({
    queryKey: ['your-new-data'],
    queryFn: () => YourNewService.yourNewEndpoint(),
  });
}
```

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev:all` | Run both backend and frontend |
| `npm run serve:backend` | Run only backend |
| `npm run dev:web` | Run only frontend |
| `npm run generate:api` | Generate API client from OpenAPI spec |
| `npm run build` | Build both apps |
| `npm run build:backend` | Build only backend |
| `npm run build:web` | Build only frontend |

## 🛠️ Dependencies

### Backend
- `@nestjs/swagger` - Swagger integration
- `swagger-ui-express` - Swagger UI

### Frontend
- `@tanstack/react-query` - Data fetching and caching
- `openapi-typescript-codegen` - API client generation

### Root
- `concurrently` - Run multiple commands simultaneously

## 🎯 Key Features

✅ **Type-Safe API Calls** - Generated TypeScript client from OpenAPI spec  
✅ **Auto-Generated Documentation** - Swagger UI at `/api`  
✅ **Caching & Background Updates** - TanStack Query integration  
✅ **Hot Reload** - Both backend and frontend support hot reload  
✅ **Monorepo Structure** - Shared dependencies and scripts  

## 🔍 Testing the Setup

1. Start the backend: `npm run serve:backend`
2. Visit http://localhost:3000/api to see Swagger documentation
3. Visit http://localhost:3000/api-json to see the OpenAPI JSON
4. Generate the client: `npm run generate:api`
5. Start the frontend: `npm run dev:web`
6. Visit http://localhost:4200 to see the demo page

The demo page should display a list of users fetched from the backend API using TanStack Query and the generated API client.

## 🚨 Troubleshooting

### Backend not starting
- Check if port 3000 is available
- Ensure all dependencies are installed: `npm install`

### API client generation fails
- Make sure the backend is running on port 3000
- Check that the OpenAPI JSON is accessible at http://localhost:3000/api-json

### Frontend not connecting to backend
- Verify backend is running on port 3000
- Check browser console for CORS errors
- Ensure the API client was generated after backend changes

### TypeScript errors
- Run `npm run generate:api` after backend changes
- Restart TypeScript server in your IDE
- Check that all dependencies are properly installed
