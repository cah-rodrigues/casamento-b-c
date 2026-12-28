function SpotifyPlayer() {
  return (
    <div
      className="
      w-[320px]
      md:w-[340px]
      rounded-3xl
      bg-white/10
      backdrop-blur-xl
      border border-white/20
      shadow-2xl
      p-4
      "
    >
      <h3 className="text-white text-lg mb-3 font-light">
        Nossa Playlist ♡
      </h3>

      <iframe
        style={{ borderRadius: "12px" }}
        src="https://open.spotify.com/embed/playlist/7u7koaI1MyNmLCUhmAhvsk?utm_source=generator&si=f8dfc97497674d87" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"
        width="100%"
        height="152"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
    </div>
  );
}

export default SpotifyPlayer;