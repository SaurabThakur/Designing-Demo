const fs = require("fs");
const puppeteer = require("puppeteer");

async function generatePdf() {
  // Launch Puppeteer
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Load local HTML file
  const html = fs.readFileSync("template.html", "utf-8");
  await page.setContent(html, { waitUntil: "load" });

  // Generate PDF
  await page.pdf({
    path: "output.pdf",   // PDF will be saved locally
    format: "Letter",
    printBackground: true
  });

  await browser.close();
  console.log("✅ PDF generated: output.pdf");
}

// Call the function
generatePdf().catch(err => console.error(err));


//////new /////

