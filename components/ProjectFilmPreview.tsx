const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const resolveMediaUrl = (value: string) => /^https?:\/\//.test(value) ? value : `${basePath}${value}`;

type ProjectFilmPreviewProps = {
  index: string;
  title: string;
  duration: string;
  sourceId?: string;
  src?: string;
  poster?: string;
};

export function ProjectFilmPreview({ index, title, duration, sourceId, src, poster }: ProjectFilmPreviewProps) {
  return (
    <section className="project-section film-preview-section">
      <header>
        <p className="eyebrow">{index} / Final film</p>
        <h2>Watch the idea<br />become movement.</h2>
        <p>{src ? "Play the final edit directly in the portfolio." : "The player is ready for the final web-playable master."}</p>
      </header>
      <div className={`film-preview-stage ${src ? "is-ready" : "is-pending"}`}>
        {src ? (
          <video controls playsInline preload="metadata" poster={poster ? resolveMediaUrl(poster) : undefined}>
            <source src={resolveMediaUrl(src)} type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        ) : (
          <div className="film-preview-pending">
            <span>FINAL FILM / {duration}</span>
            <strong>{title}</strong>
            <i aria-hidden="true">▶</i>
            <p>{sourceId ? "SOURCE REGISTERED / WEB MASTER PENDING" : "VIDEO SOURCE / TO BE ADDED"}</p>
          </div>
        )}
      </div>
      <div className="film-preview-meta">
        <span>{sourceId ? "WECHAT CHANNELS VIDEO ID" : "PLAYBACK SOURCE"}</span>
        <code>{sourceId ?? "MP4 / DIRECT VIDEO URL PENDING"}</code>
      </div>
    </section>
  );
}
