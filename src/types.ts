/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Severity {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
  NONE = "None"
}

export interface Disease {
  id: string;
  name: string;
  scientificName: string;
  severity: Severity;
  description: string;
  symptoms: string[];
  cause: string;
  treatmentOrganic: string[];
  treatmentChemical: string[];
  prevention: string[];
  imagePlaceholder?: string;
}

export interface DiagnosisResult {
  id: string;
  timestamp: string;
  diseaseName: string;
  scientificName: string;
  isHealthy: boolean;
  severity: Severity;
  confidence: number;
  description: string;
  symptoms: string[];
  cause: string;
  treatmentOrganic: string[];
  treatmentChemical: string[];
  prevention: string[];
  imageName?: string;
  imageUrl?: string;
}

export interface PreventionTask {
  id: string;
  season: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  iconName: string;
  completed?: boolean;
}

export interface UserHistoryItem {
  id: string;
  timestamp: string;
  diseaseName: string;
  confidence: number;
  isHealthy: boolean;
  severity: Severity;
  imageUrl?: string;
}

export interface UserProfile {
  email: string;
  name: string;
  role: "Farmer" | "Hobbyist" | "Agronomist" | "Researcher";
  location: string;
}
