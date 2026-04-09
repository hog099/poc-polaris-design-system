# Polaris Design System

Monorepo containing UI components, icon library and design tokens.
Yellow & black palette. Zero runtime dependencies. Built with React + TypeScript.

![ Polaris Design System](.github/polaris-image.png)

[![Polaris-DS / Getting Started - Docs ⋅ Storybook](https://img.shields.io/badge/Storybook-Polaris--DS-ffeb3b?style=for-the-badge&logo=storybook&logoColor=0a0a0a)](https://poc-polaris-design-system-docs.vercel.app/?path=/docs/polaris-ds-getting-started--docs)

## Packages

| Package | Description |
|---------|-------------|
| `@polarisds/components` | React UI components — Text, Button, Card |
| `@polarisds/icons` | SVG icon library (58 icons), auto-generated from `icons.ts` |
| `@polarisds/tokens` | Design tokens — colors, spacing, typography, breakpoints |

## Apps

| App | Description |
|-----|-------------|
| `docs` | Storybook — interactive component and icon preview |

## Getting Started

```bash
# Install dependencies
npm install

# Build all packages
npm run build

# Start Storybook
npm run storybook
```

## Stack

- Turborepo — task orchestration
- npm workspaces — monorepo management
- tsup — TypeScript bundler (ESM + CJS + types)
- Storybook 8 + Vite — component preview
- Boldonse + Inter — typography

## Deploy on Vercel

The Storybook (`apps/docs`) can be deployed to Vercel as a static site.

### 1. Import the repository

Go to [vercel.com/new](https://vercel.com/new), import your Git repository and select it.

### 2. Configure the project

In the Vercel project settings, set the following:

| Setting | Value |
|---------|-------|
| Framework Preset | `Other` |
| Root Directory | `apps/docs` |
| Build Command | `cd ../.. && npm run build` |
| Output Directory | `storybook-static` |
| Install Command | `cd ../.. && npm install` |

> The `cd ../..` is required because Vercel runs commands from the Root Directory, but `npm install` and `turbo build` must run from the monorepo root.

### 3. Environment variables

No environment variables are required for a basic Storybook deploy.

### 4. Deploy

Click **Deploy**. Vercel will install dependencies from the monorepo root, build all packages in topological order via Turborepo, then build the Storybook static output.

### Automatic deploys

Every push to your main branch will trigger a new deploy. Pull request previews are also created automatically.

### Manual deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# From the monorepo root
vercel --cwd apps/docs
```
