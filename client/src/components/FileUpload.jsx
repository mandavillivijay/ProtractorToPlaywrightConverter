import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, AlertCircle } from 'lucide-react';

const FileUpload = ({ onUploadSuccess, disabled }) => {
  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    
    try {
      const formData = new FormData();
      formData.append('project', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      onUploadSuccess(result);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    }
  }, [onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/zip': ['.zip']
    },
    multiple: false,
    disabled
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Upload Protractor Project
      </h3>
      
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
          ${isDragActive && !isDragReject ? 'border-primary-500 bg-primary-50' : ''}
          ${isDragReject ? 'border-red-500 bg-red-50' : ''}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary-400'}
          ${!isDragActive && !isDragReject ? 'border-gray-300' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full">
            {isDragReject ? (
              <AlertCircle className="w-8 h-8 text-red-500" />
            ) : (
              <Upload className="w-8 h-8 text-gray-400" />
            )}
          </div>
          
          <div>
            {isDragActive ? (
              isDragReject ? (
                <p className="text-red-600 font-medium">Only ZIP files are allowed</p>
              ) : (
                <p className="text-primary-600 font-medium">Drop the file here...</p>
              )
            ) : (
              <div>
                <p className="text-gray-600 font-medium mb-2">
                  Drag & drop your Protractor project ZIP file here
                </p>
                <p className="text-gray-500 text-sm">
                  or click to browse files
                </p>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <File className="w-4 h-4" />
            <span>ZIP files only</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p className="mb-2">Supported project structure:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-500">
          <li>protractor.conf.js</li>
          <li>Test files (*.spec.js, *.test.js)</li>
          <li>Page Object files</li>
          <li>package.json</li>
        </ul>
      </div>
    </div>
  );
};

export default FileUpload;

