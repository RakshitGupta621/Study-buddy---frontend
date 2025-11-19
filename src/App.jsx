// src/App.jsx
import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { BookOpen } from 'lucide-react';
import FileUpload from './components/FileUpload/FileUpload';
import SummaryCard from './components/SummaryCard/SummaryCard';
import FlashCard from './components/FlashCard/FlashCard';
import ChatInterface from './components/Chat/Chat';
import { uploadDocument, generateSummary, generateFlashcards, chatWithDocument } from './services/api';

function App() {
  const [currentDocument, setCurrentDocument] = useState(null);
  const [summary, setSummary] = useState(null);
  const [flashcards, setFlashcards] = useState([]);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [loadingFlashcards, setLoadingFlashcards] = useState(false);

  const handleUpload = async (file) => {
    // Upload document
    const uploadResponse = await uploadDocument(file);
    setCurrentDocument(uploadResponse);

    // Generate summary
    setLoadingSummary(true);
    try {
      const summaryResponse = await generateSummary(uploadResponse.id);
      setSummary(summaryResponse.summary);
    } catch (error) {
      console.error('Error generating summary:', error);
      toast.error('Failed to generate summary');
    } finally {
      setLoadingSummary(false);
    }

    // Generate flashcards
    setLoadingFlashcards(true);
    try {
      const flashcardsResponse = await generateFlashcards(uploadResponse.id);
      // Parse the flashcards if they come as a string
      let parsedFlashcards = flashcardsResponse.flashcards;
      if (typeof parsedFlashcards === 'string') {
        parsedFlashcards = JSON.parse(parsedFlashcards);
      }
      setFlashcards(parsedFlashcards);
    } catch (error) {
      console.error('Error generating flashcards:', error);
      toast.error('Failed to generate flashcards');
    } finally {
      setLoadingFlashcards(false);
    }
  };

  const handleChatMessage = async (documentId, question) => {
    return await chatWithDocument(documentId, question);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-blue-500" />
            <h1 className="text-3xl font-bold text-gray-900">
              AI Study Buddy
            </h1>
          </div>
          <p className="mt-2 text-gray-600">
            Upload your documents and let AI create study materials for you
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {!currentDocument ? (
          <div className="mt-12">
            <FileUpload onUploadSuccess={handleUpload} />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Document Info */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {currentDocument.filename}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Uploaded successfully
                  </p>
                </div>
                <button
                  onClick={() => {
                    setCurrentDocument(null);
                    setSummary(null);
                    setFlashcards([]);
                  }}
                  className="px-4 py-2 text-sm text-blue-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  Upload New Document
                </button>
              </div>
            </div>

            {/* Summary Section */}
            <SummaryCard summary={summary} loading={loadingSummary} />

            {/* Flashcards Section */}
            <FlashCard
              flashcards={flashcards}
              loading={loadingFlashcards}
            />

            {/* Chat Section */}
            {currentDocument && (
              <ChatInterface
                documentId={currentDocument.id}
                onSendMessage={handleChatMessage}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;