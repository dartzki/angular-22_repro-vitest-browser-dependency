import {defineConfig} from "vitest/config";

export default defineConfig({
  plugins: [],
  resolve: {
    // uncomment to fix test run
    //mainFields: ["browser", "es2020", "module", "main"],
  },
});
