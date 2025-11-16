// src/components/FileUpload.jsx
import { useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const FileUpload = ({ onUploadSuccess }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file) => {
    if (file.type !== 'application/pdf' && file.type !== 'text/plain') {
      toast.error('Please upload a PDF or TXT file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast.error('File size must be less than 10MB');
      return;
    }

    setUploading(true);
    try {
      await onUploadSuccess(file);
      toast.success('File uploaded successfully!');
    } catch (error) {
      toast.error('Failed to upload file. Please try again.');
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
          isDragging 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {uploading ? (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-600">Uploading and processing...</p>
          </div>
        ) : (
          <>
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4 text-lg font-medium text-gray-700">
              Drag and drop your file here
            </p>
            <p className="mt-2 text-sm text-gray-500">
              or click to browse
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Supports PDF and TXT files (max 10MB)
            </p>
            <label className="mt-6 inline-block">
              <input
                type="file"
                className="hidden"
                accept=".pdf,.txt"
                onChange={handleFileSelect}
              />
              <span className="px-6 py-3 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600 transition-colors inline-flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Choose File
              </span>
            </label>
          </>
        )}
      </div>
    </div>
  );
};

export default FileUpload;