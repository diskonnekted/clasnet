import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.clasnet.co.id";
    const now = new Date();

    const routes = [
        { path: "", priority: 1.0, changeFrequency: "weekly" as const },
        { path: "/profil", priority: 0.8, changeFrequency: "monthly" as const },
        { path: "/layanan", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/produk", priority: 0.9, changeFrequency: "weekly" as const },
        { path: "/inovasi", priority: 0.8, changeFrequency: "weekly" as const },
        { path: "/portofolio", priority: 0.9, changeFrequency: "weekly" as const },
        { path: "/cctv", priority: 0.95, changeFrequency: "weekly" as const },
        { path: "/csr", priority: 0.85, changeFrequency: "monthly" as const },
        { path: "/kontak", priority: 0.8, changeFrequency: "monthly" as const },
    ];

    return routes.map((route) => ({
        url: `${siteUrl}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));
}
