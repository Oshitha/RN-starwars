import { ConfigContext, ExpoConfig } from 'expo/config';

try {
  const dotenv = require('dotenv');
  const fs = require('fs');
  const path = require('path');

  const rootPath = process.cwd();

  const baseEnvPath = path.resolve(rootPath, '.env');
  if (fs.existsSync(baseEnvPath)) {
    dotenv.config({ path: baseEnvPath });
  }

  const appVariant = process.env.APP_VARIANT || 'development';
  const envFile = `.env.${appVariant}`;
  const envPath = path.resolve(rootPath, envFile);

  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath, override: true });
  }
} catch (error) {
  console.error('Error loading environment variables:');
}

const APP_VARIANT = process.env.APP_VARIANT || 'development';

const getUniqueIdentifier = () => {
  switch (APP_VARIANT) {
    case 'development':
      return 'com.starwars.os.dev';
    case 'qa':
      return 'com.starwars.os.qa';
    case 'staging':
      return 'com.starwars.os.staging';
    case 'production':
      return 'com.starwars.os.starwars';
    default:
      return 'com.starwars.os.dev';
  }
};

const getAppName = () => {
  switch (APP_VARIANT) {
    case 'development':
      return 'Starwars (Dev)';
    case 'qa':
      return 'Starwars (QA)';
    case 'staging':
      return 'Starwars (Staging)';
    case 'production':
      return 'Starwars';
    default:
      return 'Starwars (Dev)';
  }
};


export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  "name": getAppName(),
  "slug": "StarWars",
  "version": "1.0.0",
  "orientation": "portrait",
  "icon": "./assets/images/icon.png",
  "scheme": "starwars",
  "userInterfaceStyle": "automatic",
  "newArchEnabled": true,
  "ios": {
    "supportsTablet": true,
    "bundleIdentifier": getUniqueIdentifier()
  },
  "android": {
    "adaptiveIcon": {
      "backgroundColor": "#E6F4FE",
      "foregroundImage": "./assets/images/android-icon-foreground.png",
      "backgroundImage": "./assets/images/android-icon-background.png",
      "monochromeImage": "./assets/images/android-icon-monochrome.png"
    },
    "edgeToEdgeEnabled": true,
    "predictiveBackGestureEnabled": false,
    "package": getUniqueIdentifier(),
  },
  "web": {
    "output": "static",
    "favicon": "./assets/images/favicon.png"
  },
  "plugins": [
    "expo-router",
    [
      "expo-splash-screen",
      {
        "image": "./assets/images/splash-icon.png",
        "imageWidth": 200,
        "resizeMode": "contain",
        "backgroundColor": "#ffffff",
        "dark": {
          "backgroundColor": "#000000"
        }
      }
    ]
  ],
  "experiments": {
    "typedRoutes": true,
    "reactCompiler": true
  },
  "extra": {
    "router": {},
    "eas": {
      "projectId": "775b0ae3-75a6-4028-8297-e20f51e8b0be"
    },
    "apiUrl": process.env.EXPO_PUBLIC_API_URL
  },
  "owner": "oshitha"
});


