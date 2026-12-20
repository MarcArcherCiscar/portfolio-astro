import { defineConfig } from "cf/config";

// marcarcher.dev is served as an assets-only Worker. Deploy with `npm run deploy`
// (astro build + cf deploy ./dist). www.marcarcher.dev 301s to the apex through
// a zone redirect rule; marcarcherciscar.com 301s here from Netlify (netlify.toml).
export default defineConfig({
	worker: {
		name: "marcarcher-dev",
		domains: ["marcarcher.dev"],
		compatibilityDate: "2026-12-01",
		assets: {
			htmlHandling: "auto-trailing-slash",
			notFoundHandling: "404-page",
		},
	},
});
