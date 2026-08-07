# Accelerate Agency

Responsive French landing page implemented from the approved Accelerate Agency Figma frame.

## Development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The contact form validates every field in the browser and opens an encoded email draft addressed to `younes.kadiri@accelerate-agency.fr`. No backend is required.

The Three.js hero enhancement is loaded as a separate lazy chunk and respects `prefers-reduced-motion`. All production design assets are stored locally in `public/assets`.

The supplied design-export ZIP has been audited against the implementation. See `docs/archive-audit.md` for the include and exclude decisions.

## Licensed fonts

The repository currently uses the approved system fallback. See `public/FONTS.md` for the two licensed Report School files still required for final font matching.
