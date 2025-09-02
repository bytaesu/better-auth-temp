import { openAPI } from "better-auth/plugins";
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  appName: "better-auth-temp",
  baseURL: "http://localhost:8787",
  basePath: "/api",
  onAPIError: {
    errorURL: "/custom-error",
  },
  plugins: [openAPI()],
});
