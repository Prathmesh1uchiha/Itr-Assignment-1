import whois from "whois-json";

export async function getDomainInfo(url) {
  try {
    const hostname = new URL(url).hostname;

    const result = await whois(hostname);

    let createdDate =
      result.creationDate ||
      result.created ||
      result["Creation Date"] ||
      result["Created Date"];

    if (!createdDate) {
      return {
        success: false,
        message: "Creation date unavailable",
      };
    }

    const created = new Date(createdDate);
    const now = new Date();

    const ageDays = Math.floor(
      (now - created) / (1000 * 60 * 60 * 24)
    );

    return {
      success: true,
      createdDate,
      ageDays,
    };
  } catch (err) {
    return {
      success: false,
      message: "WHOIS lookup failed",
    };
  }
}