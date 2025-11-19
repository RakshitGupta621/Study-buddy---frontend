import React, { useState } from 'react';
import {
  CreditCard,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';

import {FlashcardDeckProps} from './FlashCard.types';

const FlashCard: React.FC<FlashcardDeckProps> = ({ flashcards, loading }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <CreditCard className="h-6 w-6 text-purple-500" />
          <h2 className="text-xl font-semibold text-gray-800">Flashcards</h2>
        </div>
        <div className="h-64 bg-gray-200 rounded-lg animate-pulse"></div>
      </div>
    );
  }

  if (!flashcards || flashcards.length === 0) {
    return null;
  }

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <CreditCard className="h-6 w-6 text-purple-500" />
          <h2 className="text-xl font-semibold text-gray-800">Flashcards</h2>
        </div>
        <span className="text-sm text-gray-500">
          {currentIndex + 1} / {flashcards.length}
        </span>
      </div>

      <div className="relative">
        <div
          className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-8 min-h-[300px] flex items-center justify-center cursor-pointer transition-all hover:shadow-lg"
          onClick={handleFlip}
        >
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">
              {isFlipped ? 'Answer' : 'Question'}
            </p>
            <p className="text-lg font-medium text-gray-800">
              {isFlipped ? currentCard.answer : currentCard.question}
            </p>
            <p className="text-xs text-gray-400 mt-4">Click to flip</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <button
            onClick={handlePrevious}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            disabled={flashcards.length <= 1}
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          <button
            onClick={() => {
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            disabled={flashcards.length <= 1}
          >
            Next
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlashCard;