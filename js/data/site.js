// @ts-check
/*
 * РЕКВИЗИТЫ И КОНТАКТЫ ШКОЛЫ — единственное место, где они хранятся.
 * На страницы попадают через data-site="ключ" (см. js/lib/site-fill.js).
 * После изменения реквизитов проверьте, не нужна ли новая редакция privacy.html.
 *
 * phone:    только цифры с +7, без пробелов — красивый вид собирается автоматически
 * whatsapp: true — на номере phone есть WhatsApp (номер второй раз не пишем)
 * abroadForm: анкета абитуриента (Google Форма), кнопка в блоке «Учёба за рубежом»
 * socials:  порядок в списке = порядок на сайте
 */
/** @type {import("../types.js").SiteInfo} */
export const SITE = {
  legalName: "ТОО «Apelsin Kz»",
  bin: "180240032129",
  legalAddress:
    "Казахстан, город Астана, район Алматы, проспект Тәуелсіздік, дом 21/5, н.п. 6, почтовый индекс 010000",
  domain: "apelsin-education.com",
  phone: "+77084253255",
  whatsapp: true,
  abroadForm: "https://forms.gle/YM2Vz8MnqAvcnJf68",
  socials: [
    { name: "Facebook", url: "https://www.facebook.com/people/Apelsineducation/61597069349992/" },
    { name: "Instagram", url: "https://www.instagram.com/apelsin.education" },
    { name: "Threads", url: "https://www.threads.com/@apelsin.education" },
    { name: "TikTok", url: "https://www.tiktok.com/@apelsin.education1" },
  ],
};
