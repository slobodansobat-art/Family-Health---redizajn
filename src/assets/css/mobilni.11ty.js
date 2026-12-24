// CSS mobilnih ekrana (/assets/css/mobilni.css, učitava se samo do 959px):
// osnova.css (poravnanje sa ostatkom sajta), ekrani.css (sa kanvasa), dopune.css (ručno)
import fs from "node:fs";
export default class {
  data() { return { permalink: "/assets/css/mobilni.css", eleventyExcludeFromCollections: true }; }
  render() { return ["osnova", "ekrani", "dopune"].map((f) => fs.readFileSync(`src/assets/css/mobilni/${f}.css`, "utf8")).join("\n"); }
}
