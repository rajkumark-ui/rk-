/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Sprout, 
  Sparkles, 
  BookOpen, 
  Calendar, 
  ShieldAlert, 
  CheckCircle, 
  Upload, 
  Clipboard, 
  HelpCircle, 
  User, 
  Search, 
  AlertTriangle, 
  Info, 
  RefreshCw, 
  ChevronRight, 
  ArrowRight, 
  Printer, 
  Download,
  Flame,
  Check,
  MapPin,
  Stethoscope,
  Heart,
  Briefcase
} from "lucide-react";
import { DISEASES_DATABASE, PREVENTION_TIMELINE } from "./diseaseData";
import { Disease, Severity, DiagnosisResult, PreventionTask, UserHistoryItem, UserProfile } from "./types";
import Navigation from "./components/Navigation";
import SprayCalculator from "./components/SprayCalculator";

// Predefined high-contrast emoji representations for sample presets to allow seamless interactive dry runs
const SAMPLE_PRESETS = [
  {
    id: "anthracnose",
    name: "Anthracnose Stain",
    sub: "Fungal attack spotting",
    color: "border-red-200 bg-red-50 text-red-700",
    emoji: "🥭",
    description: "Characterized by dark, tear-stained necrotic lesions on ripe skin.",
    severity: "High"
  },
  {
    id: "powdery_mildew",
    name: "Powdery Mildew",
    sub: "Blossom panicle coat",
    color: "border-amber-200 bg-amber-50 text-amber-700",
    emoji: "🌸",
    description: "Chalky white spores rotting early flower segments.",
    severity: "Medium"
  },
  {
    id: "bacterial_spot",
    name: "Bacterial Black Spot",
    sub: "Raised star-shaped cankers",
    color: "border-rose-200 bg-rose-50 text-rose-700",
    emoji: "🍃",
    description: "Angular black lesions framed by yellowish halos on foliage.",
    severity: "High"
  },
  {
    id: "stem_rot",
    name: "Stem End Rot",
    sub: "Ripe post-harvest decay",
    color: "border-orange-200 bg-orange-50 text-orange-700",
    emoji: "🪵",
    description: "Mushy, water-soaked dark circles creeping down from the button.",
    severity: "Medium"
  },
  {
    id: "sooty_mould",
    name: "Sooty Mould Coating",
    sub: "Superficial insect soot",
    color: "border-slate-200 bg-slate-100 text-slate-700",
    emoji: "🌿",
    description: "Velvet-black superficial debris feeding on sugary leafhopper sap.",
    severity: "Low"
  },
  {
    id: "healthy",
    name: "Healthy Mango",
    sub: "Optimal pristine specimen",
    color: "border-emerald-200 bg-emerald-50 text-emerald-700",
    emoji: "☀️",
    description: "Lustrous, dynamic green-yellow skin lacking any visual lesion.",
    severity: "None"
  }
];

export default function App() {
  // Navigation & User Profile UI states
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>({
    name: "Haleem Farmer",
    email: "haleem_farm@example.com",
    role: "Farmer",
    location: "Queensland Mango Belt, AU"
  });

  // Temporary sign-in form states
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authRole, setAuthRole] = useState<UserProfile["role"]>("Farmer");
  const [authLocation, setAuthLocation] = useState("");

  // Server health state (Checks if Gemini API Key is wired)
  const [apiStatus, setApiStatus] = useState<{
    status: string;
    geminiKeyConfigured: boolean;
    timestamp: string;
  } | null>(null);

  // Diagnostic Lab states
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [currentProgressLabel, setCurrentProgressLabel] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploadedImageBase64, setUploadedImageBase64] = useState<string | null>(null);
  const [uploadedImageMimeType, setUploadedImageMimeType] = useState<string>("image/jpeg");
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [diagError, setDiagError] = useState<string | null>(null);

  // User History Archive
  const [history, setHistory] = useState<UserHistoryItem[]>([
    {
      id: "hist_1",
      timestamp: "2026-05-28T10:14:00Z",
      diseaseName: "Anthracnose",
      confidence: 0.95,
      isHealthy: false,
      severity: Severity.HIGH
    },
    {
      id: "hist_2",
      timestamp: "2026-05-24T16:30:00Z",
      diseaseName: "Healthy Mango Fruit",
      confidence: 0.98,
      isHealthy: true,
      severity: Severity.NONE
    }
  ]);

  // Seasonal Care Planner states
  const [plannerTasks, setPlannerTasks] = useState<PreventionTask[]>(PREVENTION_TIMELINE);
  const [activeTaskFilter, setActiveTaskFilter] = useState<string>("All");

  // Disease Library search states
  const [libraryQuery, setLibraryQuery] = useState<string>("");
  const [selectedLibraryDisease, setSelectedLibraryDisease] = useState<Disease | null>(DISEASES_DATABASE[0]);

  // Solution toggles on Diagnostic Results
  const [treatmentMethodMode, setTreatmentMethodMode] = useState<"organic" | "chemical">("organic");

  // Fetch API status on mount
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setApiStatus(data))
      .catch((err) => console.warn("Failed checking express server status:", err));
  }, []);

  // Multi-stage scan progress effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAnalyzing) {
      interval = setInterval(() => {
        setAnalysisProgress((prev) => {
          const next = prev + 5;
          if (next >= 100) {
            clearInterval(interval);
            return 100;
          }
          
          // Trigger charming, agronomist progressive telemetry statements
          if (next < 25) {
            setCurrentProgressLabel("Calibrating optical crop sensors & alignment matrices...");
          } else if (next < 50) {
            setCurrentProgressLabel("Scanning leaf-cuticle & rind layer RGB histograms...");
          } else if (next < 75) {
            setCurrentProgressLabel("Evaluating micro-pathogen spore features via AI neural maps...");
          } else {
            setCurrentProgressLabel("Cross-referencing global phytomedicine treatment databanks...");
          }

          return next;
        });
      }, 90);
    } else {
      setAnalysisProgress(0);
      setCurrentProgressLabel("");
    }
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  // Handle Drag & Drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file (PNG, JPG, or WEBP).");
      return;
    }
    setUploadedImageMimeType(file.type);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setUploadedImageBase64(event.target.result as string);
        setSelectedPresetId(null); // Clear preset to prioritize user uploaded image
        setDiagnosis(null);
        setDiagError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Submit diagnosis request to Server
  const handleRunAnalysis = async () => {
    if (!uploadedImageBase64 && !selectedPresetId) {
      setDiagError("Please capture/upload a mango crop image or select a pre-loaded specimen from below.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setDiagnosis(null);
    setDiagError(null);

    try {
      // Extract base64 clean data string
      let payloadBase64 = "";
      if (uploadedImageBase64) {
        payloadBase64 = uploadedImageBase64.replace(/^data:image\/\w+;base64,/, "");
      }

      const response = await fetch("/api/detect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: payloadBase64 || "PRESET_SIMULATION",
          mimeType: uploadedImageMimeType,
          presetId: selectedPresetId || undefined
        }),
      });

      if (!response.ok) {
        throw new Error(`Pathological classification server error: ${response.statusText}`);
      }

      const reportData: DiagnosisResult = await response.json();
      
      // Wait shortly for the visual progress ring to hit 100%
      setTimeout(() => {
        setDiagnosis({
          ...reportData,
          timestamp: new Date().toISOString()
        });
        
        // Save scan in local history log
        const newHistItem: UserHistoryItem = {
          id: `hist_${Date.now()}`,
          timestamp: new Date().toISOString(),
          diseaseName: reportData.diseaseName,
          confidence: reportData.confidence,
          isHealthy: reportData.isHealthy,
          severity: reportData.severity
        };
        setHistory(prev => [newHistItem, ...prev]);
        setIsAnalyzing(false);
      }, 500);

    } catch (err: any) {
      console.error(err);
      setDiagError(err.message || "Failed to reach diagnostic servers. Please check connectivity.");
      setIsAnalyzing(false);
    }
  };

  // Preset quick-selection handler
  const selectPresetSpecimen = (presetId: string) => {
    setSelectedPresetId(presetId);
    setUploadedImageBase64(null); // Clear manual upload when choosing library preset
    setDiagnosis(null);
    setDiagError(null);
  };

  // Toggle tasks in Care Planner
  const toggleTaskCompletion = (taskId: string) => {
    setPlannerTasks(prev => 
      prev.map(task => 
        task.id === taskId 
          ? { ...task, completed: !task.completed } 
          : task
      )
    );
  };

  // Auth Submit Simulator
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authName.trim()) return;

    setUser({
      name: authName,
      email: authEmail || "grower@example.com",
      role: authRole,
      location: authLocation || "Global Agro Belt"
    });
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Filtered task timeline list
  const filteredTasks = activeTaskFilter === "All" 
    ? plannerTasks 
    : plannerTasks.filter(t => t.season.toLowerCase().includes(activeTaskFilter.toLowerCase()) || t.difficulty === activeTaskFilter);

  // Calculates the health protection index of the orchard based on checked off tasks
  const completedCount = plannerTasks.filter(t => t.completed).length;
  const healthShieldScore = Math.round((completedCount / plannerTasks.length) * 100);

  // Filtered diseases for Library
  const filteredDiseases = DISEASES_DATABASE.filter(d => 
    d.name.toLowerCase().includes(libraryQuery.toLowerCase()) || 
    d.scientificName.toLowerCase().includes(libraryQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 md:pb-0" id="main-application-frame">
      {/* Sticky beautiful Navigator */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user} 
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* TAB 1: HOME PAGE */}
        {activeTab === "home" && (
          <div className="space-y-12 animate-fade-in" id="view-home">
            
            {/* Elegant Premium Hero Banner */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-amber-950 text-white shadow-xl">
              {/* Absolutes for organic ambient glows */}
              <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl ambient-glow"></div>
              <div className="absolute bottom-[-100px] right-[-50px] h-96 w-96 rounded-full bg-amber-500/10 blur-3xl ambient-glow"></div>

              <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-20 max-w-3xl space-y-6">
                <div className="inline-flex items-center space-x-2 rounded-full bg-emerald-800/40 border border-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Real-time Crop Diagnostics Framework</span>
                </div>
                
                <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-5xl leading-tight">
                  Protect Your Harvest with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200">Precise AI Pathology</span>
                </h2>
                
                <p className="text-base sm:text-lg text-emerald-100/90 font-light leading-relaxed">
                  Identify and treat mango leaf & fruit diseases instantly. Just capture a photo or tap a crop specimen to run our state-of-the-art phytomedical analysis. Developed for smart orchard growers and agronomists.
                </p>

                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => setActiveTab("detector")}
                    id="hero-btn-scan"
                    className="flex items-center space-x-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-emerald-950 font-bold px-6 py-3.5 shadow-md active:scale-95 transition"
                  >
                    <Sparkles className="h-5 w-5 text-emerald-900" />
                    <span>Open AI Diagnostics Lab</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("library")}
                    id="hero-btn-library"
                    className="flex items-center space-x-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-5 py-3.5 text-sm font-semibold text-white tracking-wide active:scale-95 transition"
                  >
                    <BookOpen className="h-4.5 w-4.5 text-emerald-300" />
                    <span>Browse Disease Index</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Stats & Alerts Dashboard widgets */}
            <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" id="home-dashboard-widgets">
              
              <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-850 uppercase tracking-wider">Active Region</span>
                  <div className="rounded-lg bg-emerald-100 p-1.5 text-emerald-800">
                    <MapPin className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{user?.location || "Not Registered"}</h4>
                  <p className="text-xs text-emerald-850">Tailored regional bio-threat advisory feed</p>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-850 uppercase tracking-wider">Health Shield Score</span>
                  <div className="rounded-lg bg-amber-150 p-1.5 text-amber-700">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-emerald-950">{healthShieldScore}% Prepared</h4>
                  {/* Small progress meter */}
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5">
                    <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${healthShieldScore}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-850 uppercase tracking-wider">AI API Core Connection</span>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    apiStatus?.geminiKeyConfigured ? "bg-emerald-50 text-emerald-700" : "bg-neutral-100 text-neutral-600"
                  }`}>
                    {apiStatus?.geminiKeyConfigured ? "Live Gemini Model" : "Phyto-Simulator"}
                  </span>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800">
                    {apiStatus?.geminiKeyConfigured ? "Authenticated & Bound" : "Agronomy Simulation Active"}
                  </h4>
                  <p className="text-[10px] leading-tight text-slate-500 mt-1">
                    {apiStatus?.geminiKeyConfigured 
                      ? "Direct path to Gemini 3.5 Flash for user uploaded images." 
                      : "Using rich plant pathologists database fallback."}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-rose-950/10 bg-gradient-to-br from-rose-50 to-amber-50 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-800 uppercase tracking-wider">Threat Watch Alert</span>
                  <div className="rounded-full bg-rose-500 p-1 text-white animate-pulse">
                    <ShieldAlert className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-rose-950 leading-tight">High Anthracnose Susceptibility</h4>
                  <p className="text-[11px] font-medium text-rose-800/85 mt-1">
                    Warm monsoonal wind & early mist detected in your zone. Spore trigger risk is 86%. Check blossom panicles!
                  </p>
                </div>
              </div>

            </section>

            {/* Step-by-Step Educational Segment */}
            <div className="space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h3 className="font-serif text-2xl font-bold text-emerald-950">How the AI Diagnostics Lab Works</h3>
                <p className="text-sm text-slate-600">
                  Follow three streamlined agricultural steps to inspect your crops and execute clinical treatments.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                {[
                  {
                    step: "01",
                    title: "Select or Upload Photo",
                    body: "Provide a clear close-up picture of the infected mango shell, twig, or leaf. Alternatively, tap one of our pre-configured crop specimen presets below.",
                    accent: "border-teal-500/20 hover:border-teal-500/40"
                  },
                  {
                    step: "02",
                    title: "Advanced Phytomedical Scan",
                    body: "The neural network analyzes morphological attributes, lesions, halos, and mold vectors, evaluating specific disease syndromes with high confidence scores.",
                    accent: "border-amber-500/20 hover:border-amber-500/40"
                  },
                  {
                    step: "03",
                    title: "Access Pathological Report",
                    body: "Receive a professional laboratory dossier containing clear diagnoses, botanical descriptions, symptoms confirmation, and dynamic organic vs. chemical remedy plans.",
                    accent: "border-emerald-500/20 hover:border-emerald-500/40"
                  }
                ].map((item, idx) => (
                  <div key={idx} className={`relative rounded-2xl border bg-white p-6 space-y-4 shadow-sm transition-all hover:shadow-md ${item.accent}`}>
                    <div className="text-3xl font-black text-slate-100 absolute right-4 top-2 select-none">{item.step}</div>
                    <h4 className="text-base font-bold text-emerald-950">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Preset Specimens Gallery */}
            <div className="space-y-4 rounded-3xl bg-emerald-950/5 border border-emerald-900/5 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-emerald-950">Test Drive Pre-loaded Mango Specimen Presets</h3>
                  <p className="text-xs text-slate-600">No photos handy? Pick one of our high-fidelity pathological specimens to inspect immediately.</p>
                </div>
                <button
                  onClick={() => setActiveTab("detector")}
                  className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-850 hover:text-emerald-950 transition"
                >
                  <span>Go to Diagnostics Lab</span>
                  <ArrowRight className="h-3.5 w-3.5 animate-bounce-horizontal" />
                </button>
              </div>

              <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6 pt-2">
                {SAMPLE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    id={`home-preset-${p.id}`}
                    onClick={() => {
                      selectPresetSpecimen(p.id);
                      setActiveTab("detector");
                    }}
                    className="flex flex-col items-center justify-between text-center rounded-xl border border-slate-200/80 bg-white p-4 hover:border-emerald-700/35 hover:shadow-md transition active:scale-95 group"
                  >
                    <span className="text-3xl filter drop-shadow group-hover:scale-110 transition duration-300">{p.emoji}</span>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-bold text-slate-900 leading-tight group-hover:text-emerald-800">{p.name}</p>
                      <p className="text-[9px] text-slate-500 leading-none">{p.sub}</p>
                    </div>
                    <span className={`inline-block mt-2.5 rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase ${
                      p.severity === "High" ? "bg-red-50 text-red-650" :
                      p.severity === "Medium" ? "bg-amber-50 text-amber-650" :
                      p.severity === "Low" ? "bg-blue-50 text-blue-650" : "bg-emerald-50 text-emerald-700"
                    }`}>
                      {p.severity} Risk
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Alert Warning Disclaimer */}
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start space-x-3 text-amber-900 text-xs leading-relaxed">
              <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Agronomist Disclaimer:</span> While the MangoPulse artificial intelligence classification software maintains extensive verification standards, results are intended for regional preventative advisory guidance. Consult local certified plant pathologists or agricultural extension officers before applying heavy chemical controls or burning established canopies.
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: AI DIAGNOSTIC LAB */}
        {activeTab === "detector" && (
          <div className="space-y-8 animate-fade-in" id="view-detector">
            
            {/* Main diagnostic header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <h2 className="font-serif text-2.5xl font-black text-emerald-950 sm:text-3xl">AI Phytosanitary Diagnostic Lab</h2>
                <p className="text-xs sm:text-sm text-slate-650">
                  Analyze crop images via real-time computer vision pathogens classification modules.
                </p>
              </div>
              
              {/* Reset analyzer settings */}
              {(uploadedImageBase64 || selectedPresetId || diagnosis) && (
                <button
                  id="btn-clear-lab"
                  onClick={() => {
                    setUploadedImageBase64(null);
                    setSelectedPresetId(null);
                    setDiagnosis(null);
                    setDiagError(null);
                  }}
                  className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Reset Lab Chamber</span>
                </button>
              )}
            </div>

            {/* Fallback API Key Alert Box */}
            {!apiStatus?.geminiKeyConfigured && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200/50 p-4.5 space-y-2 text-emerald-950">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-850">
                  <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-ping"></span>
                  <span>Interactive Clinical Sandbox Active</span>
                </div>
                <p className="text-xs leading-relaxed text-emerald-950/80">
                  Because no custom <code className="font-mono bg-emerald-150/40 px-1 py-0.5 rounded text-[11px] text-emerald-900">GEMINI_API_KEY</code> is configured in the environment, the local Server is loaded with our offline Pathogen Classification Engine & preset selectors. Choosing any sample preset below simulates complete optical diagnostics with genuine agronomist report outcomes!
                </p>
              </div>
            )}

            {/* Diagnostic Hub Grid */}
            <div className="grid gap-8 lg:grid-cols-12">
              
              {/* Left Column: Image Area & Preset Selection (7 Span) */}
              <div className="lg:col-span-6 space-y-6">
                
                {/* Visual Frame */}
                <div className="rounded-2xl border-2 border-dashed border-emerald-900/10 bg-white/50 p-4 shadow-sm">
                  
                  {/* Outer Drag Zone */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`relative flex flex-col items-center justify-center rounded-xl p-8 transition-all min-h-[300px] text-center ${
                      dragActive ? "bg-emerald-55 border-emerald-600 scale-[1.01]" : "hover:bg-white"
                    }`}
                  >
                    {/* Glowing effect inside scanner */}
                    {isAnalyzing && (
                      <div className="absolute inset-0 bg-emerald-900/5 backdrop-blur-[1px] rounded-xl flex flex-col items-center justify-center z-20 space-y-4">
                        {/* Interactive Scope ring */}
                        <div className="relative h-24 w-24">
                          <div className="absolute inset-0 rounded-full border-4 border-emerald-700 border-t-amber-500 animate-spin"></div>
                          <div className="absolute inset-3 rounded-full border border-dashed border-emerald-800 animate-pulse"></div>
                          <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-black text-emerald-800">
                            {analysisProgress}%
                          </span>
                        </div>
                        <div className="max-w-xs space-y-1 px-4">
                          <p className="text-xs font-bold text-emerald-950">Analyzing Specimen...</p>
                          <p className="text-[10px] text-emerald-800/85 font-mono italic leading-dense animate-pulse">
                            {currentProgressLabel}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Default prompt state inside Scope */}
                    {!uploadedImageBase64 && !selectedPresetId && (
                      <div className="space-y-4">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 shadow-inner">
                          <Upload className="h-6 w-6 stroke-[1.8]" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            Drag and drop your mango photo here
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Supports PNG, JPG, or WEBP closeup shots
                          </p>
                        </div>
                        <div className="inline-flex items-center space-x-2">
                          <span className="h-px bg-slate-200 w-8"></span>
                          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">or</span>
                          <span className="h-px bg-slate-200 w-8"></span>
                        </div>
                        <div>
                          <label className="cursor-pointer inline-flex items-center space-x-1.5 rounded-xl bg-emerald-900/10 hover:bg-emerald-900/15 text-emerald-950 text-xs font-bold px-4 py-2.5 active:scale-95 transition">
                            <span>Browse Device Storage</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleFileInputChange}
                            />
                          </label>
                        </div>
                      </div>
                    )}

                    {/* User Upload Preview */}
                    {uploadedImageBase64 && (
                      <div className="space-y-4 w-full">
                        <div className="relative mx-auto max-h-[320px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                          <img
                            src={uploadedImageBase64}
                            alt="User custom uploaded specimen"
                            className="object-contain max-h-[300px] w-auto max-w-full"
                          />
                        </div>
                        <p className="text-xs text-slate-500 font-mono">
                          Image Buffer: {uploadedImageMimeType} - Click 'Run AI Pathological Scan' to diagnose
                        </p>
                      </div>
                    )}

                    {/* Preset Specimen Selection State */}
                    {selectedPresetId && (
                      <div className="space-y-5 w-full">
                        {(() => {
                          const preset = SAMPLE_PRESETS.find(p => p.id === selectedPresetId);
                          return (
                            <div className="p-6 bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-xl space-y-4 max-w-sm mx-auto">
                              <span className="block text-5.5xl filter drop-shadow">{preset?.emoji}</span>
                              <div>
                                <h4 className="text-base font-bold text-slate-900">{preset?.name}</h4>
                                <p className="text-xs text-emerald-850 italic font-mono mt-0.5">{preset?.sub}</p>
                              </div>
                              <p className="text-xs font-medium text-slate-650 bg-white p-2.5 rounded-lg border border-slate-100 italic leading-relaxed">
                                "{preset?.description}"
                              </p>
                              <div className="inline-flex items-center space-x-1.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-semibold tracking-wider px-2 py-0.5 uppercase">
                                <span>Preview Ready</span>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}

                  </div>
                </div>

                {/* Specimen Presets Selector inside Lab Tab */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-650 uppercase tracking-widest">Select Lab Sample specimen</h4>
                  <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-3">
                    {SAMPLE_PRESETS.map((p) => {
                      const isSelected = selectedPresetId === p.id;
                      return (
                        <button
                          key={p.id}
                          id={`lab-specimen-selector-${p.id}`}
                          onClick={() => selectPresetSpecimen(p.id)}
                          className={`flex items-center space-x-2.5 rounded-xl border p-2.5 text-left transition duration-200 text-xs ${
                            isSelected 
                              ? "border-emerald-800 bg-emerald-50 text-emerald-950 font-bold shadow-sm" 
                              : "border-slate-200 bg-white hover:border-slate-350 text-slate-700"
                          }`}
                        >
                          <span className="text-2xl">{p.emoji}</span>
                          <div className="leading-tight truncate">
                            <p className="truncate font-semibold">{p.name}</p>
                            <p className="text-[10px] text-slate-550 truncate">{p.severity} Risk</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Diagnose Trigger button */}
                <button
                  id="btn-trigger-diagnose"
                  disabled={isAnalyzing || (!uploadedImageBase64 && !selectedPresetId)}
                  onClick={handleRunAnalysis}
                  className={`w-full flex items-center justify-center space-x-2.5 rounded-xl py-4 font-bold text-base transition-all ${
                    isAnalyzing
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : (!uploadedImageBase64 && !selectedPresetId)
                      ? "bg-slate-100 text-slate-450 border border-slate-200 cursor-not-allowed"
                      : "bg-gradient-to-r from-emerald-800 to-emerald-950 hover:from-emerald-900 hover:to-emerald-1000 text-white shadow-md active:scale-99"
                  }`}
                >
                  <Sparkles className="h-5.5 w-5.5" />
                  <span>
                    {isAnalyzing ? "Processing Diagnostic Pipeline..." : "Run AI Pathological Scan"}
                  </span>
                </button>

                {/* Error Banner if any */}
                {diagError && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200/60 p-4 text-xs text-rose-850 flex items-start space-x-3">
                    <AlertTriangle className="h-4.5 w-4.5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Execution Error: </span>
                      {diagError}
                    </div>
                  </div>
                )}

              </div>

              {/* Right Column: Lab Dossier Phytosanitary Report (6 Span) */}
              <div className="lg:col-span-6">
                
                {diagnosis ? (
                  <div className="rounded-2xl border border-emerald-900/10 bg-white p-5 sm:p-6 shadow-sm space-y-6 animate-fade-in" id="lab-report-card">
                    
                    {/* Report Header */}
                    <div className="border-b border-emerald-900/5 pb-4 space-y-1.5 relative">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest font-mono">
                          Phytosanitary State Dossier
                        </span>
                        
                        {/* Confidence Indicator Dial pill */}
                        <div className="inline-flex items-center space-x-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          <Stethoscope className="h-3 w-3" />
                          <span>AI Conf. {Math.round(diagnosis.confidence * 100)}%</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-2 pt-1">
                        <h3 className="font-serif text-2xl font-black text-rose-955 leading-none">
                          {diagnosis.diseaseName}
                        </h3>
                        <span className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                          diagnosis.severity === "High" ? "bg-red-100 text-red-850" :
                          diagnosis.severity === "Medium" ? "bg-amber-100 text-amber-850" :
                          diagnosis.severity === "Low" ? "bg-blue-150 text-blue-800" :
                          "bg-emerald-100 text-emerald-800"
                        }`}>
                          {diagnosis.severity} Severity
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 font-mono italic">
                        {diagnosis.scientificName}
                      </p>

                      {/* Simulation Watermark label if appropriate */}
                      {diagnosis.isSimulation && (
                        <div className="absolute top-[-8px] right-[-8px] rotate-12 bg-amber-500/10 text-amber-700 border border-amber-500/20 text-[8px] font-black tracking-widest px-1 py-0.5 rounded uppercase">
                          Sandbox Result
                        </div>
                      )}
                    </div>

                    {/* Scientific Overview */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                        <Info className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Clinical Pathological Overview</span>
                      </h4>
                      <p className="text-xs text-slate-650 leading-relaxed bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                        {diagnosis.description}
                      </p>
                    </div>

                    {/* Manifested Symptoms Checkbox log */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Observed Symptoms / Identifiers</h4>
                      <div className="space-y-1.5">
                        {diagnosis.symptoms.map((sym, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-xs text-slate-650">
                            <span className="text-emerald-700 font-bold shrink-0 mt-0.5">✓</span>
                            <span>{sym}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Biological Pathogen Cause */}
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Root Microbiological Cause</h4>
                      <div className="rounded-lg bg-orange-50/30 border border-orange-100 p-3">
                        <p className="text-xs text-amber-950 font-medium leading-relaxed leading-snug">
                          {diagnosis.cause}
                        </p>
                      </div>
                    </div>

                    {/* DUAL METHOD TREATMENT SWITCH (ORGANIC vs. CHEMICAL) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider">Treatment Recommendation Engine</h4>
                        {/* Selector Tabs */}
                        <div className="inline-flex rounded-lg bg-slate-100 p-0.5" id="treatment-type-toggles">
                          <button
                            id="btn-treatment-organic"
                            onClick={() => setTreatmentMethodMode("organic")}
                            className={`rounded-md px-2.5 py-1 text-[10px] font-bold transition-all ${
                              treatmentMethodMode === "organic" 
                                ? "bg-white text-emerald-950 shadow-xs" 
                                : "text-slate-500 hover:text-slate-900"
                            }`}
                          >
                            Organic/Bio
                          </button>
                          <button
                            id="btn-treatment-chemical"
                            onClick={() => setTreatmentMethodMode("chemical")}
                            className={`rounded-md px-2.5 py-1 text-[10px] font-bold transition-all ${
                              treatmentMethodMode === "chemical" 
                                ? "bg-white text-emerald-950 shadow-xs" 
                                : "text-slate-500 hover:text-slate-900"
                            }`}
                          >
                            Chemical
                          </button>
                        </div>
                      </div>

                      {treatmentMethodMode === "organic" ? (
                        <div className="rounded-xl border border-emerald-950/10 bg-emerald-500/5 p-4.5 space-y-3 animate-fade-in" id="organic-treatments-box">
                          <p className="text-[11px] font-semibold text-emerald-800">
                            🌿 Certified Agro-Biological & Cultural Controls
                          </p>
                          <ul className="space-y-2 text-xs text-slate-700">
                            {diagnosis.treatmentOrganic.map((trt, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <span className="text-emerald-700 font-bold text-[13px] shrink-0">●</span>
                                <span>{trt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-rose-950/10 bg-rose-500/5 p-4.5 space-y-3 animate-fade-in" id="chemical-treatments-box">
                          <p className="text-[11px] font-semibold text-rose-800">
                            ⚠️ Professional chemical Compound Application Protocols
                          </p>
                          <ul className="space-y-2 text-xs text-slate-700">
                            {diagnosis.treatmentChemical.map((trt, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <span className="text-rose-600 font-bold text-[13px] shrink-0">■</span>
                                <span>{trt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Pre-season Sanctions */}
                    <div className="space-y-2 border-t border-slate-150 pt-4">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Preventative Recommendations</h4>
                      <ul className="space-y-1.5 text-xs text-slate-650">
                        {diagnosis.prevention.map((pt, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="text-amber-500 font-semibold shrink-0">✦</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Printable utility section inside Report Card */}
                    <div className="flex gap-2.5 pt-3">
                      <button
                        onClick={() => window.print()}
                        className="flex-1 inline-flex items-center justify-center space-x-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 active:scale-95 transition"
                      >
                        <Printer className="h-4 w-4 text-slate-555" />
                        <span>Print Diagnostic Report</span>
                      </button>
                      <button
                        onClick={() => {
                          const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(diagnosis, null, 2));
                          const downloadAnchor = document.createElement('a');
                          downloadAnchor.setAttribute("href", dataStr);
                          downloadAnchor.setAttribute("download", `phytosanitary_report_${diagnosis.id}.json`);
                          document.body.appendChild(downloadAnchor);
                          downloadAnchor.click();
                          downloadAnchor.remove();
                        }}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 p-2.5 text-slate-800 active:scale-95 transition"
                        title="Download raw pathology database file"
                      >
                        <Download className="h-4.5 w-4.5" />
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center flex flex-col items-center justify-center min-h-[450px] space-y-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                      <Clipboard className="h-8 w-8 stroke-[1.3]" />
                    </div>
                    <div className="space-y-1 max-w-sm">
                      <h3 className="text-base font-bold text-slate-800">Chamber Ready for Alignment</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        To receive a pathology report, kindly upload a fresh crop photo or select one of the interactive simulated specimen triggers.
                      </p>
                    </div>
                    {/* Tiny stats overview placeholder */}
                    <div className="pt-2 w-full max-w-xs grid grid-cols-2 gap-4 border-t border-slate-100 mt-4 text-left">
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase text-slate-400 font-semibold">My Lab Inspections</span>
                        <p className="text-lg font-bold text-slate-800 font-mono">{history.length} scans</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase text-slate-400 font-semibold">Orchard Status</span>
                        <p className="text-lg font-bold text-emerald-700 flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-emerald-550 animate-pulse"></span>
                          <span>Monitored</span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* Diagnostic History Panel */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-emerald-950">Orchard Inspection Log</h3>
                  <p className="text-xs text-slate-500">Your localized crop analysis history in this browser session</p>
                </div>
                <span className="text-xs font-mono text-slate-400">Archived: {history.length}</span>
              </div>

              {history.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {history.map((hist) => {
                    const isHigh = hist.severity === Severity.HIGH;
                    const isMed = hist.severity === Severity.MEDIUM;
                    return (
                      <div key={hist.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0 text-xs">
                        <div className="space-y-1">
                          <p className="font-bold text-slate-900">{hist.diseaseName}</p>
                          <p className="text-[10px] text-slate-400 font-mono">
                            {new Date(hist.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold ${
                            hist.isHealthy ? "bg-emerald-50 text-emerald-700" :
                            isHigh ? "bg-red-50 text-red-700" :
                            isMed ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"
                          }`}>
                            {hist.severity === Severity.NONE ? "Healthy" : `${hist.severity} severity`}
                          </span>
                          <span className="font-mono text-slate-500 font-semibold">{Math.round(hist.confidence * 100)}% Match</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-center text-xs text-slate-400 py-4">No inspection histories recorded yet.</p>
              )}
            </div>

          </div>
        )}

        {/* TAB 3: DISEASE ENCYCLOPEDIA (LIBRARY) */}
        {activeTab === "library" && (
          <div className="space-y-8 animate-fade-in" id="view-library">
            
            {/* Library title */}
            <div className="border-b border-emerald-900/10 pb-5 space-y-2">
              <h2 className="font-serif text-2.5xl font-black text-emerald-950 sm:text-3xl">Mango Pathogens Encyclopedia</h2>
              <p className="text-xs sm:text-sm text-slate-650">
                A verified directory of mango pests, fungal, bacterial diseases, symptoms, causes, and sustainable organic interventions.
              </p>
            </div>

            {/* Filter Search block */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch justify-between">
              
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="text"
                  id="library-search-input"
                  placeholder="Query by disease name, pathogen, or symptoms..."
                  value={libraryQuery}
                  onChange={(e) => setLibraryQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs shadow-xs focus:ring-1 focus:ring-emerald-750 focus:border-emerald-750"
                />
              </div>

              {libraryQuery && (
                <button
                  onClick={() => setLibraryQuery("")}
                  className="inline-flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 text-xs font-semibold"
                >
                  Clear filter
                </button>
              )}

            </div>

            {/* Layout for directory */}
            <div className="grid gap-8 lg:grid-cols-12">
              
              {/* Left sidebar: Disease Selection List (4 Span) */}
              <div className="lg:col-span-4 space-y-3">
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">
                  Catalog records ({filteredDiseases.length})
                </span>
                
                <div className="space-y-2.5 max-h-[500px] overflow-auto pr-1">
                  {filteredDiseases.map((disease) => {
                    const isSelected = selectedLibraryDisease?.id === disease.id;
                    const isLow = disease.severity === Severity.LOW;
                    return (
                      <button
                        key={disease.id}
                        id={`library-disease-button-${disease.id}`}
                        onClick={() => setSelectedLibraryDisease(disease)}
                        className={`w-full text-left rounded-xl border p-4.5 transition-all outline-none ${
                          isSelected 
                            ? "border-emerald-800 bg-emerald-500/5 shadow-inner" 
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className={`text-sm font-bold leading-tight ${isSelected ? "text-emerald-950" : "text-slate-800"}`}>
                            {disease.name}
                          </h4>
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                            disease.severity === Severity.HIGH ? "bg-red-50 text-red-700" :
                            disease.severity === Severity.MEDIUM ? "bg-amber-50 text-amber-700" :
                            isLow ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"
                          }`}>
                            {disease.severity}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-450 font-mono italic mt-0.5 truncate">{disease.scientificName}</p>
                        <p className="text-[11px] text-slate-600 line-clamp-2 mt-2 leading-relaxed">
                          {disease.description}
                        </p>
                      </button>
                    );
                  })}

                  {filteredDiseases.length === 0 && (
                    <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-400">
                      No matching pathogen matching your query guidelines found. Please expand searching index.
                    </div>
                  )}
                </div>

              </div>

              {/* Right panel: Active record complete reading pane (8 Span) */}
              <div className="lg:col-span-8">
                {selectedLibraryDisease ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 animate-fade-in" id="library-reading-pane">
                    
                    {/* Header parameters */}
                    <div className="border-b border-slate-100 pb-5 space-y-2">
                      <div className="flex items-center space-x-2 text-[10px] font-bold text-emerald-850 uppercase tracking-widest font-mono">
                        <span>Pathogen Profile Sheet</span>
                        <span>•</span>
                        <span>ID: {selectedLibraryDisease.id}</span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                        <h2 className="font-serif text-3xl font-bold text-slate-900 leading-tight">
                          {selectedLibraryDisease.name}
                        </h2>
                        <span className="text-xs text-slate-500 font-mono italic">
                          ({selectedLibraryDisease.scientificName})
                        </span>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-2">
                        <span className="rounded bg-rose-50 border border-slate-150 text-slate-800 px-2 py-0.5 text-[10px] font-semibold">
                          Severity Class: {selectedLibraryDisease.severity}
                        </span>
                        <span className="rounded bg-emerald-50 border border-slate-150 text-slate-800 px-2 py-0.5 text-[10px] font-semibold">
                          Taxon: Ascomycota Pathogen
                        </span>
                      </div>
                    </div>

                    {/* Full Description */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-805 uppercase tracking-wider">Pathology Summary</h4>
                      <p className="text-xs text-slate-650 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                        {selectedLibraryDisease.description}
                      </p>
                    </div>

                    {/* Symptoms and Markers checklists */}
                    <div className="grid gap-6 sm:grid-cols-2">
                      
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-805 uppercase tracking-wider text-rose-950">
                          Identifiable Symptoms
                        </h4>
                        <div className="space-y-2">
                          {selectedLibraryDisease.symptoms.map((sm, idx) => (
                            <div key={idx} className="flex space-x-2 text-xs text-slate-600 leading-normal">
                              <span className="text-rose-500 shrink-0 select-none">•</span>
                              <span>{sm}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-805 uppercase tracking-wider text-slate-950">
                          Etiology & Triggers
                        </h4>
                        <p className="text-xs text-slate-650 leading-relaxed bg-amber-50/20 p-3.5 rounded-xl border border-amber-500/10">
                          {selectedLibraryDisease.cause}
                        </p>
                      </div>

                    </div>

                    {/* Integrated Pest Management (Treatment recommendations) */}
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <h3 className="font-serif text-lg font-bold text-emerald-950">
                        Integrated Pest Management (IPM) Interventions
                      </h3>

                      <div className="grid gap-4 sm:grid-cols-2">
                        
                        <div className="rounded-xl border border-emerald-900/5 bg-emerald-500/5 p-4.5 space-y-2.5">
                          <h4 className="text-xs font-black text-emerald-850 uppercase tracking-widest flex items-center gap-1.5">
                            <span>🌿 Eco-Cultural & Organic</span>
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-650">
                            {selectedLibraryDisease.treatmentOrganic.map((org, i) => (
                              <li key={i} className="flex">
                                <span className="text-emerald-700 font-bold mr-1.5 select-none">-</span>
                                <span>{org}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-rose-900/5 bg-rose-500/5 p-4.5 space-y-2.5">
                          <h4 className="text-xs font-black text-rose-850 uppercase tracking-widest flex items-center gap-1.5">
                            <span>🧪 Synthetic Fungicides / Antibiotics</span>
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-650">
                            {selectedLibraryDisease.treatmentChemical.map((ch, i) => (
                              <li key={i} className="flex">
                                <span className="text-rose-600 font-bold mr-1.5 select-none">-</span>
                                <span>{ch}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>
                    </div>

                    {/* Critical Prevention list */}
                    <div className="rounded-xl bg-slate-50 p-4 border border-slate-150 space-y-2">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Orchard Spore Sanitation Routine (Outbreak Prevention)
                      </h4>
                      <ul className="grid gap-2 sm:grid-cols-3 text-xs text-slate-600 leading-normal">
                        {selectedLibraryDisease.prevention.map((pv, i) => (
                          <li key={i} className="flex items-start bg-white p-2.5 rounded-lg border border-slate-100">
                            <span className="text-amber-500 mr-1.5 select-none">✦</span>
                            <span>{pv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
                    <BookOpen className="h-10 w-10 text-slate-350 mb-2" />
                    <p className="text-xs text-slate-500">Pick a disease record on the left pane to explore etiology, prevention, and full agronomic report details.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 4: SEASONAL CARE PLANNER */}
        {activeTab === "planner" && (
          <div className="space-y-8 animate-fade-in" id="view-planner">
            
            {/* Title segment */}
            <div className="border-b border-emerald-900/10 pb-5 space-y-2">
              <h2 className="font-serif text-2.5xl font-black text-emerald-950 sm:text-3xl">Seasonal Care & Outbreak Prevention Planner</h2>
              <p className="text-xs sm:text-sm text-slate-650">
                Check off core cultivation parameters throughout the mango tree growth timeline to bolster canopy immunity.
              </p>
            </div>

            {/* Preparation diagnostics overview */}
            <div className="rounded-2xl bg-gradient-to-r from-emerald-900 to-emerald-950 text-white p-6 sm:p-8 shadow-md">
              <div className="grid gap-6 md:grid-cols-12 items-center">
                
                <div className="md:col-span-8 space-y-3">
                  <div className="inline-flex items-center space-x-1.5 rounded-full bg-emerald-800 px-3 py-1 text-xs">
                    <span className="flex h-2 w-2 rounded-full bg-amber-400"></span>
                    <span className="font-medium text-emerald-100 select-none">Active Crop Shield Progress</span>
                  </div>
                  <h3 className="text-2xl font-serif font-black leading-tight">
                    Your Orchard is {healthShieldScore}% Immunized Against Seasonal Spores
                  </h3>
                  <p className="text-xs text-emerald-100/80 leading-relaxed font-light">
                    Completing standard cultural practices like canopy pruning before monsoons, wettable sulfur bud dusting, and hot thermal post-harvest dips dramatically keeps pathogens down. Keep updating this checklist!
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-col items-center justify-center bg-white/5 rounded-xl border border-white/10 p-5 text-center">
                  <span className="text-5xl font-black text-amber-300 font-mono select-none">
                    {completedCount} <span className="text-lg text-emerald-100">/ {plannerTasks.length}</span>
                  </span>
                  <span className="text-[10px] font-bold text-emerald-200 uppercase tracking-widest mt-1">Actions Executed</span>
                  {/* Small badge */}
                  <span className="mt-3 inline-block rounded-full bg-emerald-800 text-emerald-100 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                    {healthShieldScore === 100 ? "Maximum Shield" : "Interventions Advised"}
                  </span>
                </div>

              </div>
            </div>

            {/* Calendar Controls */}
            <div className="space-y-4">
              
              {/* Season Selection filter row */}
              <div className="flex flex-wrap items-center gap-1.5" id="timeline-filters">
                <span className="text-xs font-bold text-slate-450 uppercase tracking-wider mr-2">Season Filters:</span>
                {[
                  { id: "All", label: "All Seasons" },
                  { id: "Pruning", label: "Pre-Flowering" },
                  { id: "Flowering", label: "Bud burst / Bloom" },
                  { id: "Fruit Set", label: "Early Fruit growing" },
                  { id: "Harvesting", label: "Harvest Phase" },
                  { id: "Post-Harvest", label: "Thermal Storage" },
                  { id: "Easy", label: "Easy tasks only" },
                  { id: "Hard", label: "Agronomist (Hard)" }
                ].map((item) => {
                  const isCur = activeTaskFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`timeline-filter-btn-${item.id}`}
                      onClick={() => setActiveTaskFilter(item.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                        isCur 
                          ? "bg-emerald-900 text-white" 
                          : "bg-slate-105 border border-slate-200 text-slate-750 hover:bg-slate-200"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Action List Timeline Cards */}
              <div className="grid gap-4.5" id="timeline-tasks-grid">
                {filteredTasks.map((task) => (
                  <div 
                    key={task.id} 
                    id={`task-item-${task.id}`}
                    onClick={() => toggleTaskCompletion(task.id)}
                    className={`rounded-xl border p-4.5 flex gap-4 transition-all duration-300 cursor-pointer ${
                      task.completed 
                        ? "border-emerald-700/30 bg-emerald-500/5 shadow-inner" 
                        : "border-slate-200 bg-white hover:border-slate-350 hover:shadow-xs"
                    }`}
                  >
                    {/* Tick Checkbox representation */}
                    <div className="shrink-0 pt-0.5">
                      <div className={`h-6 w-6 rounded-full border flex items-center justify-center transition-all ${
                        task.completed 
                          ? "bg-emerald-700 border-emerald-700 text-white" 
                          : "border-slate-300 hover:border-emerald-600"
                      }`}>
                        {task.completed && <Check className="h-4 w-4 stroke-[3]" />}
                      </div>
                    </div>

                    {/* Task Details */}
                    <div className="space-y-1.5 flex-1 select-none">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h4 className={`text-sm font-bold ${task.completed ? "text-emerald-950/80 line-through" : "text-slate-900"}`}>
                          {task.title}
                        </h4>
                        <span className="text-[10px] font-semibold text-slate-400 font-mono">
                          - {task.season}
                        </span>
                      </div>

                      <p className={`text-xs ${task.completed ? "text-slate-450 line-through" : "text-slate-650"} leading-relaxed`}>
                        {task.description}
                      </p>

                      <div className="flex gap-2.5 pt-1">
                        <span className={`inline-block rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${
                          task.difficulty === "Easy" ? "bg-emerald-50 text-emerald-805" :
                          task.difficulty === "Medium" ? "bg-amber-50 text-amber-805" :
                          "bg-rose-50 text-rose-805"
                        }`}>
                          Task: {task.difficulty}
                        </span>
                      </div>
                    </div>

                  </div>
                ))}

                {filteredTasks.length === 0 && (
                  <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-400">
                    No timeline checklist items match the active filter criteria. Clear filters to see full crop cycle duties.
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 5: ADVANCED DOSAGE CALIBRATOR */}
        {activeTab === "calculator" && (
          <SprayCalculator />
        )}

      </main>

      {/* FOOTER ADVERTISEMENT */}
      <footer className="bg-emerald-950 text-emerald-200 py-12 border-t border-emerald-900 mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-800 flex items-center justify-center text-white text-sm font-bold">
              🥭
            </div>
            <span className="font-serif text-lg font-bold text-white tracking-wide">MangoPulse AI</span>
          </div>
          <p className="text-xs text-emerald-300/80 max-w-md mx-auto leading-relaxed">
            Leading crop computer vision diagnostic application. Assisting local orchard farmers with precise plant care, sustainable practices, and pathogen controls.
          </p>
          <div className="pt-2 text-[10px] text-emerald-400/90 font-mono flex items-center justify-center space-x-3">
            <span>Systems Version: 4.1.0</span>
            <span>•</span>
            <span>Server: Cloud Run Node CJS</span>
            <span>•</span>
            <span>Date: May 2026</span>
          </div>
        </div>
      </footer>

      {/* GROWER AUTHENTICATION & PROFILE SETTINGS MODAL */}
      {isAuthOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-fade-in" id="auth-modal">
          <div className="w-full max-w-md rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-xl space-y-5 animate-slide-up">
            
            <div className="space-y-1.5">
              <h3 className="text-xl font-serif font-black text-emerald-950">
                Orchard Grower Identity Setup
              </h3>
              <p className="text-xs text-slate-500">
                Introduce your grow-site configuration to customize localized bio-threat bulletins.
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs" id="auth-profile-form">
              
              <div className="space-y-1">
                <label className="block font-semibold text-slate-700">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Haleem Farmer, Raj Kumar"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white p-2.5 outline-none focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  placeholder="grower@example.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white p-2.5 outline-none focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-semibold text-slate-700">Grower Core Role</label>
                <select
                  value={authRole}
                  onChange={(e) => setAuthRole(e.target.value as any)}
                  className="w-full rounded-lg border border-slate-200 bg-white p-2.5 outline-none focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 h-10"
                >
                  <option value="Farmer">Commercial Orchard Farmer</option>
                  <option value="Hobbyist">Backyard Plant Hobbyist</option>
                  <option value="Agronomist">Professional Agronomist</option>
                  <option value="Researcher">Agricultural Researcher</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-semibold text-slate-700">Orchard Location Zone</label>
                <input
                  type="text"
                  placeholder="e.g. Queensland Mango Belt, Queensland, AU"
                  value={authLocation}
                  onChange={(e) => setAuthLocation(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white p-2.5 outline-none focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAuthOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2.5 transition active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-emerald-850 to-emerald-950 text-white font-bold py-2.5 transition active:scale-95"
                >
                  Save Workspace
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
