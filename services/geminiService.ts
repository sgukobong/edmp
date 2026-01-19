
import { GoogleGenAI } from "@google/genai";
import type { RegistryData } from '../types';

// FIX: Always use a named parameter when initializing GoogleGenAI.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateInsights = async (prompt: string): Promise<string> => {
  // Check for API_KEY explicitly to determine whether to use mock data or the real API.
  if (!process.env.API_KEY) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(`**National Education Intelligence Report (Simulated):**
*   **Regional Disparities:** The North East and North West zones show significant infrastructure deficits compared to Southern zones. Teacher distribution is skewed towards urban centers like Lagos and Abuja.
*   **Infrastructure Gaps:** Nationwide, only 42% of public schools have reliable access to water and sanitation. This correlates strongly with lower female enrollment rates.
*   **Policy Recommendations:** 
    1. Implement a federal "Incentive Package" for teachers deployed to rural Northern LGAs.
    2. Prioritize the "School WASH Initiative" in the upcoming fiscal budget for South East and North Central zones.
    3. Scale the biometric PEID system to all 36 states to prevent funding leakages.`);
      }, 1000);
    });
  }

  try {
    // FIX: Updated to 'gemini-3-flash-preview' for basic text tasks as per coding guidelines.
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
    });
    // FIX: Accessing .text as a property, not a method, as per SDK documentation.
    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Error generating insights from Gemini:", error);
    return "Could not generate insights at this time. Please check the API configuration.";
  }
};

// --- OFFLINE SYNC UTILITIES ---

const OFFLINE_QUEUE_KEY = 'edmp-offline-queue';

export const getQueue = (): any[] => {
    try {
        const queueJson = localStorage.getItem(OFFLINE_QUEUE_KEY);
        return queueJson ? JSON.parse(queueJson) : [];
    } catch (e) {
        console.error("Could not parse offline queue", e);
        return [];
    }
};

const saveQueue = (queue: any[]) => {
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
};

export const addToQueue = (data: any) => {
    const queue = getQueue();
    queue.push(data);
    saveQueue(queue);
};

export const clearOfflineQueue = () => {
    localStorage.removeItem(OFFLINE_QUEUE_KEY);
};

export const syncOfflineData = async (): Promise<{ success: boolean; syncedCount: number }> => {
    const queue = getQueue();
    if (queue.length === 0) {
        return { success: true, syncedCount: 0 };
    }
    try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        clearOfflineQueue();
        return { success: true, syncedCount: queue.length };
    } catch (error) {
        return { success: false, syncedCount: 0 };
    }
};
