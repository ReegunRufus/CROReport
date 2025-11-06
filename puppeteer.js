import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const handler = async (event = {}) => {
  try {
    const browser = await puppeteer.launch({
      args: [...chromium.args, "--no-sandbox", "--disable-setuid-sandbox"],
      defaultViewport: chromium.defaultViewport,
      executablePath: await chromium.executablePath(),
      headless: chromium.headless,
      ignoreHTTPSErrors: true,
    });

    const page = await browser.newPage();
    await page.goto("https://www.intentfarm.com", { waitUntil: "domcontentloaded" });
    const title = await page.title();
    await browser.close();

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, title }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
