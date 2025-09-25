'use client';

import { ReactNode } from 'react';

interface MarkdownRendererProps {
  text: string;
  isTyping?: boolean;
}

// Función para detectar URLs
const detectUrls = (text: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.split(urlRegex);
};

// Función para verificar si un string es una URL
const isUrl = (str: string) => {
  return /^https?:\/\//.test(str);
};

// Función para renderizar texto con enlaces
const renderTextWithLinks = (text: string) => {
  const parts = detectUrls(text);
  
  return parts.map((part, index) => {
    if (isUrl(part)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 underline break-all"
        >
          {part}
        </a>
      );
    }
    return part;
  });
};

// Función para procesar markdown
const processMarkdown = (text: string): ReactNode[] => {
  const lines = text.split('\n');
  const elements: ReactNode[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Título principal (# Título)
    if (line.match(/^#\s+/)) {
      const title = line.replace(/^#\s+/, '');
      elements.push(
        <h1 key={i} className="text-2xl font-bold text-gray-800 mb-4 mt-6 first:mt-0">
          {renderTextWithLinks(title)}
        </h1>
      );
    }
    // Subtítulo (## Subtítulo)
    else if (line.match(/^##\s+/)) {
      const subtitle = line.replace(/^##\s+/, '');
      elements.push(
        <h2 key={i} className="text-xl font-semibold text-gray-700 mb-3 mt-5 first:mt-0">
          {renderTextWithLinks(subtitle)}
        </h2>
      );
    }
    // Sub-subtítulo (### Sub-subtítulo)
    else if (line.match(/^###\s+/)) {
      const subsubtitle = line.replace(/^###\s+/, '');
      elements.push(
        <h3 key={i} className="text-lg font-medium text-gray-600 mb-2 mt-4 first:mt-0">
          {renderTextWithLinks(subsubtitle)}
        </h3>
      );
    }
    // Lista con viñetas (- item)
    else if (line.match(/^-\s+/)) {
      const item = line.replace(/^-\s+/, '');
      elements.push(
        <li key={i} className="ml-4 mb-1 text-gray-700">
          • {renderTextWithLinks(item)}
        </li>
      );
    }
    // Lista numerada (1. item)
    else if (line.match(/^\d+\.\s+/)) {
      const match = line.match(/^(\d+)\.\s+(.+)/);
      if (match) {
        const number = match[1];
        const item = match[2];
        elements.push(
          <li key={i} className="ml-4 mb-1 text-gray-700">
            {number}. {renderTextWithLinks(item)}
          </li>
        );
      }
    }
    // Código en línea (`código`)
    else if (line.includes('`')) {
      const parts = line.split(/(`[^`]+`)/g);
      elements.push(
        <p key={i} className="mb-2 text-gray-700">
          {parts.map((part, partIndex) => {
            if (part.startsWith('`') && part.endsWith('`')) {
              const code = part.slice(1, -1);
              return (
                <code key={partIndex} className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">
                  {code}
                </code>
              );
            }
            return renderTextWithLinks(part);
          })}
        </p>
      );
    }
    // Línea vacía
    else if (line.trim() === '') {
      elements.push(<br key={i} />);
    }
    // Párrafo normal
    else {
      elements.push(
        <p key={i} className="mb-2 text-gray-700">
          {renderTextWithLinks(line)}
        </p>
      );
    }
  }
  
  return elements;
};

export default function MarkdownRenderer({ text, isTyping = false }: MarkdownRendererProps) {
  const elements = processMarkdown(text);
  
  return (
    <div className="prose prose-sm max-w-none">
      {elements}
    </div>
  );
}
