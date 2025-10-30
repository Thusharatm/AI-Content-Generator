import React from 'react';
import { Platform, AspectRatio, GeneratedContent } from '../types';
import LinkedInIcon from './icons/LinkedInIcon';
import TwitterIcon from './icons/TwitterIcon';
import InstagramIcon from './icons/InstagramIcon';
import Spinner from './Spinner';

interface ContentCardProps {
  content: GeneratedContent;
  isLoading: boolean;
  onAspectRatioChange: (platform: Platform, aspectRatio: AspectRatio) => void;
  onRegenerateImage: (platform: Platform) => void;
  isImageRegenerating: boolean;
}

const platformIcons: { [key in Platform]: React.ReactNode } = {
  [Platform.LinkedIn]: <LinkedInIcon />,
  [Platform.Twitter]: <TwitterIcon />,
  [Platform.Instagram]: <InstagramIcon />,
};

const aspectRatios = Object.values(AspectRatio);

const ContentCard: React.FC<ContentCardProps> = ({ content, isLoading, onAspectRatioChange, onRegenerateImage, isImageRegenerating }) => {
  const { platform, text, imageUrl, aspectRatio } = content;

  return (
    <div className="bg-gray-800/60 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg overflow-hidden flex flex-col animate-fade-in">
      <div className="p-4 flex justify-between items-center bg-gray-900/50">
        <div className="flex items-center gap-3">
          {platformIcons[platform]}
          <h3 className="text-xl font-bold text-white">{platform}</h3>
        </div>
      </div>

      <div className="p-4 flex-grow">
        {isLoading ? (
          <div className="space-y-3">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
          </div>
        ) : (
          <p className="text-gray-300 whitespace-pre-wrap">{text}</p>
        )}
      </div>

      <div className="p-4 bg-gray-900/20 mt-auto">
        <div className="aspect-w-16 aspect-h-9 mb-4 rounded-lg overflow-hidden bg-gray-700">
           {isLoading || isImageRegenerating ? (
             <div className="w-full h-full flex items-center justify-center bg-gray-700">
                <Spinner size="h-10 w-10"/>
             </div>
           ) : (
            <img src={imageUrl} alt={`${platform} post image`} className="w-full h-full object-cover" />
           )}
        </div>
        
        {!isLoading && (
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={aspectRatio}
              onChange={(e) => onAspectRatioChange(platform, e.target.value as AspectRatio)}
              className="flex-grow bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
              disabled={isImageRegenerating}
            >
              {aspectRatios.map(ar => <option key={ar} value={ar}>{ar}</option>)}
            </select>
            <button
              onClick={() => onRegenerateImage(platform)}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              disabled={isImageRegenerating}
            >
              {isImageRegenerating ? <Spinner size="h-4 w-4" /> : 'Regenerate'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentCard;
