/**
 * Centralized mapping for all generated static assets.
 * This ensures consistent asset paths across the application and provides
 * a single source of truth for all generated imagery.
 */

const ASSET_BASE = '/assets/generated';

export const generatedAssets = {
  // Logo
  logo: `${ASSET_BASE}/velrastreams-logo-transparent.dim_200x200.png`,
  
  // Service Icons (200x200)
  serviceIcons: {
    ai: `${ASSET_BASE}/ai-services-icon.dim_200x200.jpg`,
    dataEngineering: `${ASSET_BASE}/data-engineering-icon.dim_200x200.jpg`,
    development: `${ASSET_BASE}/development-icon.dim_200x200.jpg`,
    businessAnalyst: `${ASSET_BASE}/business-analyst-icon.dim_200x200.jpg`,
  },
  
  // Service Detail Images (1200x800)
  serviceDetails: {
    ai: `${ASSET_BASE}/services-ai.dim_1200x800.jpg`,
    dataEngineering: `${ASSET_BASE}/services-data-engineering.dim_1200x800.jpg`,
    development: `${ASSET_BASE}/services-development.dim_1200x800.jpg`,
    businessAnalyst: `${ASSET_BASE}/services-business-analyst.dim_1200x800.jpg`,
  },
  
  // Hero & Background Images
  hero: {
    techBackground: `${ASSET_BASE}/hero-tech-background.dim_1920x1080.jpg`,
  },
  
  // Team Photos (400x400)
  team: {
    najeebTareen: `${ASSET_BASE}/najeeb-tareen-ceo.dim_400x400.jpg`,
    muhammadAbrar: `${ASSET_BASE}/muhammad-abrar-cto.dim_400x400.jpg`,
  },
} as const;
