/**
 * Environment Configuration Loader
 *
 * This module loads and validates environment variables for the Al Huda Gallery application.
 * It ensures that all required configuration is present before the application starts.
 *
 * Why we need this:
 * - Centralized configuration management
 * - Type-safe access to environment variables
 * - Early validation (fail fast if config is missing)
 * - Clear separation between development and production settings
 */

// Define the structure of our configuration
export interface AppConfig {
  // Application settings
  nodeEnv: 'development' | 'production' | 'test';
  siteUrl: string;
  appName: string;

  // Database
  database: {
    url: string;
    readReplicaUrl?: string;
    poolMin: number;
    poolMax: number;
  };

  // Cloud storage
  cloudinary: {
    cloudName: string;
    apiKey: string;
    apiSecret: string;
    uploadPreset?: string;
    folder: string;
  };

  // Meta platforms (WhatsApp, Instagram, Facebook)
  meta: {
    whatsapp: {
      phoneNumberId: string;
      accessToken: string;
      businessAccountId: string;
      webhookVerifyToken: string;
    };
    instagram: {
      businessAccountId: string;
      accessToken: string;
    };
    facebook: {
      pageId: string;
      pageAccessToken: string;
      appId: string;
      appSecret: string;
    };
    webhookVerifyToken: string;
    appSecret: string;
  };

  // AI services
  ai: {
    openai: {
      apiKey: string;
      model: string;
      maxTokens: number;
    };
    anthropic?: {
      apiKey: string;
    };
  };

  // Internationalization
  i18n: {
    defaultLocale: string;
    supportedLocales: string[];
  };

  // Security
  security: {
    jwtSecret: string;
    corsAllowedOrigins: string[];
  };

  // Optional features
  email?: {
    smtpHost: string;
    smtpPort: number;
    smtpUser: string;
    smtpPassword: string;
    fromEmail: string;
  };

  analytics?: {
    gaId: string;
    sentryDsn: string;
  };

  // Feature flags
  features: {
    aiChat: boolean;
    demandScoring: boolean;
    analytics: boolean;
  };

  // Performance settings
  performance: {
    rateLimitApi: number;
    rateLimitMessaging: number;
    cacheTtlCatalog: number;
    cacheTtlImages: number;
  };

  // Debugging
  debug: {
    enabled: boolean;
    logLevel: 'error' | 'warn' | 'info' | 'debug';
    logApiRequests: boolean;
  };
}

/**
 * Helper function to get an environment variable
 * Throws an error if the variable is required but not set
 */
function getEnvVar(key: string, required: boolean = false, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;

  if (required && !value) {
    throw new Error(
      `Missing required environment variable: ${key}\n` +
      `Please check your .env.local file or environment configuration.\n` +
      `See .env.example for reference.`
    );
  }

  return value || '';
}

/**
 * Helper function to parse boolean environment variables
 */
function parseBool(value: string, defaultValue: boolean = false): boolean {
  if (!value) return defaultValue;
  return value.toLowerCase() === 'true' || value === '1';
}

/**
 * Helper function to parse integer environment variables
 */
function parseInt(value: string, defaultValue: number): number {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? defaultValue : parsed;
}

/**
 * Load and validate environment configuration
 * This function is called once when the application starts
 */
export function loadConfig(): AppConfig {
  // Determine environment
  const nodeEnv = (process.env.NODE_ENV || 'development') as AppConfig['nodeEnv'];

  // In development, we allow missing optional variables
  // In production, we require all critical variables
  const isProduction = nodeEnv === 'production';

  try {
    const config: AppConfig = {
      // Application settings
      nodeEnv,
      siteUrl: getEnvVar('NEXT_PUBLIC_SITE_URL', false, 'http://localhost:3000'),
      appName: getEnvVar('NEXT_PUBLIC_APP_NAME', false, 'Al Huda Gallery'),

      // Database (required in production, optional in development)
      database: {
        url: getEnvVar('DATABASE_URL', isProduction),
        readReplicaUrl: getEnvVar('DATABASE_READ_REPLICA_URL'),
        poolMin: parseInt(getEnvVar('DATABASE_POOL_MIN', false, '2'), 2),
        poolMax: parseInt(getEnvVar('DATABASE_POOL_MAX', false, '10'), 10),
      },

      // Cloud storage (required in production)
      cloudinary: {
        cloudName: getEnvVar('CLOUDINARY_CLOUD_NAME', isProduction),
        apiKey: getEnvVar('CLOUDINARY_API_KEY', isProduction),
        apiSecret: getEnvVar('CLOUDINARY_API_SECRET', isProduction),
        uploadPreset: getEnvVar('CLOUDINARY_UPLOAD_PRESET'),
        folder: getEnvVar('CLOUDINARY_FOLDER', false, 'alhuda-gallery'),
      },

      // Meta platforms (required in production)
      meta: {
        whatsapp: {
          phoneNumberId: getEnvVar('WHATSAPP_PHONE_NUMBER_ID', isProduction),
          accessToken: getEnvVar('WHATSAPP_ACCESS_TOKEN', isProduction),
          businessAccountId: getEnvVar('WHATSAPP_BUSINESS_ACCOUNT_ID', isProduction),
          webhookVerifyToken: getEnvVar('WHATSAPP_WEBHOOK_VERIFY_TOKEN', isProduction),
        },
        instagram: {
          businessAccountId: getEnvVar('INSTAGRAM_BUSINESS_ACCOUNT_ID', isProduction),
          accessToken: getEnvVar('INSTAGRAM_ACCESS_TOKEN', isProduction),
        },
        facebook: {
          pageId: getEnvVar('FACEBOOK_PAGE_ID', isProduction),
          pageAccessToken: getEnvVar('FACEBOOK_PAGE_ACCESS_TOKEN', isProduction),
          appId: getEnvVar('FACEBOOK_APP_ID', isProduction),
          appSecret: getEnvVar('FACEBOOK_APP_SECRET', isProduction),
        },
        webhookVerifyToken: getEnvVar('META_WEBHOOK_VERIFY_TOKEN', isProduction),
        appSecret: getEnvVar('META_APP_SECRET', isProduction),
      },

      // AI services (required in production)
      ai: {
        openai: {
          apiKey: getEnvVar('OPENAI_API_KEY', isProduction),
          model: getEnvVar('OPENAI_MODEL', false, 'gpt-4'),
          maxTokens: parseInt(getEnvVar('OPENAI_MAX_TOKENS', false, '1000'), 1000),
        },
        anthropic: getEnvVar('ANTHROPIC_API_KEY') ? {
          apiKey: getEnvVar('ANTHROPIC_API_KEY', false),
        } : undefined,
      },

      // Internationalization
      i18n: {
        defaultLocale: getEnvVar('NEXT_PUBLIC_DEFAULT_LOCALE', false, 'en'),
        supportedLocales: getEnvVar('NEXT_PUBLIC_SUPPORTED_LOCALES', false, 'en,ur,ar,fa').split(','),
      },

      // Security (required in production)
      security: {
        jwtSecret: getEnvVar('JWT_SECRET', isProduction),
        corsAllowedOrigins: getEnvVar('CORS_ALLOWED_ORIGINS', false, 'http://localhost:3000').split(','),
      },

      // Optional email configuration
      email: getEnvVar('SMTP_HOST') ? {
        smtpHost: getEnvVar('SMTP_HOST', false),
        smtpPort: parseInt(getEnvVar('SMTP_PORT', false, '587'), 587),
        smtpUser: getEnvVar('SMTP_USER', false),
        smtpPassword: getEnvVar('SMTP_PASSWORD', false),
        fromEmail: getEnvVar('SMTP_FROM_EMAIL', false, 'noreply@alhudagallery.com'),
      } : undefined,

      // Optional analytics
      analytics: getEnvVar('NEXT_PUBLIC_GA_MEASUREMENT_ID') || getEnvVar('SENTRY_DSN') ? {
        gaId: getEnvVar('NEXT_PUBLIC_GA_MEASUREMENT_ID', false),
        sentryDsn: getEnvVar('SENTRY_DSN', false),
      } : undefined,

      // Feature flags
      features: {
        aiChat: parseBool(getEnvVar('NEXT_PUBLIC_ENABLE_AI_CHAT', false, 'false')),
        demandScoring: parseBool(getEnvVar('NEXT_PUBLIC_ENABLE_DEMAND_SCORING', false, 'false')),
        analytics: parseBool(getEnvVar('NEXT_PUBLIC_ENABLE_ANALYTICS', false, 'false')),
      },

      // Performance settings
      performance: {
        rateLimitApi: parseInt(getEnvVar('RATE_LIMIT_API', false, '100'), 100),
        rateLimitMessaging: parseInt(getEnvVar('RATE_LIMIT_MESSAGING', false, '30'), 30),
        cacheTtlCatalog: parseInt(getEnvVar('CACHE_TTL_CATALOG', false, '300'), 300),
        cacheTtlImages: parseInt(getEnvVar('CACHE_TTL_IMAGES', false, '3600'), 3600),
      },

      // Debugging
      debug: {
        enabled: parseBool(getEnvVar('DEBUG_MODE', false, 'false')),
        logLevel: (getEnvVar('LOG_LEVEL', false, 'info') as AppConfig['debug']['logLevel']),
        logApiRequests: parseBool(getEnvVar('LOG_API_REQUESTS', false, 'false')),
      },
    };

    // Log configuration summary (without sensitive data)
    if (config.debug.enabled) {
      console.log('✅ Configuration loaded successfully');
      console.log(`   Environment: ${config.nodeEnv}`);
      console.log(`   Site URL: ${config.siteUrl}`);
      console.log(`   Database: ${config.database.url ? '✓ configured' : '✗ not configured'}`);
      console.log(`   Cloudinary: ${config.cloudinary.cloudName ? '✓ configured' : '✗ not configured'}`);
      console.log(`   AI Services: ${config.ai.openai.apiKey ? '✓ configured' : '✗ not configured'}`);
      console.log(`   Features: AI Chat=${config.features.aiChat}, Demand Scoring=${config.features.demandScoring}`);
    }

    return config;
  } catch (error) {
    console.error('❌ Failed to load configuration:');
    console.error(error instanceof Error ? error.message : error);
    console.error('\nPlease ensure all required environment variables are set.');
    console.error('See .env.example for a complete list of required variables.\n');

    // In production, we should fail fast
    if (isProduction) {
      process.exit(1);
    }

    throw error;
  }
}

// Singleton instance of the configuration
let configInstance: AppConfig | null = null;

/**
 * Get the application configuration
 * This function returns a cached instance of the configuration
 */
export function getConfig(): AppConfig {
  if (!configInstance) {
    configInstance = loadConfig();
  }
  return configInstance;
}

/**
 * Reset the configuration (useful for testing)
 */
export function resetConfig(): void {
  configInstance = null;
}
