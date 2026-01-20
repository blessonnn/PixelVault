import React, { useState } from 'react';
import Dropzone from './components/Dropzone';
import { Lock, ArrowRight, Download, Copy, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const API_URL = 'http://127.0.0.1:8000';

function App() {
  const [mode, setMode] = useState('encode'); // 'encode' | 'decode'
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [result, setResult] = useState(null); // URL for image or text for decode
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleFileSelect = (selected) => {
    setFile(selected);
    setResult(null);
    setError('');
  };

  const handleClear = () => {
    setFile(null);
    setResult(null);
    setText('');
    setError('');
  };

  const handleProcess = async () => {
    if (!file) return;
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('image', file);

    try {
      if (mode === 'encode') {
        if (!text) {
          setError('Please enter some text to hide.');
          setLoading(false);
          return;
        }
        formData.append('text', text);
        
        const response = await fetch(`${API_URL}/api/encode`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.detail || 'Encoding failed');
        }

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setResult(url);
      } else {
        const response = await fetch(`${API_URL}/api/decode`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.detail || 'Decoding failed');
        }

        const data = await response.json();
        setResult(data.text);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans antialiased text-gray-900">
      <div className="w-full max-w-xl">
        
        {/* Header */}
        <header className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">PixelVault</h1>
          </div>
          
          <div className="bg-gray-200 p-1 rounded-full flex gap-1 relative">
             {/* Simple Toggle */}
             {['encode', 'decode'].map((m) => (
               <button
                 key={m}
                 onClick={() => {
                   setMode(m);
                   handleClear();
                 }}
                 className={clsx(
                   "relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 z-10",
                   mode === m ? "text-white" : "text-gray-500 hover:text-gray-900"
                 )}
               >
                 {m.charAt(0).toUpperCase() + m.slice(1)}
               </button>
             ))}
             <motion.div 
               className="absolute top-1 bottom-1 bg-black rounded-full"
               layoutId="toggle"
               initial={false}
               animate={{
                 left: mode === 'encode' ? '4px' : 'calc(50% + 2px)',
                 width: 'calc(50% - 6px)'
               }}
               transition={{ type: "spring", stiffness: 400, damping: 30 }}
             />
          </div>
        </header>

        {/* Main Card */}
        <motion.div 
          layout
          className="bg-white rounded-[32px] shadow-xl shadow-gray-200/50 p-8 border border-gray-100 overflow-hidden"
        >
          <div className="space-y-8">
            
            {/* Upload Area */}
            <Dropzone onFileSelect={handleFileSelect} selectedFile={file} onClear={handleClear} />

            <AnimatePresence mode='wait'>
              {/* Encode Input */}
              {mode === 'encode' && file && !result && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <label className="text-sm font-medium text-gray-700 ml-1">Secret Message</label>
                  <textarea 
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type your secret message here..."
                    className="w-full h-32 p-4 bg-gray-50 border-0 rounded-2xl resize-none focus:ring-2 focus:ring-black/5 outline-none transition-all placeholder:text-gray-400"
                  />
                </motion.div>
              )}

              {/* Decode Result */}
              {mode === 'decode' && result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gray-50 rounded-2xl p-6 relative group"
                >
                   <p className="text-gray-800 leading-relaxed break-words font-mono text-sm">{result}</p>
                   <button 
                     onClick={copyToClipboard}
                     className="absolute top-4 right-4 p-2 bg-white rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:scale-105"
                   >
                     {copied ? <Check size={16} className="text-green-500"/> : <Copy size={16} />}
                   </button>
                </motion.div>
              )}

              {/* Encode Result (Download) */}
              {mode === 'encode' && result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-100 rounded-2xl p-6 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <Lock size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-900">Message Encoded</h3>
                      <p className="text-sm text-green-700">Your image is ready to download</p>
                    </div>
                  </div>
                  <a 
                    href={result} 
                    download={`pixelvault_secret_${Date.now()}.png`}
                    className="px-4 py-2 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-sm hover:shadow-md flex items-center gap-2"
                  >
                    <Download size={16} />
                    Download
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            {error && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">
                 {error}
               </motion.div>
            )}

            {/* Action Button */}
            {!result && (
              <button
                onClick={handleProcess}
                disabled={!file || loading || (mode === 'encode' && !text)}
                className={clsx(
                  "w-full py-4 rounded-2xl flex items-center justify-center gap-2 font-medium transition-all duration-300",
                  !file || loading || (mode === 'encode' && !text)
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-black text-white hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                )}
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    {mode === 'encode' ? 'Hide Message' : 'Reveal Message'}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            )}
            
            {/* Reset Button (only when result is shown) */}
            {result && (
              <button
                onClick={handleClear}
                className="w-full py-3 text-gray-500 text-sm font-medium hover:text-black transition-colors"
              >
                Start Over
              </button>
            )}

          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
