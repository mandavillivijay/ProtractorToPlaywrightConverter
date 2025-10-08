import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import FileUpload from './components/FileUpload';
import ConversionProgress from './components/ConversionProgress';
import CodeComparison from './components/CodeComparison';
import Header from './components/Header';

function App() {
  const [socket, setSocket] = useState(null);
  const [uploadId, setUploadId] = useState(null);
  const [conversionStatus, setConversionStatus] = useState(null);
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    newSocket.on('conversion-progress', (data) => {
      console.log('Conversion progress received:', data);
      setConversionStatus(data);
    });

    return () => newSocket.close();
  }, []);

  const handleUploadSuccess = (uploadData) => {
    setUploadId(uploadData.uploadId);
    setConversionStatus({
      status: 'uploaded',
      message: 'File uploaded successfully',
      progress: 0
    });
  };

  const handleConversionComplete = () => {
    setShowComparison(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Protractor to Playwright Converter
            </h1>
            <p className="text-xl text-gray-600">
              Convert your Protractor test automation projects to Playwright framework
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <FileUpload 
                onUploadSuccess={handleUploadSuccess}
                disabled={conversionStatus?.status === 'converting'}
              />
              
              {conversionStatus && (
                <ConversionProgress 
                  status={conversionStatus}
                  onComplete={handleConversionComplete}
                />
              )}
            </div>

            <div className="space-y-6">
              {showComparison && uploadId && (
                <CodeComparison uploadId={uploadId} />
              )}
              
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  What gets converted?
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Element locators (by.css, by.id, etc.)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Browser actions (get, navigate, etc.)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Test structure (describe, it blocks)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Configuration files
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Package.json with Playwright dependencies
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

