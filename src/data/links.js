/**
 * Streaming Links Data
 * 
 * This file contains all the streaming site links for the app.
 * To add new links, simply add entries to the movies or games arrays.
 * 
 * Each entry needs:
 * - id: unique identifier
 * - name: display name for the site
 * - url: full URL (including https://)
 */

const linksData = {
  movies: [
    { id: 1, name: "Aethoflix", url: "https://aethoflix.world/?utm_source=ig&utm_medium=social&utm_content=link_in_bio" },
    { id: 2, name: "Thug TV", url: "https://thugtv.online/" },
    { id: 3, name: "Bingr", url: "https://bingr.one/home" },
    { id: 4, name: "Vidbox", url: "https://vidbox.wtf/home" },
    { id: 5, name: "WatchOTT", url: "https://watchott.org/" },
    { id: 6, name: "The OG Pirate Bot", url: "https://theogpiratebot.online" },
    { id: 7, name: "4Movie", url: "https://4movie.in" }
  ],
  games: []
};

export default linksData;
