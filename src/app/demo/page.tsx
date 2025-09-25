'use client';

import ChatBubble from '../components/ChatBubble';

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Nutrisport</h1>
              <p className="text-gray-600">Tu tienda de nutrición y deporte</p>
            </div>
            <div className="text-sm text-gray-500">
              Haz clic en el botón de chat para probar
            </div>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Producto 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-green-100 flex items-center justify-center">
              <span className="text-4xl">💪</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Proteína Whey</h3>
              <p className="text-gray-600 mb-4">Proteína de suero de leche de alta calidad para el desarrollo muscular.</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-green-600">$29.99</span>
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
                  Comprar
                </button>
              </div>
            </div>
          </div>

          {/* Producto 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-blue-100 flex items-center justify-center">
              <span className="text-4xl">🏃</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Creatina Monohidrato</h3>
              <p className="text-gray-600 mb-4">Suplemento para aumentar la fuerza y el rendimiento deportivo.</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-green-600">$19.99</span>
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
                  Comprar
                </button>
              </div>
            </div>
          </div>

          {/* Producto 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-yellow-100 flex items-center justify-center">
              <span className="text-4xl">🥤</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">BCAA</h3>
              <p className="text-gray-600 mb-4">Aminoácidos de cadena ramificada para la recuperación muscular.</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-green-600">$24.99</span>
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
                  Comprar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sección de información */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¿Necesitas ayuda con tu nutrición?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Nuestro asistente de IA está aquí para ayudarte con cualquier pregunta sobre nutrición y deporte.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-green-800 mb-4">
              💬 <strong>Haz clic en el botón de chat</strong> en la esquina inferior derecha para:
            </p>
            <ul className="text-green-700 text-left space-y-2">
              <li>• Obtener recomendaciones personalizadas</li>
              <li>• Resolver dudas sobre productos</li>
              <li>• Crear planes de nutrición</li>
              <li>• Consejos de entrenamiento</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Burbuja de chat */}
      <ChatBubble 
        chatUrl="/chat"
        position="bottom-right"
        size="medium"
      />
    </div>
  );
}
