declare namespace NodeJS {
  interface ProcessEnv {
    PORT?: string;
    FRONTEND_URL?: string;
    AUTH_SERVICE?: string;
    FILE_SERVICE?: string;
    PROJECT_SERVICE?: string;
    MONGODB_URI?: string;
    REDIS_URL?: string;
    FIREBASE_PRIVATE_KEY?: string;
    FIREBASE_CLIENT_EMAIL?: string;
    FIREBASE_PROJECT_ID?: string;
  }
}


