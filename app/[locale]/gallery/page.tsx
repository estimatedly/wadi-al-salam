import { GalleryView } from "@/components/GalleryView";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/content";
import { imageIds, images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { assetPath, isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "gallery");
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.gallery;
  const items = imageIds.map((id) => {
    const image = images[id];
    const resized = image.resized ? ` ${dict.gallery.resized}` : "";
    return {
      id,
      src: assetPath(`/images/${image.file}`),
      alt: dict.gallery.captions[id].alt,
      caption: dict.gallery.captions[id].caption,
      credit: `${image.photographer} · ${image.year}.${resized}`,
      width: image.width,
      height: image.height,
      sourceUrl: image.commons,
      license: image.license,
      licenseUrl: image.licenseUrl,
    };
  });

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow stack">
          {dict.gallery.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="wrap" style={{ marginTop: "1.4rem" }} id="credits">
          <GalleryView
            items={items}
            openLabel={dict.gallery.open}
            closeLabel={dict.gallery.close}
            previousLabel={dict.gallery.previous}
            nextLabel={dict.gallery.next}
            sourceLabel={dict.gallery.source}
          />
        </div>
      </section>
    </article>
  );
}
