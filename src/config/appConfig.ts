export const AppConfig = {
  // App Information
  appName: 'Healthcare',
  appVersion: '1.0.0',
  appDescription: 'Your Health, Our Priority',
  
  // API Configuration
  api: {
    baseUrl: 'https://your-api-endpoint.com/api',
    timeout: 10000,
    retryAttempts: 3,
  },

  // Cloudinary Configuration
  cloudinary: {
    cloudName: 'your_cloud_name', // Replace with your actual cloud name
    apiKey: 'your_api_key', // Replace with your actual API key
    apiSecret: 'your_api_secret', // Replace with your actual API secret
    uploadUrl: 'https://api.cloudinary.com/v1_1',
    allowedFileTypes: ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'],
    maxFileSize: 10 * 1024 * 1024, // 10MB
  },
  
  // Authentication
  auth: {
    tokenKey: 'authToken',
    refreshTokenKey: 'refreshToken',
    tokenExpiryKey: 'tokenExpiry',
    demoCredentials: {
      email: 'demo@healthcare.com',
      password: 'password123',
    },
  },
  
  // Animation Timings
  animations: {
    splashDuration: 3000, // 3 seconds
    preLoaderDuration: 3000, // 3 seconds
    formSlideDuration: 1000,
    logoScaleDuration: 800,
    inputFadeDuration: 600,
    buttonScaleDuration: 400,
    tabTransitionDuration: 300,
  },
  
  // Colors
  colors: {
    primary: '#3B82F6',
    secondary: '#4ECDC4',
    accent: '#10B981',
    success: '#059669',
    warning: '#F59E0B',
    error: '#DC2626',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: {
      primary: '#1F2937',
      secondary: '#6B7280',
      tertiary: '#9CA3AF',
      inverse: '#FFFFFF',
    },
    border: '#E5E7EB',
    shadow: '#000000',
  },
  
  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
    xxxl: 40,
  },
  
  // Border Radius
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    round: 50,
  },
  
  // Font Sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 36,
  },
  
  // Font Weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  // Shadows
  shadows: {
    sm: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    lg: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    xl: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
  },
  
  // Feature Flags
  features: {
    enableAnimations: true,
    enableBiometrics: false,
    enablePushNotifications: false,
    enableOfflineMode: false,
    enableAnalytics: false,
  },
  
  // Development
  development: {
    enableLogging: true,
    enableErrorReporting: false,
    enablePerformanceMonitoring: false,
    mockDataEnabled: true,
  },
};

export default AppConfig;
