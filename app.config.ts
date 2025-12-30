export default {
  expo: {
    name: 'mobile-buy-now',
    slug: 'mobile-buy-now',
    version: "1.1.0",
    runtimeVersion: "1.1.0",
    orientation: "portrait",
    icon: "./assets/images/icon.png",
    scheme: "buynow",
    userInterfaceStyle: "automatic",
    platforms: ["android", "ios"],
    
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.lailtonnx.mobilebuynow",
      bridgelessEnabled: false,
      newArchEnabled: false, 
    },
    
    android: {
      package: "com.lailtonnx.mobilebuynow",
      adaptiveIcon: {
        backgroundColor: "#E6F4FE",
        foregroundImage: "./assets/images/android-icon-foreground.png",
        backgroundImage: "./assets/images/android-icon-background.png",
        monochromeImage: "./assets/images/android-icon-monochrome.png"
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
      bridgelessEnabled: false,
      newArchEnabled: false, 
    },
    
    web: {
      output: "static",
      favicon: "./assets/images/favicon.png"
    },
    
    updates: {
      url: "https://u.expo.dev/bf570393-7d33-47b7-8193-aa749ad014d2"
    },
    
    extra: {
      eas: {
        projectId: "bf570393-7d33-47b7-8193-aa749ad014d2"
      },
      EXPO_PUBLIC_OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
      EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET: process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
      EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME: process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME,
    },
    
    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 200,
          "resizeMode": "contain",
          "backgroundColor": "#ffffff",
          "dark": {
            backgroundColor: "#000000"
          }
        }
      ]
    ],
    
    experiments: {
      typedRoutes: true,
      reactCompiler: false
    }
  },
};