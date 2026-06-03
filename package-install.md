# Package install commands

Run from:

```txt
G:\Developments\36_Cardflow
```

Install runtime dependencies:

```bash
npm install @prisma/client qrcode
```

Install dev dependencies:

```bash
npm install -D prisma @types/qrcode
```

Add scripts to `package.json` if missing:

```json
{
  "scripts": {
    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio"
  }
}
```

Make sure `tsconfig.json` has this path alias because the files use `@/` imports:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```
