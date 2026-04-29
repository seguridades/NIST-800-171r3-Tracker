import puppeteer from 'puppeteer';
(async () => {
  const browser = await puppeteer.launch({headless: "new"});
  const page = await browser.newPage();
  page.on('response', async (response) => {
    const url = response.url();
    if (url.includes('csrc.nist.gov') || url.includes('cprt')) {
       const type = response.headers()['content-type'];
       if (type && type.includes('json')) {
         console.log('JSON URL:', url);
       }
    }
  });
  await page.goto('https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_171A_3_0_0/home', {waitUntil: 'networkidle0'});
  await browser.close();
})();
