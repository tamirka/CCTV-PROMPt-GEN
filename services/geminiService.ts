import type { GeneratorOptions } from '../types';

/**
 * Mocks the AI prompt generation.
 * In a real application, this would make a call to the Gemini API.
 * For this version, it returns a hardcoded response after a short delay
 * to simulate a network request. This allows the UI to be fully interactive
 * without needing an API key.
 */
export const generateCctvPrompt = async (options: GeneratorOptions): Promise<string> => {
  console.log("Generating mock prompt with options:", options);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  // Construct a dynamic mock prompt based on user selections
  const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const cameraID = `CAM_${Math.floor(Math.random() * 15) + 1}`;

  const mockPrompt = `CCTV FOOTAGE - ${cameraID} - ${timestamp}

VIDEO DESCRIPTION:
A static, high-angle shot from a security camera overlooking a(n) ${options.location}. The image quality is described as low-resolution. It's ${options.timeOfDay}, and the lighting reflects this.

The scene captures: ${options.scene}.

VISUAL ARTIFACTS:
The footage exhibits ${options.effects.length > 0 ? options.effects.join(', ') : 'minor digital noise'}. The overall feeling is one of detached, constant observation.`;
  
  // To simulate potential errors for testing UI
  if (Math.random() > 0.95) {
     throw new Error("Mock API Error: Failed to connect to the generation service.");
  }

  return mockPrompt;
};
