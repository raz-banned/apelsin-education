/*
 * Точка входа. Подключается в index.html как <script type="module">.
 * Порядок важен только в одном месте: initI18n — последним, он делает первую отрисовку
 * всех блоков, которые к этому моменту подписались на смену языка.
 */
import { initI18n } from "./i18n.js";
import { initReveal } from "./lib/reveal.js";
import { initTheme } from "./sections/theme.js";
import { initHeader } from "./sections/header.js";
import { initHero } from "./sections/hero.js";
import { initLanguages } from "./sections/languages.js";
import { initContent } from "./sections/content.js";
import { initSignup } from "./sections/signup.js";
import { initFooter } from "./sections/footer.js";
import { fillSite } from "./lib/site-fill.js";

initReveal();
initTheme();
fillSite();
initHeader();
initHero();
initLanguages();
initContent();
initSignup();
initFooter();
initI18n();
