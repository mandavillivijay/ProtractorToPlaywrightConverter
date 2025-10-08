import React from 'react';
import { CheckCircle, Clock, AlertCircle, Download } from 'lucide-react';

const ConversionProgress = ({ status, onComplete }) => {
  const getStatusIcon = () => {
    switch (status.status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-6 h-6 text-red-500" />;
      default:
        return <Clock className="w-6 h-6 text-blue-500" />;
    }
  };

  const getStatusColor = () => {
    switch (status.status) {
      case 'completed':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      default:
        return 'text-blue-600';
    }
  };

  const getProgressBarColor = () => {
    switch (status.status) {
      case 'completed':
        return 'bg-green-500';
      case 'error':
        return 'bg-red-500';
      default:
        return 'bg-blue-500';
    }
  };

  React.useEffect(() => {
    if (status.status === 'completed') {
      onComplete();
    }
  }, [status.status, onComplete]);

  const handleDownload = () => {
    console.log('Download clicked, status:', status);
    if (status.downloadUrl) {
      console.log('Downloading from:', `http://localhost:3001${status.downloadUrl}`);
      // Create a temporary link element to trigger download
      const link = document.createElement('a');
      link.href = `http://localhost:3001${status.downloadUrl}`;
      link.download = 'converted-playwright-project.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      console.error('No download URL available');
    }
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-4">
        {getStatusIcon()}
        <h3 className="text-lg font-semibold text-gray-900">
          Conversion Progress
        </h3>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>{status.message}</span>
            <span>{status.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor()}`}
              style={{ width: `${status.progress}%` }}
            />
          </div>
        </div>

        {status.status === 'completed' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-800 font-medium">Conversion completed!</p>
                <p className="text-green-600 text-sm">
                  Your Playwright project is ready for download.
                </p>
              </div>
              <button
                onClick={handleDownload}
                className="btn-primary flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        )}

        {status.status === 'error' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 font-medium">Conversion failed</p>
            <p className="text-red-600 text-sm mt-1">
              {status.message}
            </p>
          </div>
        )}

        <div className="text-sm text-gray-500">
          <p>Status: <span className={getStatusColor()}>{status.status}</span></p>
        </div>
      </div>
    </div>
  );
};

export default ConversionProgress;

