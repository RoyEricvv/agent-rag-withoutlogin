'use client';

import { useState, FormEvent } from 'react';
import LoadingSpinner from './components/LoadingSpinner';
import TypewriterText from './components/TypewriterText';
import MarkdownRenderer from './components/MarkdownRenderer';

type Mensaje = { 
  de: 'usuario' | 'bot'; 
  texto: string; 
  isTyping?: boolean;
};

export default function Page() {
  const [chat, setChat] = useState<Mensaje[]>([]);
  const [msg,  setMsg]  = useState('');
  const [loading, setLoading] = useState(false);

  const enviar = async (e: FormEvent) => {
    e.preventDefault(); if (!msg) return;
    setLoading(true);
    
    // Añadir mensaje del usuario inmediatamente
    setChat(c => [...c, { de: 'usuario', texto: msg }]);
    const userMessage = msg;
    setMsg('');
    
    try {
      const url = `/api/agent?idagente=pruebabotv3s4e&msg=${encodeURIComponent(userMessage)}`;
      console.log('Enviando petición a:', url);
      
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        }
      });
      
      console.log('Respuesta recibida:', res.status, res.statusText);
      
      if (!res.ok) {
        throw new Error(`Error del servidor: ${res.status} ${res.statusText}`);
      }
      
      const texto = await res.text();
      console.log('Texto de respuesta:', texto);
      
      // Añadir mensaje del bot con efecto de escritura
      setChat(c => [...c, { de: 'bot', texto, isTyping: true }]);
    } catch (error) {
      console.error('Error detallado:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setChat(c => [...c, { de: 'bot', texto: `Error: ${errorMessage}`, isTyping: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleTypingComplete = (index: number) => {
    setChat(c => c.map((msg, i) => 
      i === index ? { ...msg, isTyping: false } : msg
    ));
  };

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex-1 overflow-y-auto space-y-3 pb-4">
        {chat.map((m,i) => (
          <div key={i}
            className={`p-3 rounded max-w-[70%] text-black ${m.de==='usuario'? 'ml-auto bg-blue-100':'mr-auto bg-green-100'}`}>
            {m.de === 'bot' && m.isTyping ? (
              <TypewriterText 
                text={m.texto} 
                speed={15}
                onComplete={() => handleTypingComplete(i)}
              />
            ) : (
              <MarkdownRenderer text={m.texto} />
            )}
          </div>
        ))}
        {loading && (
          <div className="p-3 rounded max-w-[70%] mr-auto bg-green-100 text-black flex items-center gap-2">
            <LoadingSpinner />
            <span>Pensando...</span>
          </div>
        )}
      </div>
      <form onSubmit={enviar} className="mt-2 flex gap-2">
        <input
          className="flex-1 rounded border px-3 py-2 text-blue-600"
          placeholder="Escribe tu mensaje…"
          value={msg}
          onChange={e => setMsg(e.target.value)}
          disabled={loading}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? '…' : 'Enviar'}
        </button>
      </form>
    </div>
  );
}