/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Sliders, 
  Info, 
  Printer, 
  Check, 
  Sparkles, 
  HelpCircle, 
  RefreshCw 
} from "lucide-react";

interface TreatmentAgent {
  id: string;
  name: string;
  type: "organic" | "chemical";
  dilutionRate: number; // units per Liter
  unit: "g" | "ml";
  recommendedDiseases: string[];
  safeHarvestIntervalDays: number; // PHI (Post Harvest Interval)
  expertTip: string;
}

const AGENTS_DATABASE: TreatmentAgent[] = [
  {
    id: "copper_oxychloride",
    name: "Copper Oxychloride 50% WP",
    type: "organic",
    dilutionRate: 2.5,
    unit: "g",
    recommendedDiseases: ["Anthracnose Stain", "Bacterial Black Spot", "Stem End Rot"],
    safeHarvestIntervalDays: 14,
    expertTip: "Apply high-volume spray thoroughly covering blossoms and leaf undersides before wet periods."
  },
  {
    id: "neem_oil",
    name: "Pure Neem Seed Oil Extract (Cold-Pressed)",
    type: "organic",
    dilutionRate: 5.0,
    unit: "ml",
    recommendedDiseases: ["Sooty Mould Coating", "Powdery Mildew"],
    safeHarvestIntervalDays: 3,
    expertTip: "Always pre-mix neem oil with a organic wetting agent (like potassium soap) before diluting in water tank."
  },
  {
    id: "potassium_phosphite",
    name: "Potassium Phosphite (Systemic Bio-Stimulant)",
    type: "organic",
    dilutionRate: 3.0,
    unit: "ml",
    recommendedDiseases: ["Stem End Rot", "Anthracnose Stain"],
    safeHarvestIntervalDays: 0,
    expertTip: "Acts systemically to trigger natural host defense responses. Ideal for root drench or early canopy wetting."
  },
  {
    id: "carbendazim",
    name: "Carbendazim 50% SC (Systemic Fungicide)",
    type: "chemical",
    dilutionRate: 1.5,
    unit: "g",
    recommendedDiseases: ["Anthracnose Stain", "Powdery Mildew", "Stem End Rot"],
    safeHarvestIntervalDays: 28,
    expertTip: "Highly effective systemic chemical. Alternate with Copper or Triazoles to avoid fungal pathogen resistance."
  },
  {
    id: "hexaconazole",
    name: "Hexaconazole 5% EC (Triazole Sterol Inhibitor)",
    type: "chemical",
    dilutionRate: 2.0,
    unit: "ml",
    recommendedDiseases: ["Powdery Mildew", "Anthracnose Stain"],
    safeHarvestIntervalDays: 30,
    expertTip: "Apply immediately at early bud burst to arrest rapid white powdery mildew blossom segment decay."
  },
  {
    id: "wettable_sulfur",
    name: "Wettable Sulfur 80% WG",
    type: "organic",
    dilutionRate: 3.0,
    unit: "g",
    recommendedDiseases: ["Powdery Mildew", "Sooty Mould Coating"],
    safeHarvestIntervalDays: 7,
    expertTip: "Dusting mineral sulfur is a classic organic control. Avoid spraying on extremely hot days above 32°C."
  }
];

export default function SprayCalculator() {
  // Input parameters
  const [orchardSizeUnit, setOrchardSizeUnit] = useState<"trees" | "area">("trees");
  const [numTrees, setNumTrees] = useState<number>(50);
  const [acres, setAcres] = useState<number>(1.5);
  const [treeMaturity, setTreeMaturity] = useState<"sapling" | "young" | "mature">("mature");
  const [selectedAgentId, setSelectedAgentId] = useState<string>("copper_oxychloride");
  
  // Custom tank dilution override
  const [customDilution, setCustomDilution] = useState<number>(2.5);
  const [customUnit, setCustomUnit] = useState<"g" | "ml">("g");
  const [isCustomAgent, setIsCustomAgent] = useState<boolean>(false);
  const [customTargetDisease, setCustomTargetDisease] = useState<string>("Powdery Mildew");

  // Calculated state values
  const [totalWaterLiters, setTotalWaterLiters] = useState<number>(0);
  const [totalConcentrateAmount, setTotalConcentrateAmount] = useState<number>(0);
  const [nozzleType, setNozzleType] = useState<string>("Hollow Cone Nozzle");
  const [sprayPressure, setSprayPressure] = useState<string>("3.5 - 4.2 bar (High pressure cloud)");
  const [wettingAgentQuantity, setWettingAgentQuantity] = useState<number>(0);

  const activeAgent = AGENTS_DATABASE.find(a => a.id === selectedAgentId);

  // Re-calculate recipe parameters on any input changes
  useEffect(() => {
    // 1. Calculate Water Liters required
    // Tree standard coverage multiplier:
    // Mature: ~10 Liters per tree (fully loaded canopy run-off)
    // Young: ~4 Liters per tree
    // Sapling: ~1.2 Liters per tree
    let waterPerTree = 10;
    if (treeMaturity === "sapling") waterPerTree = 1.2;
    if (treeMaturity === "young") waterPerTree = 4.0;

    let computedTreesCount = numTrees;
    if (orchardSizeUnit === "area") {
      // Standard commercial mango planting density is roughly ~80-100 trees per acre
      computedTreesCount = Math.round(acres * 90);
    }

    const calculatedWater = Math.max(1, computedTreesCount * waterPerTree);
    setTotalWaterLiters(calculatedWater);

    // 2. Calculate agent concentrate weight or volume
    const rate = isCustomAgent ? customDilution : (activeAgent?.dilutionRate ?? 2);
    setTotalConcentrateAmount(calculatedWater * rate);

    // 3. Recommended Wetting Agent Surfactant quantity
    // (Common recommendation is about 0.5 mL of silicone wetting agent or agricultural spreader per Liter)
    setWettingAgentQuantity(calculatedWater * 0.5);

    // 4. Nozzle Recommendation based on maturity and agent type
    if (treeMaturity === "sapling") {
      setNozzleType("Flat Fan Nozzle (Uniform vertical sheath)");
      setSprayPressure("2.0 - 2.8 bar (Medium droplet spray)");
    } else {
      if (activeAgent?.id === "neem_oil") {
        setNozzleType("Hollow Cone Nozzle (Dense target fogging)");
        setSprayPressure("3.0 - 3.8 bar (Fine insecticidial droplet mist)");
      } else {
        setNozzleType("Hollow Cone Nozzle (Max spherical bloom penetration)");
        setSprayPressure("3.5 - 4.5 bar (Fine fungicides mist drift)");
      }
    }

  }, [
    orchardSizeUnit, 
    numTrees, 
    acres, 
    treeMaturity, 
    selectedAgentId, 
    customDilution, 
    isCustomAgent, 
    activeAgent
  ]);

  const resetCalculator = () => {
    setOrchardSizeUnit("trees");
    setNumTrees(50);
    setAcres(1.5);
    setTreeMaturity("mature");
    setSelectedAgentId("copper_oxychloride");
    setIsCustomAgent(false);
  };

  const getAgentTypeLabel = () => {
    if (isCustomAgent) return "Custom Compound Input";
    return activeAgent?.type === "organic" ? "Agro-Ecological/Bio Organic" : "High-Impact Synthetic Care";
  };

  return (
    <div className="space-y-8 animate-fade-in" id="view-calculator">
      {/* Title block */}
      <div className="border-b border-emerald-900/10 pb-5 space-y-2">
        <h2 className="font-serif text-2.5xl font-black text-emerald-950 sm:text-3xl">Agrochemical & Bio-Spray Dosage Calibrator</h2>
        <p className="text-xs sm:text-sm text-slate-650">
          Calibrate correct pathogen spray mixtures, dilution weights, spray pressures, and wetting surfactant rates to prevent phytocidal leaf damage.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Left Interactive Parameter Console (5 Span) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-6">
            <h3 className="font-serif text-lg font-bold text-emerald-950 border-b border-slate-100 pb-2.5 flex items-center justify-between">
              <span>Calibration Parameters</span>
              <button
                onClick={resetCalculator}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-500 hover:text-emerald-800 transition"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Reset parameters</span>
              </button>
            </h3>

            {/* Step 1: Orchard Scale Setup */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                1. Specify Orchard Scale Unit
              </label>
              
              <div className="grid grid-cols-2 gap-2.5 p-1 bg-slate-100 rounded-xl" id="scale-unit-controls">
                <button
                  type="button"
                  id="btn-scale-trees"
                  onClick={() => setOrchardSizeUnit("trees")}
                  className={`rounded-lg py-2.5 text-xs font-bold transition-all ${
                    orchardSizeUnit === "trees"
                      ? "bg-white text-emerald-950 shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  By Tree Count
                </button>
                <button
                  type="button"
                  id="btn-scale-area"
                  onClick={() => setOrchardSizeUnit("area")}
                  className={`rounded-lg py-2.5 text-xs font-bold transition-all ${
                    orchardSizeUnit === "area"
                      ? "bg-white text-emerald-950 shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  By Acre Planting Range
                </button>
              </div>

              {orchardSizeUnit === "trees" ? (
                <div className="space-y-2 pt-1 animate-fade-in" id="trees-slider-box">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600">Total tree subjects</span>
                    <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                      {numTrees} Trees
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="500"
                    step="5"
                    value={numTrees}
                    aria-label="Tree Count Slider"
                    id="slider-num-trees"
                    onChange={(e) => setNumTrees(parseInt(e.target.value))}
                    className="w-full accent-emerald-800 h-2 bg-slate-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>5 Trees (Backyard)</span>
                    <span>250 Trees (Commercial Mid)</span>
                    <span>500 Trees (Dense Grid)</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 pt-1 animate-fade-in" id="acres-slider-box">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600">Acres under management</span>
                    <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100">
                      {acres} Acres (~{Math.round(acres * 90)} Trees equivalent)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="15"
                    step="0.1"
                    value={acres}
                    aria-label="Acres Area Slider"
                    id="slider-acres-area"
                    onChange={(e) => setAcres(parseFloat(e.target.value))}
                    className="w-full accent-amber-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>0.2 Acres</span>
                    <span>7.5 Acres (Typical block)</span>
                    <span>15.0 Acres (Agro strip)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Canopy Maturity */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                2. Select Canopy Growth Phase
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    id: "sapling",
                    label: "Sapling Phase",
                    sub: "1-3 years old",
                    desc: "requires ~1.2L spray/tree"
                  },
                  {
                    id: "young",
                    label: "Young Canopy",
                    sub: "4-7 years old",
                    desc: "requires ~4.0L spray/tree"
                  },
                  {
                    id: "mature",
                    label: "Mature Orchard",
                    sub: "8+ years fully loaded",
                    desc: "requires ~10.0L spray/tree"
                  }
                ].map((item) => {
                  const isSel = treeMaturity === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      id={`btn-maturity-${item.id}`}
                      onClick={() => setTreeMaturity(item.id as any)}
                      className={`rounded-xl border p-2.5 text-left transition ${
                        isSel
                          ? "border-emerald-800 bg-emerald-50 text-emerald-950 font-bold shadow-xs"
                          : "border-slate-200 bg-white hover:border-slate-350 text-slate-700"
                      }`}
                    >
                      <p className="text-xs font-bold leading-tight">{item.label}</p>
                      <p className="text-[9px] text-slate-500 mt-0.5">{item.sub}</p>
                      <p className="text-[8px] font-mono font-medium text-emerald-800 mt-1 leading-tight">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Compound Selector */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  3. Dilution Agent Compound
                </label>
                <div className="inline-flex items-center space-x-1.5 text-[10px] font-bold">
                  <span className="text-slate-400 uppercase">Custom overrides:</span>
                  <button
                    type="button"
                    onClick={() => setIsCustomAgent(!isCustomAgent)}
                    className={`rounded px-1.5 py-0.5 border ${
                      isCustomAgent 
                        ? "bg-slate-900 border-slate-900 text-white" 
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {isCustomAgent ? "Disable custom" : "Enable custom"}
                  </button>
                </div>
              </div>

              {!isCustomAgent ? (
                <div className="space-y-3" id="db-agents-selectors">
                  <select
                    value={selectedAgentId}
                    onChange={(e) => setSelectedAgentId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs outline-none focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 h-10 font-medium"
                    id="select-db-agent"
                    aria-label="Preset Dilution Agent Selector"
                  >
                    {AGENTS_DATABASE.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.name} ({a.type === "organic" ? "Organic" : "Chemical"}) — {a.dilutionRate}{a.unit}/Liter
                      </option>
                    ))}
                  </select>

                  {/* Preset Quick Fact Sheet */}
                  {activeAgent && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2 animate-fade-in" id="agent-fact-sheet">
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        <span>Compound Fact Sheet</span>
                        <span className={activeAgent.type === "organic" ? "text-emerald-700" : "text-rose-600"}>
                          {activeAgent.type.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-800 leading-tight">
                        {activeAgent.name}
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-650 leading-relaxed font-medium">
                        <div>
                          <span className="block text-[9px] text-slate-450 uppercase">PHI (Pre-Harvest Interval)</span>
                          <span className="font-bold text-slate-800 font-mono text-xs">
                            {activeAgent.safeHarvestIntervalDays === 0 ? "0 Days (Safe)" : `${activeAgent.safeHarvestIntervalDays} Days`}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[9px] text-slate-450 uppercase font-bold">Dilution Rate</span>
                          <span className="font-bold text-slate-800 font-mono text-xs">
                            {activeAgent.dilutionRate}{activeAgent.unit} per Liter
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-600 italic border-t border-slate-200/50 pt-1.5 mt-1">
                        <span className="font-bold text-slate-700 not-italic uppercase text-[9px]">Agronomist Tip: </span>
                        "{activeAgent.expertTip}"
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 p-4 space-y-4 animate-fade-in bg-slate-50/50" id="custom-agent-form">
                  <p className="text-[11px] font-bold text-amber-800 uppercase tracking-widest font-mono">
                    ★ Custom Calibration Form
                  </p>
                  
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-600 uppercase">Dilution Rate</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0.1"
                        value={customDilution}
                        onChange={(e) => setCustomDilution(parseFloat(e.target.value) || 1)}
                        className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs outline-none focus:ring-1 focus:ring-slate-700"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-600 uppercase">Rate Unit</label>
                      <div className="grid grid-cols-2 gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
                        <button
                          type="button"
                          onClick={() => setCustomUnit("g")}
                          className={`rounded py-1 text-center font-bold text-[10px] ${
                            customUnit === "g" ? "bg-slate-900 text-white" : "text-slate-500"
                          }`}
                        >
                          g/Liter
                        </button>
                        <button
                          type="button"
                          onClick={() => setCustomUnit("ml")}
                          className={`rounded py-1 text-center font-bold text-[10px] ${
                            customUnit === "ml" ? "bg-slate-900 text-white" : "text-slate-500"
                          }`}
                        >
                          ml/Liter
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-600 uppercase">Target Microbe / Disease</label>
                    <input
                      type="text"
                      placeholder="e.g. Blossom anthracnose spores"
                      value={customTargetDisease}
                      onChange={(e) => setCustomTargetDisease(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs outline-none focus:ring-1 focus:ring-slate-700"
                    />
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Right Apothecary Recipe Card & Tank Ratio Visualizer (7 Span) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border-2 border-emerald-900/15 bg-gradient-to-or from-white to-slate-50 p-6 sm:p-7 shadow-sm space-y-6" id="apothecary-recipe-card">
            
            {/* Stamp header */}
            <div className="border-b-2 border-dashed border-slate-200 pb-4 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase bg-emerald-50 border border-emerald-200/55 px-2 py-0.5 rounded-lg select-none">
                  Agronomy Tank prescription
                </span>
                <h3 className="font-serif text-xl font-bold text-slate-900 mt-1.5">
                  Calibrated Tank Prescription
                </h3>
              </div>
              <div className="h-10 w-10 bg-slate-100 rounded-lg flex items-center justify-center font-serif font-black text-slate-400 border border-slate-200/60 text-sm select-none">
                RX
              </div>
            </div>

            {/* Calculations results grid */}
            <div className="grid gap-4.5 sm:grid-cols-2 pt-1">
              
              <div className="bg-emerald-50/40 p-4 border border-emerald-900/5 rounded-xl space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Water Base</span>
                <p className="text-3xl font-black text-emerald-950 font-mono leading-none">
                  {totalWaterLiters.toLocaleString()}
                  <span className="text-xs font-semibold text-emerald-800 font-sans ml-1">Liters</span>
                </p>
                <span className="text-[9px] text-emerald-800 block">
                  ~{Math.round(totalWaterLiters / 20)} knapsack tanks of 20L
                </span>
              </div>

              <div className="bg-amber-50/40 p-4 border border-amber-900/5 rounded-xl space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Concentrate Required</span>
                <p className="text-3xl font-black text-amber-950 font-mono leading-none">
                  {totalConcentrateAmount >= 1000 
                    ? (totalConcentrateAmount / 1000).toFixed(2) 
                    : totalConcentrateAmount.toLocaleString()}
                  <span className="text-xs font-semibold text-amber-800 font-sans ml-1">
                    {totalConcentrateAmount >= 1000 ? "kg" : (isCustomAgent ? customUnit : activeAgent?.unit || "g")}
                  </span>
                </p>
                <span className="text-[9px] text-amber-800 block">
                  {totalConcentrateAmount >= 1000 ? `Exactly ${totalConcentrateAmount.toLocaleString()} grams` : "Absolute dilution density"}
                </span>
              </div>

            </div>

            {/* Technical Spray Recommendations */}
            <div className="space-y-3 bg-white p-4.5 rounded-xl border border-slate-150 text-xs">
              <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider font-mono">
                ✓ Equipment & Mechanical Alignment Guidance
              </h4>
              
              <div className="grid gap-3.5 sm:grid-cols-2 text-slate-650 font-medium">
                <div className="p-2 bg-slate-50 rounded">
                  <span className="block text-[9px] text-slate-400 uppercase font-black leading-none mb-1">Recommended Nozzle</span>
                  <span className="text-xs font-semibold text-slate-800">{nozzleType}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <span className="block text-[9px] text-slate-405 uppercase font-black leading-none mb-1">Target Spray Pressure</span>
                  <span className="text-xs font-semibold text-slate-800">{sprayPressure}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <span className="block text-[9px] text-slate-405 uppercase font-black leading-none mb-1">Wetting agent surfactant (0.5ml/L)</span>
                  <span className="text-xs font-bold text-emerald-800 pr-1">{wettingAgentQuantity.toLocaleString()} ml</span>
                  <span className="text-[9px] font-normal text-slate-500">(Adjuvant spreader)</span>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <span className="block text-[9px] text-slate-405 uppercase font-black leading-none mb-1">Outbreak spray frequency</span>
                  <span className="text-xs font-semibold text-slate-800">Every 10 - 14 days under mist</span>
                </div>
              </div>
            </div>

            {/* Tank Mixing Order Pathologist checklist (Crucial professional extra segment) */}
            <div className="space-y-3 bg-amber-500/5 p-4 rounded-xl border border-amber-900/10">
              <h4 className="text-xs font-bold text-amber-950 flex items-center justify-between">
                <span>⚠️ Standard Tank Mixing Sequence Order (W-A-L-E-S Pattern)</span>
                <HelpCircle className="h-3.5 w-3.5 text-amber-700" />
              </h4>
              <p className="text-[10px] text-slate-600 leading-normal">
                To prevent physical precipitation & nozzle clogging in high-volume tanks, add substances in the strict clinical order:
              </p>
              <div className="space-y-1.5 text-[11px]">
                {[
                  { tag: "W", label: "Wettable Powders / Soluble WG Granules first", desc: "Allow complete wetting & swelling." },
                  { tag: "A", label: "Agitation liquid base & active water stir", desc: "Keep continuous paddle stir." },
                  { tag: "L", label: "Liquid Concentrates & Systemic flowables", desc: "Dilute in pre-wetted medium." },
                  { tag: "E", label: "Emulsifiable Concentrates (EC like oils)", desc: "Add next under heavy rotation." },
                  { tag: "S", label: "Surfactants / Wetting agents & Adjuvants", desc: "Always add surfactant spreader absolutely last." }
                ].map((seq, i) => (
                  <div key={i} className="flex gap-2 text-xs text-slate-700">
                    <span className="font-mono font-black text-amber-750 bg-amber-100 rounded-md w-5 h-5 flex items-center justify-center shrink-0">
                      {seq.tag}
                    </span>
                    <div className="leading-dense">
                      <span className="font-bold text-slate-850">{seq.label}</span>
                      <span className="text-[10px] text-slate-500 block leading-none mt-0.5">{seq.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Printable and downloadable button controls list */}
            <div className="flex gap-3.5 border-t border-slate-150 pt-4.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 inline-flex items-center justify-center space-x-2 rounded-xl border border-slate-250 bg-white hover:bg-slate-50 text-slate-800 font-bold py-3 text-xs active:scale-95 transition"
              >
                <Printer className="h-4 w-4" />
                <span>Print Mixing Recipe card</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
