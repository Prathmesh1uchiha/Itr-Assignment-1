import validator from "validator";
import { parse } from "tldts";

export function analyzeURL(url) {
  let score = 0;
  const reasons = [];
  const positives = [];

  if (!validator.isURL(url, { require_protocol: true })) {
    return {
      score: 100,
      status: "Invalid URL",
      reasons: ["Invalid URL format"],
      positives: [],
    };
  }

  const lower = url.toLowerCase();

  // HTTPS
  if (lower.startsWith("https://")) {
    positives.push("Uses HTTPS");
  } else {
    score += 20;
    reasons.push("Uses HTTP instead of HTTPS");
  }

  // URL Length
  if (url.length > 75) {
    score += 10;
    reasons.push("Very long URL");
  } else {
    positives.push("Normal URL length");
  }

  // Dots
  const dots = (url.match(/\./g) || []).length;

  if (dots > 3) {
    score += 10;
    reasons.push("Too many subdomains");
  } else {
    positives.push("Normal domain structure");
  }

  // Hyphens
  const hyphens = (url.match(/-/g) || []).length;

  if (hyphens >= 2) {
    score += 10;
    reasons.push("Too many hyphens");
  }

  // IP Address
  const host = url.replace(/^https?:\/\//, "").split("/")[0];

  if (validator.isIP(host)) {
    score += 30;
    reasons.push("Uses IP address instead of domain");
  } else {
    positives.push("Uses a domain name");
  }

  // Keywords
  const keywords = [
    "login",
    "verify",
    "secure",
    "account",
    "bank",
    "password",
    "signin",
    "update",
  ];

  let foundKeyword = false;

  keywords.forEach((word) => {
    if (lower.includes(word)) {
      foundKeyword = true;
      score += 10;
      reasons.push(`Contains "${word}"`);
    }
  });

  if (!foundKeyword) {
    positives.push("No suspicious keywords detected");
  }

  // Suspicious TLD
  const info = parse(url);

  const badTlds = [
    "xyz",
    "top",
    "click",
    "live",
    "gq",
    "tk",
  ];

  if (badTlds.includes(info.publicSuffix)) {
    score += 15;
    reasons.push(`Uses .${info.publicSuffix} domain`);
  } else {
    positives.push(`Standard .${info.publicSuffix} domain`);
  }

  // URL Shorteners
  const shorteners = [
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "goo.gl",
    "ow.ly",
    "cutt.ly",
    "is.gd",
  ];

  if (shorteners.some((s) => lower.includes(s))) {
    score += 15;
    reasons.push("Uses URL shortener");
  }

  // Punycode
  if (lower.includes("xn--")) {
    score += 20;
    reasons.push("Uses Punycode domain");
  }

  score = Math.min(score, 100);

  let status = "Safe";

  if (score >= 60) status = "High Risk";
  else if (score >= 30) status = "Suspicious";

  return {
    score,
    status,
    reasons,
    positives,
  };
}