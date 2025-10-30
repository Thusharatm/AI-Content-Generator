import React from 'react';
import { Tone } from '../types';
import Spinner from './Spinner';

interface InputFormProps {
  idea: string;
  setIdea: (idea: string) => void;
  tone: Tone;
  setTone: (tone: Tone) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ idea, setIdea, tone, setTone, onSubmit, isLoading }) => {
  const tones = Object.values(Tone);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 md:p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-700">
      <div className="flex flex-col gap-4">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Enter your content idea... e.g., 'Launch a new productivity app'"
          className="w-full p-4 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-light-blue focus:outline-none transition-shadow text-white min-h-[120px] resize-y"
          disabled={isLoading}
        />
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="tone-select" className="block text-sm font-medium text-gray-400 mb-2">Select a Tone</label>
            <div className="grid grid-cols-3 gap-2">
              {tones.map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${tone === t ? 'bg-brand-light-blue text-white shadow-md' : 'bg-gray-700 hover:bg-gray-600'}`}
                  disabled={isLoading}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end">
            <button
              onClick={onSubmit}
              disabled={isLoading || !idea.trim()}
              className="w-full sm:w-auto h-12 px-8 py-3 bg-gradient-to-r from-brand-blue to-brand-light-blue text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Spinner />
                  <span>Generating...</span>
                </>
              ) : (
                'Generate Content'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputForm;
