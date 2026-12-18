// Un solo indirizzo ufficiale: https://dimensionedolce.com (senza www, sempre connessione sicura).
const HOST = 'dimensionedolce.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ours = url.hostname === HOST || url.hostname === `www.${HOST}`;
    if (ours && (url.protocol === 'http:' || url.hostname !== HOST)) {
      url.protocol = 'https:';
      url.hostname = HOST;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
