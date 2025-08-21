import dotenv from 'dotenv';
dotenv.config();
export const env = {
    port: Number(process.env.PORT || 3000),
    jwtSecret: process.env.JWT_SECRET || 'change-me-in-prod',
    openAiApiKey: process.env.OPENAI_API_KEY || '',
    nodeEnv: process.env.NODE_ENV || 'development',
    clientOrigin: process.env.CLIENT_ORIGIN || '*',
};
export const isProduction = env.nodeEnv === 'production';
//# sourceMappingURL=env.js.map