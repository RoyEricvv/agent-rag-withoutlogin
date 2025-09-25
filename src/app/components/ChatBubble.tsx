'use client';

import { useState } from 'react';

interface ChatBubbleProps {
  chatUrl?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  size?: 'small' | 'medium' | 'large';
}

export default function ChatBubble({ 
  chatUrl = '/chat',
  position = 'bottom-right',
  size = 'medium'
}: ChatBubbleProps) {
  const [isOpen, setIsOpen] = useState(false);

  const positionClasses = {
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4'
  };

  const sizeClasses = {
    'small': 'w-80 h-96',
    'medium': 'w-96 h-[500px]',
    'large': 'w-[500px] h-[600px]'
  };

  const bubbleSizeClasses = {
    'small': 'w-14 h-14',
    'medium': 'w-16 h-16',
    'large': 'w-20 h-20'
  };

  return (
    <>
      {/* Burbuja flotante */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed ${positionClasses[position]} ${bubbleSizeClasses[size]} bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50`}
        title="Abrir chat"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {/* Iframe del chat */}
      {isOpen && (
        <div className={`fixed ${positionClasses[position]} ${sizeClasses[size]} z-40`}>
          <div className="bg-white rounded-lg shadow-2xl border overflow-hidden">
            <iframe
              src={chatUrl}
              className="w-full h-full border-0"
              title="Chat Nutrisport"
            />
          </div>
        </div>
      )}
    </>
  );
}
