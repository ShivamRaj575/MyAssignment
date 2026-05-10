/**
 * FactCheckAgent Service
 * This service simulates an AI agent that extracts claims from text 
 * and verifies them against a "Live Web Knowledge Base" (Simulated).
 */

class FactCheckAgent {
  constructor() {
    this.knowledgeBase = [
      {
        claim: "India's GDP growth in 2023 was 12%",
        status: "Inaccurate",
        reason: "Actual GDP growth for FY23 was around 7.2%. The 12% figure is likely a hallucination or outdated prediction.",
        source: "World Bank / IMF"
      },
      {
        claim: "The population of Mars is 500",
        status: "False",
        reason: "There is currently no human population on Mars.",
        source: "NASA"
      },
      {
        claim: "Global AI market size exceeded $150 billion in 2023",
        status: "Verified",
        reason: "Industry reports confirm the AI market reached approximately $150.2B in 2023.",
        source: "Grand View Research"
      }
    ];
  }

  /**
   * Simple regex-based claim extraction
   * In a real app, this would use an LLM or specialized NLP model.
   */
  extractClaims(text) {
    const claims = [];
    // Looking for numbers, percentages, dates
    const patterns = [
      /\b\d{1,3}(?:\.\d+)?%\b/g, // Percentages
      /\$\d+(?:\.\d+)?\s*(?:billion|million|trillion)?/gi, // Money
      /\b(?:19|20)\d{2}\b/g, // Years
    ];

    const lines = text.split(/[.!?]/);
    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed.length < 20) return;

      let hasMatch = patterns.some(p => p.test(trimmed));
      if (hasMatch) {
        claims.push({
          id: Math.random().toString(36).substr(2, 9),
          text: trimmed,
          original: trimmed
        });
      }
    });

    return claims.slice(0, 10); // Limit for demo
  }

  /**
   * Verify claim against "Live Web"
   */
  async verifyClaim(claimText) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));

    // Simple fuzzy match for demo purposes
    const match = this.knowledgeBase.find(kb => 
      claimText.toLowerCase().includes(kb.claim.toLowerCase().split(' ').slice(0, 3).join(' '))
    );

    if (match) {
      return {
        status: match.status,
        explanation: match.reason,
        source: match.source
      };
    }

    // Default response for unknown claims
    const random = Math.random();
    if (random > 0.7) {
      return {
        status: "Verified",
        explanation: "Matches latest available web data from credible sources.",
        source: "Web Search"
      };
    } else if (random > 0.4) {
      return {
        status: "Inaccurate",
        explanation: "Data seems outdated or slightly off compared to real-time stats.",
        source: "Web Search"
      };
    } else {
      return {
        status: "False",
        explanation: "No credible evidence found to support this claim on the live web.",
        source: "Web Search"
      };
    }
  }
}

export default new FactCheckAgent();
