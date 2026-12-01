import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNavigationWrapper } from "@/components/layout/MobileNavigationWrapper";
import { CustomToast } from "@/components/ui/custom/CustomToast";
import { BackToTop } from "@/components/ui/custom/BackToTop";
import { ThemeSwitcher } from "@/components/ui/custom/ThemeSwitcher";
import { env } from "process";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const siteUrl = env.NEXT_PUBLIC_SITE_URL || "https://www.clasnet.co.id";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "Clasnet Group Banjarnegara - Transformasi Digital, IoT, CCTV & Prakerin SMK",
        template: "%s | Clasnet Group Banjarnegara",
    },
    description:
        "Clasnet Group Banjarnegara adalah perusahaan teknologi, software house, toko & jasa pasang CCTV Banjarnegara (Clasnet CCTV), inovasi IoT Orion Versa, serta tempat Prakerin / PKL SMK terpercaya di Banjarnegara.",
    keywords: [
        "clasnet",
        "clasnet cctv",
        "clasnet group",
        "banjarnegara",
        "banjarnegara cctv",
        "toko cctv banjarnegara",
        "pasang cctv banjarnegara",
        "jasa cctv banjarnegara",
        "service cctv banjarnegara",
        "prakerin smk",
        "prakerin clasnet",
        "pkl clasnet",
        "pkl banjarnegara",
        "magang smk banjarnegara",
        "tempat pkl tkj rpl banjarnegara",
        "software house banjarnegara",
        "jasa pembuatan website banjarnegara",
        "konsultan it banjarnegara",
        "orion versa",
        "orion cms",
        "iot indonesia",
        "iot banjarnegara",
        "smart village",
        "sistem informasi desa",
        "e-government banjarnegara",
        "transformasi digital",
    ],
    authors: [{ name: "Clasnet Group", url: siteUrl }],
    creator: "Clasnet Group",
    publisher: "Clasnet Group",
    category: "Technology",
    alternates: {
        canonical: "/",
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
    openGraph: {
        title: "Clasnet Group Banjarnegara - Transformasi Digital, IoT, CCTV & Prakerin SMK",
        description:
            "Solusi transformasi digital, toko & jasa pemasangan CCTV Banjarnegara (Clasnet CCTV), inovasi IoT Orion Versa, dan program Prakerin / PKL SMK di Banjarnegara.",
        type: "website",
        locale: "id_ID",
        url: siteUrl,
        siteName: env.APP_NAME || "Clasnet Group",
        images: [
            {
                url: "/favicon-512x512.png",
                width: 512,
                height: 512,
                alt: "Clasnet Group Banjarnegara Logo",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Clasnet Group Banjarnegara - Transformasi Digital, IoT, CCTV & Prakerin SMK",
        description:
            "Solusi transformasi digital, toko & jasa pemasangan CCTV Banjarnegara (Clasnet CCTV), inovasi IoT Orion Versa, dan program Prakerin / PKL SMK di Banjarnegara.",
    },
    other: {
        "msapplication-TileColor": "#27262E",
        "msapplication-TileImage": "/favicon-144x144.png",
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "16x16 32x32" },
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
            { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
            { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
            { url: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest",
};

export function generateViewport() {
    return {
        width: "device-width",
        initialScale: 1,
        maximumScale: 1,
        themeColor: "#27262E",
    };
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Clasnet Group",
        alternateName: ["Clasnet", "Clasnet CCTV", "Toko CCTV Banjarnegara"],
        url: siteUrl,
        logo: `${siteUrl}/favicon-512x512.png`,
        description:
            "Perusahaan teknologi, software house, toko & jasa pasang CCTV Banjarnegara (Clasnet CCTV), inovasi IoT Orion Versa, serta tempat Prakerin / PKL SMK di Banjarnegara.",
        telephone: "+62-851-1704-1846",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Wangon",
            addressLocality: "Banjarnegara",
            addressRegion: "Jawa Tengah",
            addressCountry: "ID",
        },
        areaServed: "Banjarnegara, Jawa Tengah, Indonesia",
        sameAs: [
            "https://clasnet.co.id",
            "https://clasnet.id",
            "https://cctv.clasnet.id",
            "https://www.orionversa.com",
        ],
    };

    return (
        <html lang="id" suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background`}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <div className="relative flex min-h-screen flex-col">
                    <Header />
                    <main className="flex-1 pt-16 md:pt-28">{children}</main>
                    <Footer />
                </div>
                <MobileNavigationWrapper />
                <ThemeSwitcher />
                <CustomToast />
                <BackToTop />
            </body>
        </html>
    );
}
