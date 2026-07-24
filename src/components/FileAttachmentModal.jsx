import React, { useState, useRef } from 'react';

export default function FileAttachmentModal({ isOpen, onClose, onFileUploadSuccess }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleDropzoneClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadSubmit = () => {
    if (!selectedFile) return;
    onFileUploadSuccess(selectedFile);
    setSelectedFile(null);
    onClose();
  };

  const getExtensionBadge = (filename) => {
    return filename.split('.').pop().toUpperCase();
  };

  const getFormattedSize = (sizeBytes) => {
    return `${(sizeBytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-[12px] max-w-md w-full p-6 shadow-2xl border border-[#E5E7EB]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#1A1A1A] font-['Georgia']">
            Attach Context File
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-lg">
            &times;
          </button>
        </div>

        <p className="text-xs text-[#6B7280] mb-4">
          Supports .pdf, .docx, .xlsx, and .pptx files. Processed files divert schema modifications to Diff Review Queue.
        </p>

        {/* Hidden HTML File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.docx,.xlsx,.pptx"
          className="hidden"
        />

        {/* Clickable & Drag-and-Drop Dropzone Container */}
        <div
          onClick={handleDropzoneClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border-2 border-dashed border-[#A3C1B0] bg-[#E6EFEA]/40 p-8 rounded-xl text-center mb-6 cursor-pointer hover:border-[#1E5641] transition-all"
        >
          {!selectedFile ? (
            <div>
              <div className="w-12 h-12 rounded-full bg-[#E6EFEA] text-[#1E5641] mx-auto flex items-center justify-center mb-3 font-bold text-2xl shadow-sm">
                +
              </div>
              <span className="text-sm font-bold text-[#1A1A1A] block">
                Click or Drag & Drop File Here
              </span>
              <span className="text-xs text-[#6B7280] block mt-1">
                Supports .pdf, .docx, .xlsx, .pptx
              </span>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-[#A3C1B0] shadow-sm">
              <div className="flex items-center space-x-3 text-left min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#1E5641] text-white flex items-center justify-center font-bold text-xs uppercase shrink-0">
                  {getExtensionBadge(selectedFile.name)}
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-bold text-[#1A1A1A] block font-mono truncate max-w-[180px]">
                    {selectedFile.name}
                  </span>
                  <span className="text-xs text-[#6B7280] block">
                    {getFormattedSize(selectedFile.size)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRemoveFile}
                className="text-xs text-red-600 font-bold hover:underline shrink-0 ml-2"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-[#6B7280]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleUploadSubmit}
            disabled={!selectedFile}
            className={`px-6 py-3 text-sm font-bold rounded-xl shadow-sm transition-colors ${
              selectedFile
                ? 'bg-[#1E5641] hover:bg-[#164332] text-white'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Upload & Route Document
          </button>
        </div>
      </div>
    </div>
  );
}
