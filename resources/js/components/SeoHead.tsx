import { Head } from '@inertiajs/react';

interface SeoHeadProps {
    title: string;
    description: string;
    keywords?: string;
    canonicalUrl?: string;
    ogType?: 'website' | 'article';
    ogImage?: string;
}

export default function SeoHead({
    title,
    description,
    keywords,
    canonicalUrl,
    ogType = 'website',
    ogImage,
}: SeoHeadProps) {
    const resolvedUrl =
        canonicalUrl ??
        (typeof window !== 'undefined'
            ? `${window.location.origin}${window.location.pathname}`
            : undefined);

    const resolvedImage =
        ogImage &&
        typeof window !== 'undefined' &&
        ogImage.startsWith('/')
            ? `${window.location.origin}${ogImage}`
            : ogImage;

    return (
        <Head title={title}>
            <meta
                head-key="description"
                name="description"
                content={description}
            />
            {keywords && (
                <meta head-key="keywords" name="keywords" content={keywords} />
            )}
            <meta head-key="og:type" property="og:type" content={ogType} />
            <meta head-key="og:title" property="og:title" content={title} />
            <meta
                head-key="og:description"
                property="og:description"
                content={description}
            />
            {resolvedUrl && (
                <meta head-key="og:url" property="og:url" content={resolvedUrl} />
            )}
            {resolvedImage && (
                <meta
                    head-key="og:image"
                    property="og:image"
                    content={resolvedImage}
                />
            )}
            <meta
                head-key="twitter:card"
                name="twitter:card"
                content="summary_large_image"
            />
            <meta
                head-key="twitter:title"
                name="twitter:title"
                content={title}
            />
            <meta
                head-key="twitter:description"
                name="twitter:description"
                content={description}
            />
            {resolvedUrl && (
                <link head-key="canonical" rel="canonical" href={resolvedUrl} />
            )}
        </Head>
    );
}
