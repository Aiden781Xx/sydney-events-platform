import * as cheerio from 'cheerio';

export function loadCheerio(html: string) {
  return cheerio.load(html);
}
