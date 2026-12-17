function reelEmbedSrc(permalink: string) {
  const code = permalink.match(/\/(?:reel|p)\/([^/?#]+)/)?.[1];
  return code ? `https://www.instagram.com/reel/${code}/embed/` : permalink;
}

export function InstagramReel({
  permalink,
  title,
}: {
  permalink: string;
  title: string;
}) {
  return (
    <figure className="mx-auto mt-8 w-full max-w-sm">
      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <iframe
          src={reelEmbedSrc(permalink)}
          title={title}
          className="aspect-[9/16] h-auto w-full border-0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        <a
          href={permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
        >
          Watch on Instagram
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
