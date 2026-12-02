// Components that can be used inside any content/*.mdx file.

export function YouTube({ id, title = "YouTube video" }: { id: string; title?: string }) {
  return (
    <div className="my-6 aspect-video overflow-hidden rounded-[22px] border-[1.5px] border-ink bg-ink">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="my-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full rounded-[22px] border-[1.5px] border-ink" />
      {caption && <figcaption className="mt-2 font-mono text-[13px] text-muted">{caption}</figcaption>}
    </figure>
  );
}

export const mdxComponents = { YouTube, Figure };
