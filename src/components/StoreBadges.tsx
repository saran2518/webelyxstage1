import { APP_STORE_URL, PLAY_STORE_URL } from "@/components/EarlyAccessButton";
import { media } from "@/content/media";

const StoreBadge = ({ url, apple }: { url: string; apple: boolean }) => {
  const image = (
    <span
      className="relative block h-10 overflow-hidden"
      style={{ width: apple ? 119.66407 : 564 * 40 / 168 }}
    >
      <img
        src={apple ? media.stores.apple : media.stores.google}
        alt={apple
          ? (url ? "Download on the App Store" : "App Store, coming soon")
          : (url ? "Get it on Google Play" : "Google Play, coming soon")}
        className={apple ? "block h-10 w-auto max-w-none" : "absolute block max-w-none"}
        // The official PNG's visible bounds are (41,41)-(605,209) in 646x250.
        // Offset only transparent space; keep the entire badge at 40px high.
        style={apple ? undefined : {
          width: 646 * 40 / 168,
          height: 250 * 40 / 168,
          left: -41 * 40 / 168,
          top: -41 * 40 / 168,
        }}
      />
    </span>
  );

  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className="block p-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
      {image}
    </a>
  ) : <div className="cursor-default p-2.5">{image}</div>;
};

const StoreBadges = () => {
  const comingSoon = !APP_STORE_URL && !PLAY_STORE_URL
    ? "Coming soon"
    : !APP_STORE_URL
      ? "Coming soon on the App Store"
      : !PLAY_STORE_URL ? "Coming soon on Google Play" : null;

  return (
    <div className="max-w-full text-center">
      {comingSoon && <p className="font-sans text-xs opacity-50">{comingSoon}</p>}
      <div className="flex max-w-full flex-wrap items-center justify-center">
        <StoreBadge url={APP_STORE_URL} apple />
        <StoreBadge url={PLAY_STORE_URL} apple={false} />
      </div>
    </div>
  );
};

export default StoreBadges;