import type { Metadata } from "next";

interface GenerateMetadataParams {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

/**
 * SEO 최적화된 메타데이터를 생성하는 헬퍼 함수
 */
export function generateMetadata({
  title = "Next.js Template",
  description = "Next.js 15 App Router + TypeScript + Tailwind CSS + shadcn/ui",
  image = "/og-image.png",
  url = "https://example.com",
}: GenerateMetadataParams = {}): Metadata {
  const fullTitle = title.includes("Next.js Template")
    ? title
    : `${title} | Next.js Template`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(url),
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Next.js Template",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

