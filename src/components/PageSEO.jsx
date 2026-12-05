// src/components/PageSEO.jsx
import { createEffect } from "solid-js";
import { SITE_URL, BRAND_ENTITY } from "../config/seo";

function setMeta(attrName, attrValue, content) {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
}

function setCanonical(url) {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
    }
    link.setAttribute("href", url);
}

export function PageSEO(props) {
    createEffect(
        // 1. Tracked compute phase: read all reactive props here
        () => ({
            canonicalUrl: `${SITE_URL}${props.path || "/"}`,
            title: props.title || "KANI Group",
            description: props.description,
            noindex: props.noindex,
            pageType: props.pageType || "WebPage",
            image:
                props.image ||
                "https://ik.imagekit.io/kani/KANI/assets/site-thumbnail.png?tr=w-1200,h-630,c-at_max,f-jpg,q-85",
            extraSchema: props.extraSchema || [],
        }),
        // 2. Effect phase: update DOM & return cleanup
        (seo) => {
            document.title = seo.title;
            setMeta("name", "description", seo.description);
            setMeta(
                "name",
                "robots",
                seo.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"
            );
            setCanonical(seo.canonicalUrl);

            setMeta("property", "og:title", seo.title);
            setMeta("property", "og:description", seo.description);
            setMeta("property", "og:url", seo.canonicalUrl);
            setMeta("property", "og:image", seo.image);
            setMeta("name", "twitter:title", seo.title);
            setMeta("name", "twitter:description", seo.description);
            setMeta("name", "twitter:image", seo.image);

            const graph = [
                BRAND_ENTITY,
                {
                    "@type": "WebSite",
                    "@id": `${SITE_URL}/#website`,
                    url: SITE_URL,
                    name: "KANI Group",
                    publisher: { "@id": `${SITE_URL}/#organization` },
                },
                {
                    "@type": seo.pageType,
                    "@id": `${seo.canonicalUrl}#webpage`,
                    url: seo.canonicalUrl,
                    name: seo.title,
                    description: seo.description,
                    isPartOf: { "@id": `${SITE_URL}/#website` },
                    primaryImageOfPage: { "@type": "ImageObject", url: seo.image },
                },
                ...seo.extraSchema,
            ];

            const script = document.createElement("script");
            script.type = "application/ld+json";
            script.dataset.kaniSeo = "true";
            script.textContent = JSON.stringify({
                "@context": "https://schema.org",
                "@graph": graph,
            });
            document.head.appendChild(script);

            return () => {
                script.remove();
            };
        }
    );

    return null;
}