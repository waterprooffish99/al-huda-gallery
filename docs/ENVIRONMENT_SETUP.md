# Environment Configuration Setup Guide

## Overview

This guide explains how to configure environment variables for the Al Huda Gallery application. The environment configuration system ensures that sensitive credentials are never hardcoded and supports separate development and production environments.

## Quick Start

### 1. Copy the Example File

```bash
cp .env.example .env.local
```

**Important:** `.env.local` is gitignored and will never be committed to version control.

### 2. Fill in Your Values

Open `.env.local` and replace the empty strings with your actual credentials:

```bash
# Example: Fill in your database URL
DATABASE_URL="postgresql://user:password@localhost:5432/alhuda_gallery"

# Example: Add your Cloudinary credentials
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
```

### 3. Start the Application

```bash
npm run dev
```

The application will automatically load configuration from `.env.local`.

## Configuration Structure

### Required Variables (Production)

These variables **must** be set in production:

- `DATABASE_URL` - PostgreSQL connection string
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` - Cloud storage
- `WHATSAPP_ACCESS_TOKEN`, `INSTAGRAM_ACCESS_TOKEN`, `FACEBOOK_PAGE_ACCESS_TOKEN` - Messaging platforms
- `OPENAI_API_KEY` - AI services
- `JWT_SECRET` - Security (generate with: `openssl rand -base64 32`)

### Optional Variables (Development)

These can be left empty during development:

- Email configuration (SMTP settings)
- Analytics (Google Analytics, Sentry)
- Feature flags (disabled by default)

## Environment-Specific Configuration

### Development (.env.local)

```bash
NODE_ENV=development
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DEBUG_MODE=true
LOG_LEVEL=debug
```

### Production

Set these in your hosting platform (Vercel, AWS, etc.):

```bash
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://your-domain.com
DEBUG_MODE=false
LOG_LEVEL=error
```

## Configuration Loader

The application uses a type-safe configuration loader located at:
`src/backend/config/env.ts`

### Features:

1. **Type Safety** - All configuration is strongly typed
2. **Validation** - Required variables are checked at startup
3. **Fail Fast** - Application won't start if critical config is missing
4. **Environment Awareness** - Different requirements for dev vs production

### Usage in Code:

```typescript
import { getConfig } from '@/backend/config/env';

const config = getConfig();

// Access configuration with full type safety
const dbUrl = config.database.url;
const aiModel = config.ai.openai.model;
const isAiChatEnabled = config.features.aiChat;
```

## Security Best Practices

### ✅ DO:

- Keep `.env.local` in `.gitignore` (already configured)
- Use strong, randomly generated secrets
- Rotate credentials regularly
- Use different credentials for dev and production
- Store production secrets in your hosting platform's secure vault

### ❌ DON'T:

- Never commit `.env.local` or any file with real credentials
- Never hardcode API keys in source code
- Never share credentials via email or chat
- Never use production credentials in development

## Getting API Credentials

### Meta Platforms (WhatsApp, Instagram, Facebook)

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app or select existing app
3. Add WhatsApp, Instagram, and Messenger products
4. Copy access tokens from each product's settings

### Cloudinary (Image Storage)

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Go to Dashboard
3. Copy Cloud Name, API Key, and API Secret

### OpenAI (AI Services)

1. Sign up at [OpenAI Platform](https://platform.openai.com/)
2. Go to API Keys section
3. Create a new API key

### Database (PostgreSQL)

**Local Development:**
```bash
# Install PostgreSQL locally or use Docker
docker run -d \
  --name alhuda-postgres \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=alhuda_gallery \
  -p 5432:5432 \
  postgres:15
```

**Production:**
Use managed services like:
- Supabase
- AWS RDS
- Google Cloud SQL
- Heroku Postgres

## Troubleshooting

### Application Won't Start

**Error:** "Missing required environment variable: DATABASE_URL"

**Solution:** Ensure `.env.local` exists and contains the required variable.

### Configuration Not Loading

**Check:**
1. File is named `.env.local` (not `.env` or `.env.development`)
2. File is in the project root directory
3. No syntax errors in the file (no spaces around `=`)
4. Restart the development server after changes

### Production Deployment Issues

**Verify:**
1. All required variables are set in hosting platform
2. `NODE_ENV=production` is set
3. No references to `.env.local` in production (use platform's env vars)

## Feature Flags

Control features without code changes:

```bash
# Enable AI chat feature
NEXT_PUBLIC_ENABLE_AI_CHAT=true

# Enable demand scoring
NEXT_PUBLIC_ENABLE_DEMAND_SCORING=true

# Enable analytics
NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

## Performance Tuning

Adjust these based on your needs:

```bash
# API rate limits (requests per minute)
RATE_LIMIT_API=100
RATE_LIMIT_MESSAGING=30

# Cache durations (seconds)
CACHE_TTL_CATALOG=300    # 5 minutes
CACHE_TTL_IMAGES=3600    # 1 hour

# Database connection pool
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10
```

## Support

For issues or questions:
- Check `.env.example` for the complete list of variables
- Review `src/backend/config/env.ts` for configuration structure
- Ensure all required variables are set for your environment
