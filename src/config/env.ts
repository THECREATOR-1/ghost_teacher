interface EnvConfig {
  firebase: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
  };
  nvidia: {
    apiKey: string;
  };
  openai?: {
    apiKey: string;
  };
  app: {
    name: string;
    tagline: string;
  };
}

function getEnvVar(key: string): string {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(
      `❌ Missing environment variable: ${key}\n` +
      `Please check your .env file and ensure all required variables are set.\n` +
      `Copy .env.example to .env and fill in your real API keys.`
    );
  }
  return value;
}

export const env: EnvConfig = {
  firebase: {
    apiKey: getEnvVar('VITE_FIREBASE_API_KEY'),
    authDomain: getEnvVar('VITE_FIREBASE_AUTH_DOMAIN'),
    projectId: getEnvVar('VITE_FIREBASE_PROJECT_ID'),
    storageBucket: getEnvVar('VITE_FIREBASE_STORAGE_BUCKET'),
    messagingSenderId: getEnvVar('VITE_FIREBASE_MESSAGING_SENDER_ID'),
    appId: getEnvVar('VITE_FIREBASE_APP_ID'),
  },
  nvidia: {
    apiKey: getEnvVar('VITE_NVIDIA_API_KEY'),
  },
  openai: import.meta.env.VITE_OPENAI_API_KEY
    ? { apiKey: import.meta.env.VITE_OPENAI_API_KEY }
    : undefined,
  app: {
    name: import.meta.env.VITE_APP_NAME || 'Ghost Professor',
    tagline: import.meta.env.VITE_APP_TAGLINE || "Learn from the senior whose notes you already trust.",
  },
};

// Helper to check if OpenAI fallback is available
export const hasOpenAIFallback = (): boolean => !!env.openai;
