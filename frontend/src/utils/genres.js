// Groups Spotify's flat genre names (like "atlanta indie" or "indie rock") under main
// genres for the genre list. Spotify has no genre hierarchy, so this goes by name: a
// genre belongs to the main genre whose keyword appears last in its name, because the
// core genre usually comes last ("indie rock" is rock, "atlanta indie" is indie).
// On a tie, the longer keyword wins ("dancehall" is reggae, not dance).
// Genres that match no keyword go under "Other".

const OTHER = "Other";

const MAIN_GENRES = {
  "Blues": ["blues"],
  "Classical": ["classical", "orchestra", "opera", "baroque", "choral", "symphon", "string quartet", "early music"],
  "Country & folk": ["country", "folk", "americana", "bluegrass", "singer-songwriter", "appalachian", "cowboy"],
  "Electronic & dance": ["electronic", "electronica", "electro", "house", "techno", "edm", "dance", "disco", "dubstep",
    "drum and bass", "jungle", "trance", "ambient", "garage", "bass", "breakbeat", "idm", "downtempo", "chillwave",
    "vaporwave", "synthwave", "footwork", "hardstyle", "glitch", "trip hop", "big beat", "future", "wave",
    "synth", "tronica", "dnb", "breaks", "rave", "club", "clubbing", "big room", "hi-nrg"],
  "Experimental": ["experimental", "noise", "avant-garde", "drone", "musique concrete"],
  "Hip hop & rap": ["hip hop", "rap", "trap", "drill", "grime", "boom bap", "lo-fi beats", "phonk"],
  "Indie": ["indie", "lo-fi", "bedroom"],
  "Jazz": ["jazz", "bebop", "swing", "big band"],
  "Latin": ["latin", "reggaeton", "salsa", "bossa nova", "cumbia", "bachata", "samba", "mpb", "tango", "corrido"],
  "Metal": ["metal", "metalcore", "deathcore", "grindcore", "doom", "sludge"],
  "Pop": ["pop", "idol", "boy band", "girl group", "schlager"],
  "Punk & emo": ["punk", "hardcore", "emo", "screamo", "riot grrrl"],
  "R&B, soul & funk": ["r&b", "soul", "funk", "motown", "quiet storm", "new jack swing", "gospel"],
  "Reggae & ska": ["reggae", "dancehall", "ska", "dub", "rocksteady", "lovers rock"],
  "Rock": ["rock", "grunge", "shoegaze", "psych", "britpop", "post-rock", "math rock", "surf", "garage rock", "stoner"],
  "Soundtrack": ["soundtrack", "score", "anime", "video game", "show tunes", "broadway"],
  "World": ["afrobeat", "afrobeats", "highlife", "k-pop", "j-pop", "c-pop", "bollywood", "filmi", "qawwali", "fado",
    "flamenco", "celtic", "klezmer", "soca", "kompa", "amapiano"],
};

const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// A keyword matches at the start of a word ("electropop", "dubstep", "metalcore") or at
// its end ("hyperpop", "darkwave"). Keywords of 4 letters or more also match inside a
// word; shorter ones don't, so "ska" doesn't match "alaska".
const KEYWORDS = Object.entries(MAIN_GENRES).flatMap(([main, words]) =>
  words.map((word) => {
    const w = escape(word);
    const inside = word.length >= 4 ? `|${w}` : "";
    return { main, word, pattern: new RegExp(`(?:^|[\\s-])${w}|${w}(?=$|[\\s-])${inside}`, "gi") };
  })
);

export function mainGenre(genre) {
  let best = null;
  for (const { main, word, pattern } of KEYWORDS) {
    pattern.lastIndex = 0;
    let match, last = -1;
    while ((match = pattern.exec(genre)) !== null) {
      // Position of the keyword itself, after any leading space or hyphen
      last = match.index + match[0].length - word.length;
      if (match[0].length === 0) pattern.lastIndex++;
    }
    if (last === -1) continue;
    if (!best || last > best.position || (last === best.position && word.length > best.word.length)) {
      best = { main, word, position: last };
    }
  }
  return best ? best.main : OTHER;
}

// Returns the items for the genre autocomplete: a subheader for each main genre, with
// its genres in alphabetical order. Main genres are alphabetical, with "Other" last.
export function groupGenres(genres) {
  const groups = new Map();
  for (const genre of new Set(genres)) {
    const main = mainGenre(genre);
    if (!groups.has(main)) groups.set(main, []);
    groups.get(main).push(genre);
  }
  const mains = [...groups.keys()].sort((a, b) => (a === OTHER) - (b === OTHER) || a.localeCompare(b));
  // Each heading gets a value no genre can have. Vuetify keys list rows by value, and a
  // heading's value would otherwise be its title, so a heading like "Classical" and the
  // genre "Classical" would share a key and the list would repeat rows as it scrolls.
  return mains.flatMap((main) => [
    { type: "subheader", title: main, value: `heading:${main}` },
    ...groups.get(main).sort((a, b) => a.localeCompare(b)),
  ]);
}
