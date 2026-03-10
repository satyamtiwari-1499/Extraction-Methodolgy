function detectProvider(emailText) {

  if (!emailText) return "unknown";

  if (emailText.toLowerCase().includes("air india")) return "air_india";

  if (emailText.toLowerCase().includes("indigo")) return "indigo";

  if (emailText.toLowerCase().includes("spicejet")) return "spicejet";

  return "generic";
}


function parseWithTemplate(emailText, patterns){

  const booking = {};

  for(const key in patterns){

    const pattern = patterns[key];

    if(typeof pattern !== "string"){
      console.log("Invalid pattern skipped:", key);
      continue;
    }

    try{

      const regex = new RegExp(pattern);

      const match = emailText.match(regex);

      booking[key] = match ? match[1] : null;

    }catch(err){

      console.log("Regex error for", key);

      booking[key] = null;

    }

  }

  return booking;
}

module.exports = { detectProvider, parseWithTemplate };