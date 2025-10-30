import { GoogleGenAI, Type } from "@google/genai";
import { Platform, Tone, AspectRatio, GeneratedContent } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const platformDetails = {
  [Platform.LinkedIn]: {
    description: "a professional, long-form post for LinkedIn, often including bullet points or detailed explanations. It should be insightful and engaging for a professional audience.",
    imagePromptSuffix: "professional, clean, corporate, motivational, high-resolution photograph",
    defaultAspectRatio: AspectRatio.PortraitShort,
  },
  [Platform.Twitter]: {
    description: "a short, punchy, and concise tweet for Twitter/X, under 280 characters. It should be attention-grabbing and may include a relevant hashtag.",
    imagePromptSuffix: "dynamic, modern, vibrant, engaging, digital art",
    defaultAspectRatio: AspectRatio.Landscape,
  },
  [Platform.Instagram]: {
    description: "a visually-focused caption for Instagram. It should be engaging, use emojis where appropriate, and must include a list of 5-10 relevant hashtags at the end.",
    imagePromptSuffix: "aesthetic, high-quality, visually stunning, trending on instagram, cinematic",
    defaultAspectRatio: AspectRatio.Square,
  },
};

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      platform: {
        type: Type.STRING,
        enum: Object.values(Platform),
      },
      text: {
        type: Type.STRING,
        description: 'The generated social media post content.',
      },
      imagePrompt: {
        type: Type.STRING,
        description: 'A detailed, descriptive prompt for an image generation model to create a relevant image.'
      }
    },
    required: ["platform", "text", "imagePrompt"],
  },
};

export const generateSocialPosts = async (idea: string, tone: Tone): Promise<GeneratedContent[]> => {
  // FIX: Use bracket notation to access platformDetails properties. The key 'Twitter/X' is not a valid identifier for dot notation.
  const prompt = `
    Based on the following idea, generate 3 social media posts, one for each platform: LinkedIn, Twitter/X, and Instagram.
    The tone for all posts should be: ${tone}.

    Idea: "${idea}"

    For each platform, provide the post text and a detailed, descriptive prompt for an image generation model.
    - LinkedIn: ${platformDetails[Platform.LinkedIn].description}
    - Twitter/X: ${platformDetails[Platform.Twitter].description}
    - Instagram: ${platformDetails[Platform.Instagram].description}
  `;

  try {
    const textResponse = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      },
    });

    const parsedResponse: { platform: Platform; text: string; imagePrompt: string }[] = JSON.parse(textResponse.text);

    const contentPromises = parsedResponse.map(async (content) => {
      const details = platformDetails[content.platform];
      const fullImagePrompt = `${content.imagePrompt}, ${details.imagePromptSuffix}`;
      const imageUrl = await generateImage(fullImagePrompt, details.defaultAspectRatio);
      return {
        ...content,
        imageUrl,
        aspectRatio: details.defaultAspectRatio,
      };
    });

    return await Promise.all(contentPromises);
  } catch (error) {
    console.error("Error generating social media content:", error);
    throw new Error("Failed to generate content. Please check your API key and try again.");
  }
};

export const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
  try {
    const imageResponse = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio,
      },
    });

    const base64ImageBytes = imageResponse.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (error) {
    console.error("Error generating image:", error);
    return "https://picsum.photos/1024/1024"; // Fallback image
  }
};