// Sample content for the prototype. Replace with the database / admin screen later.

export const gospelOfTheDay = {
  // Short paraphrase for layout only. Use an approved lectionary text before launch.
  quote: "Whatever you did for one of the least of these, you did for me.",
  reference: "Matthew 25:31–46",
  liturgicalDay: "Christ the King",
};

export const featuredSong = {
  title: "Kyrie Eleison",
  subtitle: "[CHOIR NAME] · sung in [LANGUAGE]",
};

export const featuredArt = {
  title: "[ARTWORK TITLE]",
  subtitle: "[ARTIST] · [COUNTRY]",
};

export const sections = [
  { href: "/mass", label: "Mass", icon: "book" },
  { href: "/prayer", label: "Rosary", icon: "rosary" },
  { href: "/prayer", label: "Devotions", icon: "flame" },
  { href: "/media", label: "Media", icon: "music" },
  { href: "/art", label: "Art", icon: "image" },
] as const;
