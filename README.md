![CI](https://github.com/omitsu-dev/ogp-generator/actions/workflows/ci.yml/badge.svg)

# ogp-generator

Dynamic OGP (Open Graph Protocol) image generation API with `@vercel/og`. Runs on Edge Runtime for fast, globally distributed image generation.

Built from the OGP system powering [32blog.com](https://32blog.com) (120+ articles with auto-generated social images).

## Features

- **3 templates** — Default, Blog Post, Social with gradient backgrounds
- **Edge Runtime** — Fast generation at the edge via `@vercel/og` (Satori)
- **URL-based API** — Pass title, subtitle, author via query parameters
- **Dark/Light themes** — Toggle with `?theme=dark` or `?theme=light`
- **Preview UI** — Built-in preview page to test templates
- **1200x630** — Standard OGP dimensions for Twitter/Facebook/LinkedIn

## Quick Start

```bash
git clone https://github.com/omitsu-dev/ogp-generator.git
cd ogp-generator
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the preview UI.

## API Endpoints

### Default Template

```
GET /api/og?title=Hello+World&subtitle=My+subtitle&site=example.com&theme=dark
```

| Param | Default | Description |
|-------|---------|-------------|
| `title` | "Hello World" | Main heading |
| `subtitle` | — | Optional subheading |
| `site` | "My Site" | Site name in header |
| `theme` | "dark" | `dark` or `light` |

### Blog Template

```
GET /api/og/blog?title=My+Post&author=John&date=2026-03-14&category=Tutorial&readTime=5+min
```

| Param | Default | Description |
|-------|---------|-------------|
| `title` | "Blog Post" | Article title |
| `author` | — | Author name |
| `date` | — | Publication date |
| `category` | — | Category label |
| `readTime` | — | Reading time |

### Social Template

```
GET /api/og/social?title=Launch+Day&description=We+are+live&emoji=🚀&gradient=blue
```

| Param | Default | Description |
|-------|---------|-------------|
| `title` | "My App" | Main heading |
| `description` | — | Subheading |
| `emoji` | — | Large emoji above title |
| `gradient` | "blue" | `blue`, `green`, `orange`, `dark` |

## Usage in HTML

```html
<meta property="og:image" content="https://your-domain.com/api/og?title=My+Page" />
```

## Usage in Next.js

```typescript
export async function generateMetadata() {
  const ogUrl = new URL("/api/og", "https://your-domain.com");
  ogUrl.searchParams.set("title", "My Page Title");

  return {
    openGraph: {
      images: [{ url: ogUrl.toString(), width: 1200, height: 630 }],
    },
  };
}
```

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Preview UI
│   └── api/og/
│       ├── route.tsx           # Default template
│       ├── blog/route.tsx      # Blog post template
│       └── social/route.tsx    # Social/gradient template
```

## Adding a Custom Template

Create `app/api/og/your-template/route.tsx`:

```tsx
import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const title = req.nextUrl.searchParams.get("title") ?? "Default";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex",
        alignItems: "center", justifyContent: "center",
        backgroundColor: "#000", color: "#fff", fontSize: "64px" }}>
        {title}
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
```

## Tech Stack

| Package | Version |
|---------|---------|
| Next.js | 16.x |
| @vercel/og | 0.6.x |
| React | 19.x |
| Tailwind CSS | 4.x |

## License

[MIT](LICENSE)
