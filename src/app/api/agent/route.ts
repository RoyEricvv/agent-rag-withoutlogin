import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const idagente = searchParams.get('idagente');
    const msg = searchParams.get('msg');
    
    if (!idagente || !msg) {
      return new Response('Faltan parámetros idagente o msg', {
        status: 400,
        headers: { 'Content-Type': 'text/plain' }
      });
    }
    
    const url = `http://localhost:8080/agent?idagente=${encodeURIComponent(idagente)}&msg=${encodeURIComponent(msg)}`;
    console.log('Proxy enviando petición a:', url);
    
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'text/plain',
      }
    });
    
    console.log('Respuesta del backend:', res.status, res.statusText);
    
    if (!res.ok) {
      throw new Error(`Error del servidor backend: ${res.status} ${res.statusText}`);
    }
    
    const text = await res.text();
    console.log('Texto de respuesta:', text);
    
    return new Response(text, {
      status: 200,
      headers: { 
        'Content-Type': 'text/plain',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    });
  } catch (error) {
    console.error('Error en proxy:', error);
    return new Response(`Error del proxy: ${error instanceof Error ? error.message : 'Error desconocido'}`, {
      status: 500,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
}
