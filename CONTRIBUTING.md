# Contributing to Fundación VNE

Thank you for your interest in the public website of Fundación Venezuela Nueva Esperanza.

This repository is public for reference. The source code, designs, and original materials are proprietary. Contributions are welcome only with prior written authorization from the rights holder.

## Development setup

1. Clone the repository.
2. Use Node 24 and npm 11.9.0.
3. Install dependencies: `npm ci --include=dev`
4. Copy `.env.example` to `.env.local` and fill required values (never commit secrets).
5. Start the development server: `npm run dev`

## Checks before submitting changes

```bash
npm run check
npm run build
```

For browser tests:

```bash
npm run test:e2e
```

## Code style

- TypeScript with strict checking.
- Prettier for formatting (`npm run format`).
- ESLint (`npm run lint`).
- Prefer existing patterns in `src/lib` and `src/components`.

## Pull requests

- Open a pull request against `main`.
- Include a clear description of the change and why it is needed.
- Ensure CI passes.
- Do not include secrets, personal data, or production credentials.

## Security

Do not open public issues for vulnerabilities. Report them privately to **soporte@foundationvne.com** as described in [SECURITY.md](SECURITY.md).

## Questions

Institutional contact: info@foundationvne.com
Technical support: soporte@foundationvne.com
