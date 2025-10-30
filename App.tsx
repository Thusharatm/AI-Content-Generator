import React, { useState, useCallback } from 'react';
import { Platform, Tone, AspectRatio, GeneratedContent } from './types';
import { generateSocialPosts, generateImage } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ContentCard from './components/ContentCard';

const App: React.FC = () => {
  const [idea, setIdea] = useState<string>('');
  const [tone, setTone] = useState<Tone>(Tone.Professional);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imageRegenState, setImageRegenState] = useState<Record<Platform, boolean>>({
    [Platform.LinkedIn]: false,
    [Platform.Twitter]: false,
    [Platform.Instagram]: false,
  });

  const handleGenerate = useCallback(async () => {
    if (!idea.trim()) return;

    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const content = await generateSocialPosts(idea, tone);
      setGeneratedContent(content);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [idea, tone]);

  const handleAspectRatioChange = useCallback((platform: Platform, newAspectRatio: AspectRatio) => {
    setGeneratedContent(prevContent => {
      if (!prevContent) return null;
      return prevContent.map(c => 
        c.platform === platform ? { ...c, aspectRatio: newAspectRatio } : c
      );
    });
  }, []);

  const handleRegenerateImage = useCallback(async (platform: Platform) => {
    const contentToUpdate = generatedContent?.find(c => c.platform === platform);
    if (!contentToUpdate) return;
    
    setImageRegenState(prev => ({ ...prev, [platform]: true }));

    try {
      const newImageUrl = await generateImage(contentToUpdate.imagePrompt, contentToUpdate.aspectRatio);
      setGeneratedContent(prevContent => {
        if (!prevContent) return null;
        return prevContent.map(c => 
          c.platform === platform ? { ...c, imageUrl: newImageUrl } : c
        );
      });
    } catch (err) {
      setError('Failed to regenerate image. Please try again.');
    } finally {
      setImageRegenState(prev => ({ ...prev, [platform]: false }));
    }
  }, [generatedContent]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-6 lg:p-8">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10"
        style={{backgroundImage: 'radial-gradient(circle at top right, rgb(29, 78, 216), transparent 50%), radial-gradient(circle at bottom left, rgb(124, 58, 237), transparent 50%)'}}
      ></div>
      <div className="relative max-w-7xl mx-auto flex flex-col gap-8">
        <Header />
        
        <main className="flex flex-col gap-8">
          <InputForm
            idea={idea}
            setIdea={setIdea}
            tone={tone}
            setTone={setTone}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />

          {error && (
            <div className="text-center p-4 bg-red-900/50 border border-red-700 rounded-lg">
              <p>Error: {error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(isLoading || generatedContent) && Object.values(Platform).map((platform, index) => {
              const content = generatedContent?.find(c => c.platform === platform);
              const placeholderContent: GeneratedContent = {
                  platform,
                  text: '',
                  imagePrompt: '',
                  imageUrl: '',
                  aspectRatio: AspectRatio.Square,
              };

              return (
                <ContentCard
                  key={platform}
                  content={content || placeholderContent}
                  isLoading={isLoading || !content}
                  onAspectRatioChange={handleAspectRatioChange}
                  onRegenerateImage={handleRegenerateImage}
                  isImageRegenerating={imageRegenState[platform]}
                />
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
