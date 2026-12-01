import * as cheerio from 'cheerio';

// Mengabaikan error sertifikat SSL self-signed saat pengembangan lokal
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

function proxyImage(url: string): string {
    if (!url || url.startsWith('/images') || url.startsWith('/api')) return url;
    if (url.includes('clasnet.co.id') || url.includes('arifsusilo.com')) {
        return `/api/proxy-image?url=${encodeURIComponent(url)}`;
    }
    return url;
}

export interface Portofolio {
    title: string;
    image: string;
    category: string;
    client: string;
    year: string;
    desc: string;
}

export interface Kegiatan {
    title: string;
    image: string;
    date?: string;
    desc?: string;
    link?: string;
}

export interface OrionNews {
    title: string;
    image?: string;
    date?: string;
    desc?: string;
    link?: string;
}

export interface Arsip {
    title: string;
    link: string;
    date: string;
    image?: string;
    excerpt?: string;
}

export async function getPortofolios(page: number = 1): Promise<Portofolio[]> {
    try {
        const res = await fetch('https://clasnet.id/portofolio/', {
            next: { revalidate: 3600 }
        });
        const html = await res.text();
        const $ = cheerio.load(html);
        const ports: Portofolio[] = [];

        $('.work-card').each((i, el) => {
            const $el = $(el);
            const title = $el.find('.card-title').text().trim();
            if (!title) return;

            let imageStr = $el.find('.work-media img').attr('src') || '';
            if (imageStr && !imageStr.startsWith('http')) {
                imageStr = 'https://clasnet.id' + (imageStr.startsWith('/') ? '' : '/') + imageStr;
            }

            ports.push({
                title,
                image: proxyImage(imageStr || '/images/Clasnet Group - Logo Fullcolor.png'),
                category: $el.find('.work-cat').text().trim() || 'Portofolio',
                client: 'Clasnet Group',
                year: '',
                desc: $el.find('.work-body p').text().trim(),
            });
        });

        const pageSize = 6;
        const start = (page - 1) * pageSize;
        return ports.slice(start, start + pageSize);
    } catch (e) {
        console.error("Error fetching portofolio", e);
        return [];
    }
}

export async function getKegiatans(page: number = 1): Promise<Kegiatan[]> {
    try {
        const res = await fetch(`https://sid.clasnet.co.id/kegiatan.php?hal=${page}`, {
            next: { revalidate: 3600 }
        });
        const html = await res.text();
        const $ = cheerio.load(html);
        const kegiatans: Kegiatan[] = [];

        $('article, .post, .blog-item').each((i, el) => {
            const $el = $(el);
            const title = $el.find('h2, h3, h4').first().text().trim();
            if (!title) return;

            let imageStr = $el.find('img').first().attr('src') || '';
            if (imageStr && !imageStr.startsWith('http')) {
                imageStr = 'https://sid.clasnet.co.id/' + imageStr.replace(/^\/?/, '');
            }

            kegiatans.push({
                title,
                image: proxyImage(imageStr || '/images/Clasnet Group - Logo Fullcolor.png'),
                desc: $el.find('p').first().text().trim() || title,
                link: $el.find('a').first().attr('href') || '#',
            });
        });
        return kegiatans;
    } catch (e) {
        console.error("Error fetching kegiatans", e);
        return [];
    }
}

export async function getOrionNews(): Promise<OrionNews[]> {
    try {
        const res = await fetch('https://www.orionversa.com/', {
            next: { revalidate: 3600 }
        });
        const html = await res.text();
        const $ = cheerio.load(html);
        const orions: OrionNews[] = [];

        $('.e-con.e-child').each((i, el) => {
            const $el = $(el);
            if ($el.find('.e-con.e-child').length > 0) return;

            const title = $el.find('h2, h3, h4').first().text().trim();
            let imageStr = $el.find('img').first().attr('src') || '';
            const desc = $el.find('p').first().text().trim();
            if (!title || !imageStr || !desc) return;

            if (!imageStr.startsWith('http')) {
                imageStr = 'https://www.orionversa.com/' + imageStr.replace(/^\/?/, '');
            }

            orions.push({
                title,
                image: proxyImage(imageStr),
                desc,
                link: $el.find('a').first().attr('href') || 'https://www.orionversa.com/',
            });
        });
        return orions;
    } catch (e) {
        console.error("Error fetching orion news", e);
        return [];
    }
}

export async function getArsipData(page: number = 1): Promise<Arsip[]> {
    try {
        // WP REST API for WordPress.com sites
        const res = await fetch(`https://public-api.wordpress.com/rest/v1.1/sites/streaming.data.blog/posts?number=4&page=${page}`, {
            next: { revalidate: 3600 }
        });
        const data = await res.json();
        
        if (!data || !data.posts) return [];

        return data.posts.map((post: any) => {
            return {
                title: post.title,
                link: post.URL,
                date: new Date(post.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' }),
                image: proxyImage(post.featured_image || '/images/Clasnet Group - Logo Fullcolor.png'),
                excerpt: post.excerpt.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...',
            }
        });
    } catch (e) {
        console.error("Error fetching arsip", e);
        return [];
    }
}

export interface Inovasi {
    title: string;
    desc: string;
    image: string;
    link: string;
    source: string;
}

export async function getInovasiSid(): Promise<Inovasi[]> {
    try {
        const res = await fetch('https://sid.clasnet.co.id/inovasi.php', {
            next: { revalidate: 3600 }
        });
        const html = await res.text();
        const $ = cheerio.load(html);
        
        const results: Inovasi[] = [];
        $('article, .post, .blog-item, .card').each((i, el) => {
            const title = $(el).find('h2, h3, .title').text().trim();
            if (!title) return;
            const link = $(el).find('a').attr('href') || '#';
            let image = $(el).find('img').attr('src') || '';
            if (image && !image.startsWith('http')) {
                image = 'https://sid.clasnet.co.id/' + image.replace(/^\//, '');
            }
            let desc = $(el).find('p, .excerpt, .desc').text().trim();
            if (desc.length > 150) desc = desc.substring(0, 150) + '...';
            results.push({ title, desc, image: proxyImage(image || '/images/Clasnet Group - Logo Fullcolor.png'), link, source: 'Clasnet SID' });
        });
        return results;
    } catch (e) {
        console.error("Error fetching inovasi SID", e);
        return [];
    }
}

export async function getInovasiArif(): Promise<Inovasi[]> {
    try {
        const res = await fetch('https://arifsusilo.com/kreator/', {
            next: { revalidate: 3600 }
        });
        const html = await res.text();
        const $ = cheerio.load(html);
        
        const results: Inovasi[] = [];
        const imgs: string[] = [];
        $('img').each((idx, imgEl) => {
            const src = $(imgEl).attr('src');
            if (src && src.includes('kreator')) {
                imgs.push(src);
            }
        });

        $('h2').each((i, el) => {
            const title = $(el).text().trim();
            if (!title) return;
            const card = $(el).parent().parent();
            let desc = card.find('p').text().trim();
            if (desc.length > 150) desc = desc.substring(0, 150) + '...';
            const link = card.find('a').attr('href') || $(el).closest('a').attr('href') || $(el).parent().find('a').attr('href') || '#';
            
            let image = imgs[i] || '';
            if (image && !image.startsWith('http')) {
                image = 'https://arifsusilo.com' + (image.startsWith('/') ? '' : '/') + image;
            }
            results.push({ title, desc, image: proxyImage(image || '/images/Clasnet Group - Logo Fullcolor.png'), link, source: 'Arif Susilo Kreator' });
        });
        return results;
    } catch(e) {
        console.error("Error fetching inovasi Arif", e);
        return [];
    }
}

export async function getInovasiGithub(): Promise<Inovasi[]> {
    try {
        const fs = require('fs');
        const path = require('path');
        const filePath = path.join(process.cwd(), 'data', 'github_inovasi.json');
        const fileData = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileData);
        return data as Inovasi[];
    } catch(e) {
        console.error("Error reading github inovasi", e);
        return [];
    }
}

export interface CCTVArticle {
    title: string;
    image: string;
    date: string;
    desc: string;
    link: string;
}

export async function getCCTVArticles(): Promise<CCTVArticle[]> {
    try {
        const res = await fetch('https://cctv.clasnet.id/wp-json/wp/v2/posts?_embed&per_page=8', {
            next: { revalidate: 3600 }
        });
        const posts = await res.json();
        if (!Array.isArray(posts)) return [];

        return posts.map((post: any) => {
            const title = cheerio.load(post.title?.rendered || '').text().trim();
            const rawDesc = cheerio.load(post.excerpt?.rendered || '').text().trim();
            const desc = rawDesc.length > 150 ? rawDesc.substring(0, 150) + '...' : rawDesc;
            const image = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/images/Clasnet Group - Logo Fullcolor.png';
            const date = post.date
                ? new Date(post.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })
                : '';

            return {
                title,
                image: proxyImage(image),
                date,
                desc,
                link: post.link || 'https://cctv.clasnet.id/',
            };
        }).filter((item: CCTVArticle) => Boolean(item.title));
    } catch (e) {
        console.error("Error fetching CCTV articles", e);
        return [];
    }
}

