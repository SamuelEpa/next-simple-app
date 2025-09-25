"use client"
import dynamic from 'next/dynamic';
import Link from 'next/link';


const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <span>Cargando mapa…</span>
    </div>
  ),
});


const MapPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center p-12 bg-gray-50">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Mapa
      </h1>

      <div className="w-full max-w-4xl h-[500px] border rounded-lg shadow-lg">
        <Map />
      </div>

      <Link href="/feed" className="mt-8 px-6 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">
        Volver al Feed
      </Link>
    </div>
  );
}

export default MapPage;