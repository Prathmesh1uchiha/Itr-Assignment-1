import { analyzeURL } from "../utils/urlAnalyzer.js";
import { generateExplanation } from "../services/groqService.js";
import { getDomainInfo } from "../utils/domainInfo.js";
import { supabase } from "../config/supabase.js";

export const scanURL = async (req, res) => {

    const { url } = req.body;

    if (!url) {
        return res.status(400).json({
            message: "URL required",
        });
    }

    const result = analyzeURL(url);
    const domain = await getDomainInfo(url);

if (domain.success) {
  result.domainAge = domain.ageDays;
  result.createdDate = domain.createdDate;

  if (domain.ageDays < 90) {
    result.score += 20;
    result.reasons.push("Domain is newly registered");
    result.status =
      result.score >= 60 ? "High Risk" : "Suspicious";
  } else {
    result.positives.push(
      `Domain age: ${domain.ageDays} days`
    );
  }
}

  const aiResponse = await generateExplanation(result);

let aiData;

try {
    aiData = JSON.parse(aiResponse);
} catch (error) {
    aiData = {
        explanation: aiResponse,
        tips: []
    };
}

res.json({
    url,
    ...result,
    explanation: aiData.explanation,
    tips: aiData.tips
});

await supabase
  .from("scan_history")
  .insert([
    {
      url,
      status: result.status,
      score: result.score,
      explanation: aiData.explanation,
    },
  ]);
};