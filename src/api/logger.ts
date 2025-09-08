import { Log as externalLog } from '../Logging Middleware/logger.js';

const token = process.env.REACT_APP_AUTH_TOKEN;

type FrontendPackage = "api" | "component" | "hook" | "page" | "state" | "style" | "auth" | "config" | "middleware" | "utils";

export const logger = {
  info: (pkg: FrontendPackage, message: string) => 
    externalLog(token, 'frontend', 'info', pkg, message),
  warn: (pkg: FrontendPackage, message: string) => 
    externalLog(token, 'frontend', 'warn', pkg, message),
  error: (pkg: FrontendPackage, message: string) => 
    externalLog(token, 'frontend', 'error', pkg, message),
};