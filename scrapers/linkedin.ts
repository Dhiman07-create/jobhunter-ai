import { chromium } from 'playwright';

export async function scrapeLinkedInJobs() {
  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  await page.goto(
    'https://www.linkedin.com/jobs/search/?keywords=Playwright%20SDET'
  );

  await page.waitForTimeout(5000);

  const jobs = await page.$$eval(
    '.base-search-card',
    cards =>
      cards.map(card => ({
        title:
          card.querySelector(
            '.base-search-card__title'
          )?.textContent?.trim(),

        company:
          card.querySelector(
            '.base-search-card__subtitle'
          )?.textContent?.trim(),

        location:
          card.querySelector(
            '.job-search-card__location'
          )?.textContent?.trim(),

        url:
          card.querySelector('a')?.href
      }))
  );

  await browser.close();

  return jobs;
}