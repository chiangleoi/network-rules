function main(config) {
  const directUrl = "https://raw.githubusercontent.com/chiangleoi/network-rules/main/direct.list";
  const rejectUrl = "https://raw.githubusercontent.com/chiangleoi/network-rules/main/reject.list";
  const adsUrl = "https://raw.githubusercontent.com/TG-Twilight/AWAvenue-Ads-Rule/main/Filters/AWAvenue-Ads-Rule-Surge-RULE-SET-Only.Ads.list";

  function provider(url, path) {
    return { type: "http", behavior: "classical", format: "text", url, path, interval: 86400 };
  }

  config["rule-providers"] = {
    ...(config["rule-providers"] || {}),
    "personal-direct": provider(directUrl, "./ruleset/personal-direct.list"),
    "personal-reject": provider(rejectUrl, "./ruleset/personal-reject.list"),
    "personal-awa-ads": provider(adsUrl, "./ruleset/personal-awa-ads.list")
  };
  const priority = [
    "RULE-SET,personal-direct,DIRECT",
    "RULE-SET,personal-reject,REJECT",
    "RULE-SET,personal-awa-ads,REJECT"
  ];
  const original = config.rules || [];
  config.rules = priority.concat(original.filter(rule => !priority.includes(rule)));
  return config;
}
