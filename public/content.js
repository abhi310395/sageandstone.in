/* Numbers and links for the PRTG calculator (used by tools.html and prtg-exit-calculator.html).
   The words on each page live in that page's own .html file. The menu and footer are the same block in every page. */
window.SITE = {
  email: "abhishek@sageandstone.in",

  /* PRTG list prices per month (sensors, US$), from paessler.com/pricing on 19 Dec 2026,
     and the planned flat plans. Same numbers as the full calculator. */
  prtg: [[500, 200], [1000, 358], [2500, 742], [5000, 1300], [10000, 1642]],
  plans: [{ n: "Starter", max: 100, p: 99 }, { n: "Team", max: 300, p: 249 }, { n: "Scale", max: 1000, p: 599 }],
  calculatorUrl: "/prtg-exit-calculator",
  /* Web app address of the Google Apps Script that saves waitlist sign-ups
     (see waitlist/README.md). Leave empty and the form says it isn't open yet. */
  waitlistUrl: "https://script.google.com/macros/s/AKfycbxVDXIwExdyfcoFIg8zLXIQjVyeZ5GJJfatriu3BTRZbHhasCgs3nc25Db3_iA8eBjR2Q/exec"
};
