const { fetchEmails } = require("./emailFetcher");
const { isTravelEmail } = require("./emailClassifier");

async function fetchAndFilterEmails() {
  const emails = await fetchEmails();

  const travelEmails = emails.filter(email => {
    const combinedText = (email.subject + "\n" + (email.body || "")).toLowerCase();
    return isTravelEmail(combinedText);
  });

  console.log(`Total emails fetched: ${emails.length}, Travel emails: ${travelEmails.length}`);
  return travelEmails;
}

module.exports = { fetchAndFilterEmails };