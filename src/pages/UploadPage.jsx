import React, { useState } from 'react';
import { Upload, CheckCircle } from 'lucide-react';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [uploaded, setUploaded] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) { setFile(selectedFile); setUploaded(false); }
  };

  const handleUpload = () => {
    if (!file) return;
    setTimeout(() => { setUploaded(true); }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 text-white mt-4">
      <h1 className="text-2xl font-bold mb-6">Upload New Video</h1>
      <div className="border-2 border-dashed border-gray-600 rounded-xl p-10 flex flex-col items-center justify-center bg-yt-gray mb-6">
        <Upload size={48} className="text-gray-400 mb-4" />
        <p className="text-gray-300 mb-2">Select a video file from your device</p>
        <input type="file" accept="video/*" onChange={handleFileChange} className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700" />
      </div>
      {file && (
        <div className="bg-yt-gray p-4 rounded-xl mb-4">
          <p className="text-sm text-gray-300">File: <span className="text-white font-bold">{file.name}</span></p>
          <p className="text-xs text-gray-500">Size: {(file.size / (1024 * 1024)).toFixed(2)} MB</p>
        </div>
      )}
      <button onClick={handleUpload} disabled={!file} className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-700 text-white font-bold py-3 rounded-xl transition">
        {uploaded ? 'Uploaded!' : 'Upload Video'}
      </button>
      {uploaded && (
        <div className="mt-4 flex items-center gap-2 text-green-500">
          <CheckCircle size={20} /><span>Video uploaded (simulation).</span>
        </div>
      )}
    </div>
  );
};
export default UploadPage;
