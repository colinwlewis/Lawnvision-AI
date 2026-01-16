
import React, { useState, useRef, useCallback } from 'react';
import { geminiService } from '../services/geminiService';
import { GenerationState } from '../types';
import ComparisonSlider from './ComparisonSlider';

const PRESETS = [
  "Add a modern stone walkway, ornamental grasses, and warm night lighting.",
  "Replace the lawn with a xeriscaped drought-resistant garden with cacti and mulch.",
  "Add a large cedar pergola, flagstone patio, and a cozy fire pit area.",
  "English cottage style: blooming lavender, hydrangeas, and a white picket fence."
];

const VisualizerTool: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    originalImage: null,
    resultImage: null,
    prompt: '',
    status: 'idle'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ 
          ...prev, 
          originalImage: reader.result as string,
          resultImage: null, // Reset previous results when new photo uploaded
          status: 'idle'
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!state.originalImage || !state.prompt) return;

    setState(prev => ({ ...prev, status: 'processing', errorMessage: undefined }));

    try {
      const result = await geminiService.visualizeLandscape(state.originalImage, state.prompt);
      setState(prev => ({ ...prev, resultImage: result, status: 'completed' }));
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        status: 'error', 
        errorMessage: 'Failed to generate visual. Please try again with a different photo or prompt.' 
      }));
    }
  };

  const reset = () => {
    setState({
      originalImage: null,
      resultImage: null,
      prompt: '',
      status: 'idle'
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 -mt-20 relative z-20 pb-20">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left Side: Upload & Input */}
          <div className="p-8 lg:p-12 bg-gray-50 border-r border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Vision</h2>
            
            {/* Step 1: Upload */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                1. Upload Current Photo
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`relative group cursor-pointer border-2 border-dashed rounded-2xl transition-all duration-300 flex flex-col items-center justify-center overflow-hidden
                  ${state.originalImage ? 'border-emerald-500 h-64' : 'border-gray-300 hover:border-emerald-400 h-64 bg-white'}
                `}
              >
                {state.originalImage ? (
                  <>
                    <img src={state.originalImage} className="w-full h-full object-cover" alt="Original" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="text-white font-medium bg-black/20 px-4 py-2 rounded-lg backdrop-blur-sm">Change Photo</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    </div>
                    <p className="text-gray-600 font-medium">Click to upload your property photo</p>
                    <p className="text-gray-400 text-sm mt-1">High resolution works best</p>
                  </div>
                )}
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*" 
              />
            </div>

            {/* Step 2: Instructions */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                2. Landscaping Instructions
              </label>
              <textarea 
                value={state.prompt}
                onChange={(e) => setState(prev => ({ ...prev, prompt: e.target.value }))}
                placeholder="Ex: Add a stone fire pit area, a vegetable garden with raised beds, and several maple trees..."
                className="w-full h-32 p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none shadow-sm outline-none"
              />
              
              <div className="mt-4">
                <p className="text-xs font-medium text-gray-400 mb-2">TRY A PRESET:</p>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((preset, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setState(prev => ({ ...prev, prompt: preset }))}
                      className="text-xs px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full hover:border-emerald-400 hover:text-emerald-600 transition-colors shadow-sm"
                    >
                      {preset.split(':')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button 
                onClick={handleGenerate}
                disabled={state.status === 'processing' || !state.originalImage || !state.prompt}
                className="flex-1 bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {state.status === 'processing' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Designing...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                    Visualize Project
                  </>
                )}
              </button>
              
              {(state.resultImage || state.originalImage) && (
                <button 
                  onClick={reset}
                  className="px-6 border border-gray-200 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all"
                  title="Reset"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              )}
            </div>

            {state.status === 'error' && (
              <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {state.errorMessage}
              </div>
            )}
          </div>

          {/* Right Side: Results Display */}
          <div className="p-8 lg:p-12 flex flex-col">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Visual Result</h2>
            
            <div className="flex-1 flex flex-col justify-center">
              {state.status === 'processing' ? (
                <div className="text-center p-12">
                  <div className="relative w-24 h-24 mx-auto mb-8">
                    <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Drafting Your Oasis...</h3>
                  <p className="text-gray-500 max-w-xs mx-auto">Our AI architect is placing your trees and arranging your new landscape. This usually takes 5-10 seconds.</p>
                </div>
              ) : state.resultImage && state.originalImage ? (
                <div className="animate-in fade-in duration-700">
                  <ComparisonSlider before={state.originalImage} after={state.resultImage} />
                  <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <div>
                      <h4 className="font-bold text-emerald-900">Project Concept Ready</h4>
                      <p className="text-emerald-700 text-sm">Use the slider to compare before and after.</p>
                    </div>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = state.resultImage!;
                        link.download = 'landscape-vision.png';
                        link.click();
                      }}
                      className="bg-white text-emerald-700 px-6 py-2.5 rounded-lg font-semibold shadow-sm hover:bg-emerald-100 transition-colors flex items-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0L8 8m4-4v12" />
                      </svg>
                      Download Result
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-12 border-2 border-dashed border-gray-200 rounded-3xl h-full flex flex-col items-center justify-center bg-gray-50/50">
                  <div className="w-20 h-20 bg-gray-100 text-gray-300 rounded-full flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-400">Preview Area</h3>
                  <p className="text-gray-400 max-w-xs mx-auto mt-2">Upload a photo and add instructions on the left to see the magic happen.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Snap & Upload</h3>
          <p className="text-gray-500 leading-relaxed">Simply take a photo of your existing yard from a mobile device or upload one from your professional portfolio.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Instant Feedback</h3>
          <p className="text-gray-500 leading-relaxed">Collaborate with clients in real-time. Change the vision from "Modern" to "Traditional" in seconds.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04a11.357 11.357 0 00-1.573 11.37c1.274 4.057 5.065 7.105 9.491 8.301a11.952 11.952 0 009.491-8.301 11.359 11.359 0 00-1.573-11.37z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">Project Confidence</h3>
          <p className="text-gray-500 leading-relaxed">Help clients say "Yes" faster by removing the guesswork. Perfect for pre-sale visualization and quotes.</p>
        </div>
      </div>
    </div>
  );
};

export default VisualizerTool;
