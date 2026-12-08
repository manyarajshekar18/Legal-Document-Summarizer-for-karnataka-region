import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    language: "English",
    kannada: "ಕನ್ನಡ",
    english: "English",

    // Existing navigation
    dashboard: "Dashboard",
    uploadDocument: "Upload Document",
    summary: "Summary",
    extractedInformation: "Extracted Information",
    clauses: "Clauses",
    riskAnalysis: "Risk Analysis",
    aiAssistant: "AI Assistant",
    recentDocuments: "Recent Documents",
    settings: "Settings",
    helpSupport: "Help & Support",

    // Existing header
    welcomeBack: "Welcome Back",
    legalDocumentSimplifier: "Legal Document Simplifier",
    aiPoweredLegalAnalysis: "AI-Powered Legal Document Analysis (RAG)",
    uploadLegalDocument: "Upload Legal Document",
    askAI: "Ask AI",
    answer: "Answer",
    selectPDF: "Select PDF",
    outputLanguage: "Output Language",
    analyzeUnderstand:
      "Analyze, summarize and understand legal documents with AI.",

    // Existing upload
    simplifier: "Simplifier",
    upload: "Upload",
    information: "Information",
    uploadDescription:
      "Upload your legal document and let AI summarize, extract clauses, identify risks, and answer your questions.",
    selectPDFError: "Please select a PDF file.",
    documentAnalyzed: "Document analyzed successfully.",
    analysisFailed: "Failed to analyze document. Please try again.",
    analyzingDocument: "Analyzing Document...",
    uploadDocumentFirst: "Please upload a legal document first.",

    // Existing document information
    uploadedDocument: "Uploaded Document",
    fileName: "File Name",
    status: "Status",
    successfullyAnalyzed: "Successfully Analyzed",

    // Existing summary
    documentSummary: "Document Summary",
    aiGeneratedSummary:
      "AI-generated summary of the uploaded legal document.",

    // Existing information
    extractedInformationTitle: "Extracted Information",
    extractedInformationDescription:
      "AI-extracted key details from the uploaded legal document.",
    notAvailable: "Not Available",

    // Existing clauses
    importantClauses: "Important Clauses",
    importantClausesDescription:
      "AI identified the most important clauses from the uploaded legal document.",

    // Existing risk analysis
    aiRiskAnalysis: "AI Risk Analysis",
    aiRiskDescription:
      "AI identified potential legal risks and recommendations.",
    overallRiskLevel: "Overall Risk Level",
    severity: "Severity",
    recommendation: "Recommendation",
    high: "High",
    medium: "Medium",
    low: "Low",

    // Existing assistant
    aiLegalAssistant: "AI Legal Assistant",
    askDocumentQuestions:
      "Ask questions about your uploaded legal document.",
    askDocumentPlaceholder:
      "Ask anything about the uploaded legal document...",
    thinking: "Thinking...",
    enterQuestion: "Please enter a question.",
    failedToGetAnswer: "Failed to get answer. Please try again.",

    // Existing dashboard
    analysisDashboard: "Analysis Dashboard",
    analysisDashboardDescription:
      "View your legal document analysis, extracted information, risks, and AI insights.",
    welcomeTo: "Welcome to",
    dashboardHeroDescription:
      "Upload your legal documents and let AI summarize, simplify, extract important information, detect legal risks and answer your questions in seconds.",
    uploadFirstDocument: "Upload Your First Document",
    supported: "Supported",
    maximumSize: "Maximum Size",
    aiLegalAnalysis: "AI Legal Analysis",
    aiLegalAnalysisDescription:
      "Securely analyze legal agreements, contracts and policies using Artificial Intelligence.",
    howItWorks: "How It Works",

    workflowUpload: "Upload",
    workflowUploadDesc: "Upload your legal PDF",

    workflowAIAnalysis: "AI Analysis",
    workflowAIAnalysisDesc: "AI reads the document",

    workflowSummary: "Summary",
    workflowSummaryDesc: "Generate easy summary",

    workflowClauses: "Clauses",
    workflowClausesDesc: "Extract important clauses",

    workflowRisk: "Risk",
    workflowRiskDesc: "Identify legal risks",

    workflowAssistant: "AI Assistant",
    workflowAssistantDesc: "Ask questions instantly",

    powerfulAIFeatures: "Powerful AI Features",

    featureAISummary: "AI Summary",
    featureAISummaryDesc:
      "Generate a concise and easy-to-understand summary of complex legal documents.",

    featureInformationExtraction: "Information Extraction",
    featureInformationExtractionDesc:
      "Extract important information such as parties, dates, obligations and terms.",

    featureClauseDetection: "Clause Detection",
    featureClauseDetectionDesc:
      "Automatically identify important legal clauses within the document.",

    featureRiskAnalysis: "Risk Analysis",
    featureRiskAnalysisDesc:
      "Detect potential legal risks and provide AI-powered recommendations.",

    featureAIAssistant: "AI Legal Assistant",
    featureAIAssistantDesc:
      "Ask questions about your uploaded document and receive intelligent answers.",

    whyChooseTitle: "Why Choose Legal Document Simplifier?",
    whyAIpowered: "AI Powered",
    whyAIpoweredDesc:
      "Powered by Google's Gemini AI for intelligent legal document understanding.",
    whyMultilingual: "Multilingual",
    whyMultilingualDesc:
      "Generate summaries and insights in English and Kannada.",
    whySecure: "Secure Processing",
    whySecureDesc:
      "Your uploaded documents are processed securely and privately.",
    whyFast: "Fast Analysis",
    whyFastDesc:
      "Complete document analysis within seconds.",
    whyAccurate: "Accurate Extraction",
    whyAccurateDesc:
      "Automatically extract clauses, risks and important information.",
    whyInteractive: "Interactive AI",
    whyInteractiveDesc:
      "Chat with your legal document using our AI Assistant.",
    readyToAnalyze: "Ready to Analyze Your Legal Document?",
    uploadCTADescription:
      "Upload your first legal document and let AI simplify, summarize, detect clauses, identify risks and answer your legal questions.",

    // Existing performance/dashboard
    aiPerformance: "AI Performance",
    evaluationMetrics: "Evaluation Metrics",
    ocrConfidence: "OCR Confidence",
    accuracy: "Accuracy",
    precision: "Precision",
    f1Score: "F1 Score",
    pendingEvaluation: "Pending",
    ocrNotAvailable: "OCR confidence not available yet.",
    requiresTestDataset: "Requires evaluation dataset.",

    systemStatus: "System Status",
    active: "Active",
    pending: "Pending",

    textExtraction: "Text Extraction",
    textExtractionDescription:
      "PDF text is extracted using the document processing pipeline.",

    embeddings: "Embeddings",
    embeddingsDescription:
      "Document chunks are converted into vector embeddings for retrieval.",

    chromaDescription:
      "Vector database used for semantic document retrieval.",

    mongodbDescription:
      "MongoDB integration will store document and application data.",

    legalAnalysis: "Legal Analysis",
    clausesDetected: "Clauses Detected",
    informationExtracted: "Information Extracted",
    overallRisk: "Overall Risk",

    riskOverview: "Risk Overview",
    identifiedLegalRisks:
      "Potential legal risks identified by the AI analysis.",
    risksIdentified: "Risks Identified",

    // =========================================================
    // PHASE 2
    // =========================================================

    // Document Comparison
    documentComparison: "Document Comparison",
    compareDocumentVersions:
      "Compare two versions of a contract and see what was added, removed or changed.",
    versionA: "Version A",
    versionB: "Version B",
    comparing: "Comparing...",
    compareDocuments: "Compare Documents",
    selectBothDocuments:
      "Please select both document versions.",
    comparisonFailed: "Comparison failed.",
    similarity: "Similarity",
    addedSections: "Added sections",
    removedSections: "Removed sections",
    changedSections: "Changed sections",
    added: "Added",
    removed: "Removed",
    changed: "Changed",
    noReplacementBlocks:
      "No replacement blocks found.",
    none: "None",
    old: "Old",
    new: "New",

    // Legal RAG
    legalRAG: "Legal RAG",
    legalRAGDescription:
      "Ask questions against a separate legal knowledge base containing Acts, Rules, Sections and legal provisions.",
    legalRAGPlaceholder:
      "Example: What does Section 10 of the Indian Contract Act cover?",
    searching: "Searching...",
    searchLegalKnowledge: "Search Legal Knowledge",
    confidence: "Confidence",
    sources: "Sources",
    general: "General",
    page: "Page",

    // Government Document Explainer
    governmentDocumentExplainer:
      "Karnataka Government Document Explainer",
    governmentDocumentExplainerDescription:
      "Upload a notice, order or government document to get a simple explanation and an action guide.",
    selectGovernmentDocument:
      "Select a government notice or order first.",
    explaining: "Explaining...",
    explainDocument: "Explain Document",
    simpleExplanationActionGuide:
      "Simple Explanation + Action Guide",

    // Karnataka Notifications
    karnatakaNotifications:
      "Karnataka Notifications",
    notificationsDescription:
      "Official-source notification links currently configured in the project.",
    searchNotifications: "Search notifications",
    search: "Search",
    openOfficialSource: "Open official source",

    // Retrieval Metrics
    ragRetrievalMetrics:
      "RAG Retrieval Metrics",
    retrievalMetricsDescription:
      "Evaluation metrics calculated from labelled retrieval cases.",
    precisionAtK: "Precision@K",
    recallAtK: "Recall@K",
    mrr: "MRR",
    evaluationCases: "Evaluation Cases",
    legalResearch: "Legal Research",
  },

  // ===========================================================
  // KANNADA
  // ===========================================================

  kn: {
    language: "ಕನ್ನಡ",
    kannada: "ಕನ್ನಡ",
    english: "English",

    // Existing navigation
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    uploadDocument: "ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    summary: "ಸಾರಾಂಶ",
    extractedInformation: "ಹೊರತೆಗೆಯಲಾದ ಮಾಹಿತಿ",
    clauses: "ವಿಧಿಗಳು",
    riskAnalysis: "ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ",
    aiAssistant: "AI ಸಹಾಯಕ",
    recentDocuments: "ಇತ್ತೀಚಿನ ದಾಖಲೆಗಳು",
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    helpSupport: "ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ",

    // Existing header
    welcomeBack: "ಮತ್ತೆ ಸ್ವಾಗತ",
    legalDocumentSimplifier: "ಕಾನೂನು ದಾಖಲೆ ಸರಳೀಕರಣ",
    aiPoweredLegalAnalysis:
      "AI ಆಧಾರಿತ ಕಾನೂನು ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ (RAG)",
    uploadLegalDocument: "ಕಾನೂನು ದಾಖಲೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    askAI: "AI ಅನ್ನು ಕೇಳಿ",
    answer: "ಉತ್ತರ",
    selectPDF: "PDF ಆಯ್ಕೆಮಾಡಿ",
    outputLanguage: "ಔಟ್‌ಪುಟ್ ಭಾಷೆ",
    legalResearch: "ಕಾನೂನು ಸಂಶೋಧನೆ",
    analyzeUnderstand:
      "AI ಬಳಸಿ ಕಾನೂನು ದಾಖಲೆಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ, ಸಾರಾಂಶಗೊಳಿಸಿ ಮತ್ತು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",

    // Existing upload
    simplifier: "ಸರಳೀಕರಣ",
    upload: "ಅಪ್‌ಲೋಡ್",
    information: "ಮಾಹಿತಿ",
    uploadDescription:
      "ನಿಮ್ಮ ಕಾನೂನು ದಾಖಲೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು AI ಮೂಲಕ ಸಾರಾಂಶ, ವಿಧಿಗಳು, ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ ಹಾಗೂ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ.",
    selectPDFError:
      "ದಯವಿಟ್ಟು PDF ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.",
    documentAnalyzed:
      "ದಾಖಲೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ.",
    analysisFailed:
      "ದಾಖಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    analyzingDocument:
      "ದಾಖಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    uploadDocumentFirst:
      "ದಯವಿಟ್ಟು ಮೊದಲು ಕಾನೂನು ದಾಖಲೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",

    // Existing document information
    uploadedDocument: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ದಾಖಲೆ",
    fileName: "ಫೈಲ್ ಹೆಸರು",
    status: "ಸ್ಥಿತಿ",
    successfullyAnalyzed:
      "ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ",

    // Existing summary
    documentSummary: "ದಾಖಲೆಯ ಸಾರಾಂಶ",
    aiGeneratedSummary:
      "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಕಾನೂನು ದಾಖಲೆಯ AI-ನಿರ್ಮಿತ ಸಾರಾಂಶ.",

    // Existing information
    extractedInformationTitle:
      "ಹೊರತೆಗೆಯಲಾದ ಮಾಹಿತಿ",
    extractedInformationDescription:
      "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಕಾನೂನು ದಾಖಲೆಯಿಂದ AI ಮೂಲಕ ಹೊರತೆಗೆಯಲಾದ ಪ್ರಮುಖ ವಿವರಗಳು.",
    notAvailable: "ಲಭ್ಯವಿಲ್ಲ",

    // Existing clauses
    importantClauses: "ಪ್ರಮುಖ ವಿಧಿಗಳು",
    importantClausesDescription:
      "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಕಾನೂನು ದಾಖಲೆಯಿಂದ AI ಪ್ರಮುಖ ವಿಧಿಗಳನ್ನು ಗುರುತಿಸಿದೆ.",

    // Existing risk
    aiRiskAnalysis: "AI ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ",
    aiRiskDescription:
      "AI ಸಂಭಾವ್ಯ ಕಾನೂನು ಅಪಾಯಗಳು ಮತ್ತು ಶಿಫಾರಸುಗಳನ್ನು ಗುರುತಿಸಿದೆ.",
    overallRiskLevel:
      "ಒಟ್ಟಾರೆ ಅಪಾಯದ ಮಟ್ಟ",
    severity: "ತೀವ್ರತೆ",
    recommendation: "ಶಿಫಾರಸು",
    high: "ಹೆಚ್ಚು",
    medium: "ಮಧ್ಯಮ",
    low: "ಕಡಿಮೆ",

    // Existing assistant
    aiLegalAssistant:
      "AI ಕಾನೂನು ಸಹಾಯಕ",
    askDocumentQuestions:
      "ನಿಮ್ಮ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಕಾನೂನು ದಾಖಲೆಯ ಕುರಿತು ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.",
    askDocumentPlaceholder:
      "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಕಾನೂನು ದಾಖಲೆಯ ಕುರಿತು ಯಾವುದೇ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ...",
    thinking: "ಉತ್ತರವನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    enterQuestion:
      "ದಯವಿಟ್ಟು ಒಂದು ಪ್ರಶ್ನೆಯನ್ನು ನಮೂದಿಸಿ.",
    failedToGetAnswer:
      "ಉತ್ತರ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

    // Existing dashboard
    analysisDashboard:
      "ವಿಶ್ಲೇಷಣೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    analysisDashboardDescription:
      "ನಿಮ್ಮ ಕಾನೂನು ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ, ಹೊರತೆಗೆಯಲಾದ ಮಾಹಿತಿ, ಅಪಾಯಗಳು ಮತ್ತು AI ಒಳನೋಟಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
    welcomeTo: "ಸ್ವಾಗತ",
    dashboardHeroDescription:
      "ನಿಮ್ಮ ಕಾನೂನು ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು AI ಮೂಲಕ ಸಾರಾಂಶ, ಸರಳೀಕರಣ, ಪ್ರಮುಖ ಮಾಹಿತಿಯ ಹೊರತೆಗೆಯುವಿಕೆ, ಕಾನೂನು ಅಪಾಯಗಳ ಪತ್ತೆ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳನ್ನು ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಪಡೆಯಿರಿ.",
    uploadFirstDocument:
      "ನಿಮ್ಮ ಮೊದಲ ದಾಖಲೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    supported: "ಬೆಂಬಲಿತ",
    maximumSize: "ಗರಿಷ್ಠ ಗಾತ್ರ",
    aiLegalAnalysis:
      "AI ಕಾನೂನು ವಿಶ್ಲೇಷಣೆ",
    aiLegalAnalysisDescription:
      "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಕಾನೂನು ಒಪ್ಪಂದಗಳು, ಕರಾರುಗಳು ಮತ್ತು ನೀತಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ವಿಶ್ಲೇಷಿಸಿ.",
    howItWorks:
      "ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",

    workflowUpload: "ಅಪ್‌ಲೋಡ್",
    workflowUploadDesc:
      "ನಿಮ್ಮ ಕಾನೂನು PDF ಅನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",

    workflowAIAnalysis:
      "AI ವಿಶ್ಲೇಷಣೆ",
    workflowAIAnalysisDesc:
      "AI ದಾಖಲೆಯನ್ನು ಓದುತ್ತದೆ",

    workflowSummary:
      "ಸಾರಾಂಶ",
    workflowSummaryDesc:
      "ಸರಳ ಸಾರಾಂಶವನ್ನು ರಚಿಸಿ",

    workflowClauses:
      "ವಿಧಿಗಳು",
    workflowClausesDesc:
      "ಪ್ರಮುಖ ವಿಧಿಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ",

    workflowRisk:
      "ಅಪಾಯ",
    workflowRiskDesc:
      "ಕಾನೂನು ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ",

    workflowAssistant:
      "AI ಸಹಾಯಕ",
    workflowAssistantDesc:
      "ತಕ್ಷಣ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ",

    powerfulAIFeatures:
      "ಶಕ್ತಿಯುತ AI ವೈಶಿಷ್ಟ್ಯಗಳು",

    featureAISummary:
      "AI ಸಾರಾಂಶ",
    featureAISummaryDesc:
      "ಸಂಕೀರ್ಣ ಕಾನೂನು ದಾಖಲೆಗಳ ಸಂಕ್ಷಿಪ್ತ ಮತ್ತು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದಾದ ಸಾರಾಂಶವನ್ನು ರಚಿಸಿ.",

    featureInformationExtraction:
      "ಮಾಹಿತಿ ಹೊರತೆಗೆಯುವಿಕೆ",
    featureInformationExtractionDesc:
      "ಪಕ್ಷಗಳು, ದಿನಾಂಕಗಳು, ಕರ್ತವ್ಯಗಳು ಮತ್ತು ನಿಯಮಗಳಂತಹ ಪ್ರಮುಖ ಮಾಹಿತಿಯನ್ನು ಹೊರತೆಗೆಯಿರಿ.",

    featureClauseDetection:
      "ವಿಧಿ ಪತ್ತೆ",
    featureClauseDetectionDesc:
      "ದಾಖಲೆಯಲ್ಲಿರುವ ಪ್ರಮುಖ ಕಾನೂನು ವಿಧಿಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಗುರುತಿಸಿ.",

    featureRiskAnalysis:
      "ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ",
    featureRiskAnalysisDesc:
      "ಸಂಭಾವ್ಯ ಕಾನೂನು ಅಪಾಯಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಿ ಮತ್ತು AI ಆಧಾರಿತ ಶಿಫಾರಸುಗಳನ್ನು ಒದಗಿಸಿ.",

    featureAIAssistant:
      "AI ಕಾನೂನು ಸಹಾಯಕ",
    featureAIAssistantDesc:
      "ನಿಮ್ಮ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ದಾಖಲೆಯ ಕುರಿತು ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಮತ್ತು ಬುದ್ಧಿವಂತ ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ.",

    whyChooseTitle:
      "ಕಾನೂನು ದಾಖಲೆ ಸರಳೀಕರಣವನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?",
    whyAIpowered:
      "AI ಆಧಾರಿತ",
    whyAIpoweredDesc:
      "ಬುದ್ಧಿವಂತ ಕಾನೂನು ದಾಖಲೆ ಅರ್ಥೈಸುವಿಕೆಗಾಗಿ Google Gemini AI ನಿಂದ ಚಾಲಿತವಾಗಿದೆ.",
    whyMultilingual:
      "ಬಹುಭಾಷಾ",
    whyMultilingualDesc:
      "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಸಾರಾಂಶಗಳು ಮತ್ತು ಒಳನೋಟಗಳನ್ನು ರಚಿಸಿ.",
    whySecure:
      "ಸುರಕ್ಷಿತ ಪ್ರಕ್ರಿಯೆ",
    whySecureDesc:
      "ನಿಮ್ಮ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ದಾಖಲೆಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ಗೌಪ್ಯವಾಗಿ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತದೆ.",
    whyFast:
      "ವೇಗದ ವಿಶ್ಲೇಷಣೆ",
    whyFastDesc:
      "ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
    whyAccurate:
      "ನಿಖರ ಮಾಹಿತಿ ಹೊರತೆಗೆಯುವಿಕೆ",
    whyAccurateDesc:
      "ವಿಧಿಗಳು, ಅಪಾಯಗಳು ಮತ್ತು ಪ್ರಮುಖ ಮಾಹಿತಿಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹೊರತೆಗೆಯಿರಿ.",
    whyInteractive:
      "ಸಂವಾದಾತ್ಮಕ AI",
    whyInteractiveDesc:
      "ನಮ್ಮ AI ಸಹಾಯಕವನ್ನು ಬಳಸಿಕೊಂಡು ನಿಮ್ಮ ಕಾನೂನು ದಾಖಲೆಯೊಂದಿಗೆ ಸಂವಾದಿಸಿ.",
    readyToAnalyze:
      "ನಿಮ್ಮ ಕಾನೂನು ದಾಖಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
    uploadCTADescription:
      "ನಿಮ್ಮ ಮೊದಲ ಕಾನೂನು ದಾಖಲೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು AI ಮೂಲಕ ಸರಳೀಕರಣ, ಸಾರಾಂಶ, ವಿಧಿಗಳ ಪತ್ತೆ, ಅಪಾಯಗಳ ಗುರುತಿಸುವಿಕೆ ಹಾಗೂ ನಿಮ್ಮ ಕಾನೂನು ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ.",

    // Existing performance
    aiPerformance:
      "AI ಕಾರ್ಯಕ್ಷಮತೆ",
    evaluationMetrics:
      "ಮೌಲ್ಯಮಾಪನ ಮಾನದಂಡಗಳು",
    ocrConfidence:
      "OCR ವಿಶ್ವಾಸಾರ್ಹತೆ",
    accuracy:
      "ನಿಖರತೆ",
    precision:
      "ಪ್ರಿಸಿಷನ್",
    f1Score:
      "F1 ಸ್ಕೋರ್",
    pendingEvaluation:
      "ಬಾಕಿಯಿದೆ",
    ocrNotAvailable:
      "OCR ವಿಶ್ವಾಸಾರ್ಹತೆ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ.",
    requiresTestDataset:
      "ಮೌಲ್ಯಮಾಪನ ಡೇಟಾಸೆಟ್ ಅಗತ್ಯವಿದೆ.",

    systemStatus:
      "ಸಿಸ್ಟಮ್ ಸ್ಥಿತಿ",
    active:
      "ಸಕ್ರಿಯ",
    pending:
      "ಬಾಕಿಯಿದೆ",

    textExtraction:
      "ಪಠ್ಯ ಹೊರತೆಗೆಯುವಿಕೆ",
    textExtractionDescription:
      "ದಾಖಲೆ ಪ್ರಕ್ರಿಯೆ ವ್ಯವಸ್ಥೆಯ ಮೂಲಕ PDF ಪಠ್ಯವನ್ನು ಹೊರತೆಗೆಯಲಾಗುತ್ತದೆ.",

    embeddings:
      "ಎಂಬೆಡ್ಡಿಂಗ್‌ಗಳು",
    embeddingsDescription:
      "ಹಿಂಪಡೆಯುವಿಕೆಗಾಗಿ ದಾಖಲೆ ವಿಭಾಗಗಳನ್ನು ವೆಕ್ಟರ್ ಎಂಬೆಡ್ಡಿಂಗ್‌ಗಳಾಗಿ ಪರಿವರ್ತಿಸಲಾಗುತ್ತದೆ.",

    chromaDescription:
      "ಸೆಮ್ಯಾಂಟಿಕ್ ದಾಖಲೆ ಹಿಂಪಡೆಯುವಿಕೆಗಾಗಿ ಬಳಸುವ ವೆಕ್ಟರ್ ಡೇಟಾಬೇಸ್.",

    mongodbDescription:
      "ದಾಖಲೆ ಮತ್ತು ಅಪ್ಲಿಕೇಶನ್ ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸಲು MongoDB ಇಂಟಿಗ್ರೇಷನ್ ಮಾಡಲಾಗುತ್ತದೆ.",

    legalAnalysis:
      "ಕಾನೂನು ವಿಶ್ಲೇಷಣೆ",
    clausesDetected:
      "ಪತ್ತೆಯಾದ ವಿಧಿಗಳು",
    informationExtracted:
      "ಹೊರತೆಗೆಯಲಾದ ಮಾಹಿತಿ",
    overallRisk:
      "ಒಟ್ಟಾರೆ ಅಪಾಯ",

    riskOverview:
      "ಅಪಾಯ ಅವಲೋಕನ",
    identifiedLegalRisks:
      "AI ವಿಶ್ಲೇಷಣೆಯಿಂದ ಗುರುತಿಸಲಾದ ಸಂಭಾವ್ಯ ಕಾನೂನು ಅಪಾಯಗಳು.",
    risksIdentified:
      "ಗುರುತಿಸಲಾದ ಅಪಾಯಗಳು",

    // =========================================================
    // PHASE 2 - KANNADA
    // =========================================================

    documentComparison:
      "ದಾಖಲೆ ಹೋಲಿಕೆ",

    compareDocumentVersions:
      "ಒಪ್ಪಂದದ ಎರಡು ಆವೃತ್ತಿಗಳನ್ನು ಹೋಲಿಸಿ, ಸೇರಿಸಲಾದ, ತೆಗೆದುಹಾಕಲಾದ ಅಥವಾ ಬದಲಾದ ವಿಷಯಗಳನ್ನು ನೋಡಿ.",

    versionA:
      "ಆವೃತ್ತಿ A",

    versionB:
      "ಆವೃತ್ತಿ B",

    comparing:
      "ಹೋಲಿಸಲಾಗುತ್ತಿದೆ...",

    compareDocuments:
      "ದಾಖಲೆಗಳನ್ನು ಹೋಲಿಸಿ",

    selectBothDocuments:
      "ದಯವಿಟ್ಟು ಎರಡೂ ದಾಖಲೆ ಆವೃತ್ತಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

    comparisonFailed:
      "ಹೋಲಿಕೆ ವಿಫಲವಾಗಿದೆ.",

    similarity:
      "ಹೋಲಿಕೆ",

    addedSections:
      "ಸೇರಿಸಲಾದ ವಿಭಾಗಗಳು",

    removedSections:
      "ತೆಗೆದುಹಾಕಲಾದ ವಿಭಾಗಗಳು",

    changedSections:
      "ಬದಲಾದ ವಿಭಾಗಗಳು",

    added:
      "ಸೇರಿಸಲಾಗಿದೆ",

    removed:
      "ತೆಗೆದುಹಾಕಲಾಗಿದೆ",

    changed:
      "ಬದಲಾಯಿಸಲಾಗಿದೆ",

    noReplacementBlocks:
      "ಯಾವುದೇ ಬದಲಾವಣೆ ವಿಭಾಗಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",

    none:
      "ಯಾವುದೂ ಇಲ್ಲ",

    old:
      "ಹಳೆಯದು",

    new:
      "ಹೊಸದು",

    // Legal RAG
    legalRAG:
      "ಕಾನೂನು RAG",

    legalRAGDescription:
      "ಕಾಯಿದೆಗಳು, ನಿಯಮಗಳು, ಸೆಕ್ಷನ್‌ಗಳು ಮತ್ತು ಕಾನೂನು ವಿಧಿಗಳನ್ನು ಒಳಗೊಂಡ ಪ್ರತ್ಯೇಕ ಕಾನೂನು ಜ್ಞಾನಕೋಶದೊಂದಿಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.",

    legalRAGPlaceholder:
      "ಉದಾಹರಣೆ: ಭಾರತೀಯ ಒಪ್ಪಂದ ಕಾಯಿದೆಯ ಸೆಕ್ಷನ್ 10 ಯಾವುದನ್ನು ಒಳಗೊಂಡಿದೆ?",

    searching:
      "ಹುಡುಕಲಾಗುತ್ತಿದೆ...",

    searchLegalKnowledge:
      "ಕಾನೂನು ಜ್ಞಾನವನ್ನು ಹುಡುಕಿ",

    confidence:
      "ವಿಶ್ವಾಸಾರ್ಹತೆ",

    sources:
      "ಮೂಲಗಳು",

    general:
      "ಸಾಮಾನ್ಯ",

    page:
      "ಪುಟ",

    // Government Document Explainer
    governmentDocumentExplainer:
      "ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ದಾಖಲೆ ವಿವರಣೆ",

    governmentDocumentExplainerDescription:
      "ಸೂಚನೆ, ಆದೇಶ ಅಥವಾ ಸರ್ಕಾರಿ ದಾಖಲೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಸರಳ ವಿವರಣೆ ಮತ್ತು ಮುಂದಿನ ಕ್ರಮಗಳ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಪಡೆಯಿರಿ.",

    selectGovernmentDocument:
      "ದಯವಿಟ್ಟು ಮೊದಲು ಸರ್ಕಾರಿ ಸೂಚನೆ ಅಥವಾ ಆದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

    explaining:
      "ವಿವರಿಸಲಾಗುತ್ತಿದೆ...",

    explainDocument:
      "ದಾಖಲೆಯನ್ನು ವಿವರಿಸಿ",

    simpleExplanationActionGuide:
      "ಸರಳ ವಿವರಣೆ + ಕ್ರಮಗಳ ಮಾರ್ಗದರ್ಶಿ",

    // Notifications
    karnatakaNotifications:
      "ಕರ್ನಾಟಕ ಅಧಿಸೂಚನೆಗಳು",

    notificationsDescription:
      "ಪ್ರಸ್ತುತ ಪ್ರಾಜೆಕ್ಟ್‌ನಲ್ಲಿ ಸಂರಚಿಸಲಾದ ಅಧಿಕೃತ ಮೂಲದ ಅಧಿಸೂಚನೆ ಲಿಂಕ್‌ಗಳು.",

    searchNotifications:
      "ಅಧಿಸೂಚನೆಗಳನ್ನು ಹುಡುಕಿ",

    search:
      "ಹುಡುಕಿ",

    openOfficialSource:
      "ಅಧಿಕೃತ ಮೂಲವನ್ನು ತೆರೆಯಿರಿ",

    // Retrieval Metrics
    ragRetrievalMetrics:
      "RAG ಹಿಂಪಡೆಯುವಿಕೆ ಮಾನದಂಡಗಳು",

    retrievalMetricsDescription:
      "ಲೇಬಲ್ ಮಾಡಲಾದ ಹಿಂಪಡೆಯುವಿಕೆ ಪ್ರಕರಣಗಳಿಂದ ಲೆಕ್ಕಹಾಕಲಾದ ಮೌಲ್ಯಮಾಪನ ಮಾನದಂಡಗಳು.",

    precisionAtK:
      "Precision@K",

    recallAtK:
      "Recall@K",

    mrr:
      "MRR",

    evaluationCases:
      "ಮೌಲ್ಯಮಾಪನ ಪ್ರಕರಣಗಳು",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem("appLanguage") || "en"
  );

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("appLanguage", newLanguage);
  };

  const t = (key) => {
    return (
      translations[language]?.[key] ||
      translations.en[key] ||
      key
    );
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}