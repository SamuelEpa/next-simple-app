import Link from 'next/link';
import fakePosts from "@/data/dataFake"


const FeedPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center p-12 bg-gray-50">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Publicaciones
      </h1>

      <div className="w-full max-w-2xl space-y-6">
        {fakePosts.map((post) => (
          <div key={post.id}
            className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm"
          >
            <h2 className="text-2xl font-semibold text-blue-700">
              {post.title}
            </h2>
            <p className="mt-2 text-gray-600">
              <span className="font-medium">
                {post.author}
              </span>
            </p>
            <p className="mt-4 text-gray-800">
              {post.text}
            </p>
          </div>
        ))}
      </div>

      <Link
        href="/mapa"
        className="mt-8 px-6 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">
        Ir al Mapa
      </Link>
    </div>
  );
}

export default FeedPage;