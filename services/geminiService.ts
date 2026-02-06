import { GoogleGenAI } from "@google/genai";
import { OsConfig, GeneratedAsset } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using Flash for speed as we are generating configuration text
const MODEL_NAME = 'gemini-3-flash-preview';

export const generateInstallScript = async (config: OsConfig): Promise<string> => {
  const prompt = `
    Create a bash installation script to transform a base ${config.distro} installation into a Hello Kitty themed OS.
    
    Target Specs:
    - Base: ${config.distro}
    - Desktop Environment: ${config.desktopEnv}
    - Color Scheme: ${config.colorScheme}
    - Kernel Name (hostname): ${config.kernelName}
    - Include Office: ${config.includeOffice}
    - Include Games: ${config.includeGames}
    
    The script should:
    1. Update system packages.
    2. Install the desktop environment if needed.
    3. Install necessary customization tools (lxappearance, gnome-tweaks, etc.).
    4. Download placeholder assets for wallpapers and icons.
    5. Apply a GTK theme (simulate commands to move files to ~/.themes).
    6. Echo cute messages to the console during installation.
    
    Return ONLY the bash script code. Start with #!/bin/bash.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "# Error generating script.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "# Error generating script due to API failure.";
  }
};

export const generateConkyConfig = async (colorScheme: string): Promise<string> => {
  const prompt = `
    Generate a 'conky.conf' configuration file for a Linux system monitor widget.
    It must be "Hello Kitty" themed.
    
    Style requirements:
    - Use colors based on: ${colorScheme} (Pink, White).
    - Rounded corners.
    - Cute font (e.g., Quicksand or Comic Sans fallback).
    - Display CPU, RAM, and Time.
    - Add a text header that says "Hello Admin! <3".
    
    Return ONLY the configuration file text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "-- Error generating conky config.";
  } catch (error) {
    return "-- Error generating conky config.";
  }
};

export const generatePlymouthThemeDesc = async (): Promise<string> => {
    const prompt = `Describe a Plymouth boot splash screen animation for a Hello Kitty OS in 3 sentences. Be vivid.`;
    try {
        const response = await ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
        });
        return response.text || "A cute kitty face appears.";
      } catch (error) {
        return "A cute kitty face appears.";
      }
}

export const chatWithKittyHelper = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
    try {
        const chat = ai.chats.create({
            model: MODEL_NAME,
            config: {
                systemInstruction: "You are 'KittyBot', a helpful Linux systems engineer assistant who loves Hello Kitty. You help users build their custom Linux distributions. You speak in a cute, helpful way, sometimes using kaomoji like (◕‿◕). You are an expert in Arch, Ubuntu, and compiling kernels."
            },
            history: history
        });

        const result = await chat.sendMessage({ message });
        return result.text;
    } catch (error) {
        console.error(error);
        return "Oh no! My connection to the kitty cloud is fuzzy... (T_T)";
    }
}
