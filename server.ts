/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

// Lazy initialization of GoogleGenAI as required by Guidelines
function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
    console.warn("GEMINI_API_KEY is not configured or is placeholder. Falling back to agronomy database simulator.");
    return null;
  }
  if (!aiClient) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (error) {
      console.error("Failed to initialize GoogleGenAI client:", error);
      return null;
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Limit parsed size to accommodate photo uploads
  app.use(express.json({ limit: "15mb" }));

  // API Check Endpoint
  app.get("/api/health", (req, res) => {
    const keySet = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
    res.json({
      status: "ok",
      geminiKeyConfigured: keySet,
      timestamp: new Date().toISOString()
    });
  });

  // Mango visual analysis endpoint
  app.post("/api/detect", async (req, res): Promise<any> => {
    try {
      const { imageBase64, mimeType } = req.body;
      if (!imageBase64) {
        return res.status(400).json({ error: "Missing imageBase64 data in request body." });
      }

      const client = getGeminiClient();
      
      // If no valid Gemini client, trigger our smart simulation engine
      if (!client) {
        // High fidelity mock processing delay (1.5 seconds)
        await new Promise((resolve) => setTimeout(resolve, 1500));
        
        // Return a randomized or keyword-inferred mock response based on demo triggers
        const trigger = (req.body.presetId || "anthracnose") as string;
        
        if (trigger === "powdery_mildew") {
          return res.json({
            isSimulation: true,
            diseaseName: "Powdery Mildew",
            scientificName: "Oidium mangiferae",
            confidence: 0.94,
            isHealthy: false,
            severity: "Medium",
            description: "Simulation mode active. Powdery Mildew detected on flower stems and immature fruits. A powdery white fungal coat is causing premature blossom shed. Under humid mornings and warm days, this fungus quickly spreads. Protect open blooms immediately.",
            symptoms: [
              "White powdery, growth on flower stems (panicles).",
              "Brown drying and dropping of flowers.",
              "Tiny mango fruits dropping prematurely."
            ],
            cause: "Oidium mangiferae fungal spores spread by seasonal winds during cool dry nights with humid warm days.",
            treatmentOrganic: [
              "Apply wet sulfur powder spray (0.2%).",
              "Utilize potassium bicarbonate to balance pH.",
              "Spray organic dilution of milk to create a natural shield."
            ],
            treatmentChemical: [
              "Administer protective Tebuconazole or Hexaconazole controls.",
              "Rotate spray programs to mitigate pathogen resistance."
            ],
            prevention: [
              "Prune central overlapping stems to improve aeration.",
              "Schedule protective checks before peak flower bud burst."
            ]
          });
        } else if (trigger === "healthy") {
          return res.json({
            isSimulation: true,
            diseaseName: "Healthy Mango Fruit",
            scientificName: "Mangifera indica (Healthy)",
            confidence: 0.98,
            isHealthy: true,
            severity: "None",
            description: "Simulation mode active. Highly pristine mango specimen analyzed. The skin is intact, with optimal firmness and standard yellow-green flush development. No fungal lesions, necrotic spotting, or white powder coatings are visible.",
            symptoms: [
              "Vibrant, glossy mango skin without lesions.",
              "Firm fruit flesh structural integrity.",
              "Clean, green leaves and stem attachment free of mold."
            ],
            cause: "Excellent soil crop nourishment, professional canopy dry pruning, and timely pathogen inspections.",
            treatmentOrganic: [
              "None needed. Keep enjoying organic compost feeding.",
              "Maintain defensive insect barrier oils (Neem) during peak rain cycles."
            ],
            treatmentChemical: [
              "No chemical applications are warranted. Keep trees fungicide-free."
            ],
            prevention: [
              "Sustain current watering schedules without waterlogging roots.",
              "Harvest using sterile hand clippers leaving 2cm of stem."
            ]
          });
        } else if (trigger === "bacterial_spot") {
          return res.json({
            isSimulation: true,
            diseaseName: "Bacterial Black Spot",
            scientificName: "Xanthomonas campestris pv. mangiferaeindicae",
            confidence: 0.91,
            isHealthy: false,
            severity: "High",
            description: "Simulation mode active. Identified raised star-shaped black lesion cracks oozing sticky gum. The leaves show distinctive angular lesions framed with bright yellow halos. This disease severely renders fruits unmarketable if humid wind whips twigs.",
            symptoms: [
              "Angular water-soaked leaf spots with yellow halos.",
              "Splitting star-shaped cracked fruit wounds oozing sticky bacterial gum.",
              "Black stem twig cankers leading to dieback."
            ],
            cause: "Xanthomonas campestris bacterial cells entering stomatal pores or wind-rubbing wounds.",
            treatmentOrganic: [
              "Prune during dry spells and spray Bordeaux mix formula.",
              "Sterilize all cutting shears with 70% alcohol solution between cuts."
            ],
            treatmentChemical: [
              "Spray Copper Oxychloride (0.3%) every 14 days during warm rains.",
              "Apply agricultural streptomycin solutions under strict guidelines."
            ],
            prevention: [
              "Establish sound windbreaks (tall trees) to prevent branch whipping.",
              "Select accredited disease-resistant grafted trees."
            ]
          });
        } else if (trigger === "stem_rot") {
          return res.json({
            isSimulation: true,
            diseaseName: "Stem End Rot",
            scientificName: "Lasiodiplodia theobromae",
            confidence: 0.89,
            isHealthy: false,
            severity: "Medium",
            description: "Simulation mode active. Dark brown watery rot expanding directly from the stem attachment site of ripening fruit. The fruit beneath the skin displays soft, mushy, fermented pulp with a sour odor.",
            symptoms: [
              "Water-soaked dark skin ring hugging the pedicel/stem button.",
              "Decay spreading across the shoulder within 48 hours.",
              "Pulp inside shifting to a dark watery mass."
            ],
            cause: "Lasiodiplodia theobromae endophyte fungus lurking in wood that transfers downwards upon picking.",
            treatmentOrganic: [
              "Dip hot water (55°C) for exactly 5 minutes postharvest.",
              "Apply direct cinnamon or eucalyptus botanic wax seals."
            ],
            treatmentChemical: [
              "Apply holding sprays of Azoxystrobin 3 weeks prior to harvest.",
              "Treat picking wounds with post-harvest Prochloraz dips."
            ],
            prevention: [
              "Trim flush stem removals; harvest leaving 2cm of branch stalks.",
              "Relocate picked fruits immediate into cool shading at 13°C."
            ]
          });
        } else if (trigger === "sooty_mould") {
          return res.json({
            isSimulation: true,
            diseaseName: "Sooty Mould",
            scientificName: "Meliola mangiferae",
            confidence: 0.93,
            isHealthy: false,
            severity: "Low",
            description: "Simulation mode active. Black velvet powder film coating leaf surfaces and skin shoulders. This black soot is purely superficial fungal expansion feeding on sweet honeydew excreted by leafhopper sap-sucking insects.",
            symptoms: [
              "Smutty black paper-like coat easily wiped away with water.",
              "High presence of scale bugs, honeydew, and marching ants.",
              "Stunted flowering caused by light blockage."
            ],
            cause: "Capnodium/Meliola mold consuming sticky honeydew excretions of unchecked leafhoppers and mealybugs.",
            treatmentOrganic: [
              "Spray high-pressure starch pastes (2.5%) to dry and flake off the soot.",
              "Eradicate sap-feeders with systemic organic Neem oil wash."
            ],
            treatmentChemical: [
              "Administer Imidacloprid vector controls to eliminate honeydew producers.",
              "Spray protective copper wash after insect eradication."
            ],
            prevention: [
              "Keep ground ant nests clear to allow ladybug predators to control scales.",
              "Regularly inspect crown centers for green leafhopper insects."
            ]
          });
        } else {
          // Anthracnose is the default
          return res.json({
            isSimulation: true,
            diseaseName: "Anthracnose",
            scientificName: "Colletotrichum gloeosporioides",
            confidence: 0.96,
            isHealthy: false,
            severity: "High",
            description: "Simulation mode active. Anthracnose represents the biggest fungal threat to post-harvest mango shelf life. Lesions look like black, sunken cavities that expand, dry, and merge, ruining the inner flesh.",
            symptoms: [
              "Sunken black-brown circles on fruit rind expanding rapidly.",
              "Pinkish spore layers emerging during warm wet mornings.",
              "Black tear-stretching tracks running from stem down fruit cheeks."
            ],
            cause: "The fungus Colletotrichum gloeosporioides blooming under hot humid rains and splashing canopy debris.",
            treatmentOrganic: [
              "Maintain open tree canopy to maximize sunshine penetration.",
              "Spray hot water wash (52°C) for 5 minutes after harvesting."
            ],
            treatmentChemical: [
              "Apply preventive copper hydroxide sprays during peak blossoming.",
              "Utilize systemic Azoxystrobin protection in damp seasons."
            ],
            prevention: [
              "Prune and sweep old fallen orchard crown leaves and branches.",
              "Never harvest during rainstorms as moisture activates spore spores."
            ]
          });
        }
      }

      // If key exists, run the real Gemini API analysis!
      const systemInstruction = 
        "You are an expert plant pathologist and mango orchard cultivation agronomist.\n" +
        "Analyze the provided image of a mango fruit, branch, or leaf. Determine if the mango is healthy or if it displays a disease.\n" +
        "You must output a single, well-formulated JSON block matching the specified schema. Be rigorous, and use scientific name terminology. If the object analyzed is not a mango or plant part, make your best guess or identify general plant-spot symptoms, setting low confidence (e.g., 0.15), and explain politely in the description.";

      const prompt = "Inspect this mango plant specimen and report disease, symptoms, causes, organic/chemical treatment, and key preventative advice.";

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          {
            inlineData: {
              data: imageBase64,
              mimeType: mimeType || "image/jpeg"
            }
          },
          prompt
        ],
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diseaseName: { 
                type: Type.STRING, 
                description: "Name of the disease (e.g. 'Anthracnose', 'Powdery Mildew', 'Bacterial Black Spot', 'Stem End Rot', 'Sooty Mould', or 'Healthy Mango Fruit')" 
              },
              scientificName: { 
                type: Type.STRING, 
                description: "The botanical/microbiological species name" 
              },
              confidence: { 
                type: Type.NUMBER, 
                description: "Confidence value between 0.0 and 1.0" 
              },
              isHealthy: { 
                type: Type.BOOLEAN, 
                description: "Is the mango completely healthy and disease-free" 
              },
              severity: { 
                type: Type.STRING, 
                description: "One of: 'Low', 'Medium', 'High', 'None'" 
              },
              description: { 
                type: Type.STRING, 
                description: "Deep, informative overview of the finding, custom-explaining the specific defects or visual marks spotted in the image" 
              },
              symptoms: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "List of key observable symptoms in the photo and typical cases" 
              },
              cause: { 
                type: Type.STRING, 
                description: "Root cause, organism description, environmental triggers" 
              },
              treatmentOrganic: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Practical organic/biological remedies, pruning, washing, or garden oils" 
              },
              treatmentChemical: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Standard industrial chemical compounds, rotating sprays, or protective powders" 
              },
              prevention: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "3 simple, highly-effective sanitation or agricultural routines during non-fruiting seasons" 
              }
            },
            required: [
              "diseaseName", 
              "scientificName", 
              "confidence", 
              "isHealthy", 
              "severity", 
              "description", 
              "symptoms", 
              "cause", 
              "treatmentOrganic", 
              "treatmentChemical", 
              "prevention"
            ]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini AI Model.");
      }

      const diagnosisJSON = JSON.parse(responseText.trim());
      // Return beautiful diagnosed result
      res.json({
        ...diagnosisJSON,
        isSimulation: false
      });

    } catch (error: any) {
      console.error("Gemini AI diagnosis failed:", error);
      res.status(500).json({ 
        error: "Diagnostics pipeline error.", 
        details: error.message || error
      });
    }
  });

  // Vite development middleware or static production handler
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Mango Diagnostics Platform Server] running on address http://0.0.0.0:${PORT}`);
  });
}

startServer();
