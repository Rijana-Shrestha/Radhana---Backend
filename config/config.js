import dotenv from "dotenv";

dotenv.config();

const appUrl = process.env.APP_URL || "https://radhana-art.onrender.com";
const frontendUrl =
  process.env.FRONTEND_URL || "https://radhanaenterprises.com.np";

const config = {
  appUrl,
  frontendUrl,
  PORT: process.env.PORT || 5000,
  MONGODB_URL: process.env.MONGODB_URL,
  jwtSecret: process.env.JWT_SECRET,
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  googleClientId: process.env.GOOGLE_CLIENT_ID,
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,

  khalti: {
    apiKey: process.env.KHALTI_API_KEY || "",
    apiUrl: process.env.KHALTI_API_URL || "https://dev.khalti.com/api/v2",
    returnUrl:
      process.env.KHALTI_RETURN_URL || `${frontendUrl}/#/payment/verify`,
  },

  backendUrl: appUrl,

  fonepay: {
    merchantId: process.env.FONEPAY_MERCHANT_ID || "",
    secretKey: process.env.FONEPAY_SECRET_KEY || "",
    pgUrl: process.env.FONEPAY_PG_URL || "https://dev-clientapi.fonepay.com",
    returnUrl:
      process.env.FONEPAY_RETURN_URL ||
      `${frontendUrl}/#/payment/fonepay-verify`,
  },

  fonepayIntent: {
    username: process.env.FONEPAY_INTENT_USERNAME || "",
    password: process.env.FONEPAY_INTENT_PASSWORD || "",
    terminalId: process.env.FONEPAY_INTENT_TERMINAL_ID || "",
    privateKey: process.env.FONEPAY_INTENT_PRIVATE_KEY || "",
    baseUrl:
      process.env.FONEPAY_INTENT_BASE_URL ||
      "https://dev-external-gateway-new.fonepay.com/merchantThirdparty",
    basePath: "/api/merchant/third-party/v2",
  },

  emailApiKey: process.env.EMAIL_API_KEY || "",
  emailFrom: process.env.EMAIL_FROM || "Radhana Art <info@radhana.com.np>",
  adminEmail: process.env.ADMIN_EMAIL || "",
};

export default config;
