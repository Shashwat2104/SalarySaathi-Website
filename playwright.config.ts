import { defineConfig } from "@playwright/test";

const start = (port: number) => `node node_modules/next/dist/bin/next start -p ${port}`;
const contactEnv = { CONTACT_FROM_EMAIL: "website@example.com", CONTACT_TO_EMAIL: "owner@example.com" };

export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  timeout: 60_000,
  reporter: "list",
  use: { baseURL: "http://localhost:3100", channel: "chrome", trace: "retain-on-failure" },
  // Run "next build" first. Both servers use the same build.
  webServer: [
    {
      command: start(3100),
      url: "http://localhost:3100",
      reuseExistingServer: true,
      // contact.spec.ts runs the mock mail server on port 4010.
      env: { ...contactEnv, RESEND_API_KEY: "test", RESEND_API_URL: "http://127.0.0.1:4010/emails" },
    },
    {
      command: start(3101),
      url: "http://localhost:3101",
      reuseExistingServer: true,
      // An empty value also stops .env.local from setting the key.
      env: { ...contactEnv, RESEND_API_KEY: "" },
    },
  ],
});
