import puppeteer from 'puppeteer';
(async () => {
  const browser = await puppeteer.launch({headless: "new"});
  const page = await browser.newPage();
  await page.goto('https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_171A_3_0_0/home', {waitUntil: 'networkidle0'});
  const html = await page.content();
  console.log(html.substring(0, 1000));
  await browser.close();
})();
