/**
 * RequirementAnalyzerAgent
 * A specialized agent logic to analyze assignment descriptions 
 * and extract technical tasks and success criteria.
 */

class RequirementAnalyzerAgent {
  analyze(assignmentText) {
    const findings = {
      technical_stack: [],
      core_tasks: [],
      success_metrics: [],
      constraints: []
    };

    // Technical Stack Extraction
    if (assignmentText.match(/React/i)) findings.technical_stack.push("React.js");
    if (assignmentText.match(/PDF/i)) findings.technical_stack.push("PDF Parsing Engine");
    if (assignmentText.match(/Live Web|Search/i)) findings.technical_stack.push("Search API / Web Scraping");

    // Task Extraction
    const tasks = [
      { key: "Extract", pattern: /Extract|Identify claims/i },
      { key: "Verify", pattern: /Verify|Search the live web/i },
      { key: "Report", pattern: /Report|Flag claims/i }
    ];

    tasks.forEach(t => {
      if (assignmentText.match(t.pattern)) findings.core_tasks.push(t.key);
    });

    // Success Metrics
    if (assignmentText.match(/Trap Document/i)) {
      findings.success_metrics.push("Must identify intentional lies (Trap Document)");
    }
    if (assignmentText.match(/Verified|Inaccurate|False/i)) {
      findings.success_metrics.push("Must categorize claims into 3 specific states");
    }

    return findings;
  }
}

export default new RequirementAnalyzerAgent();
