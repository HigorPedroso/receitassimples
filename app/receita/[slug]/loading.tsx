export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="relative h-96 mb-8 rounded-lg overflow-hidden bg-gray-200 animate-pulse" />
      
      <div className="flex justify-between items-start mb-8">
        <div className="max-w-2xl w-full">
          <div className="h-12 bg-gray-200 rounded animate-pulse mb-4 w-3/4" />
          <div className="space-y-2">
            <div className="h-5 bg-gray-200 rounded animate-pulse w-full" />
            <div className="h-5 bg-gray-200 rounded animate-pulse w-4/5" />
            <div className="h-5 bg-gray-200 rounded animate-pulse w-2/3" />
          </div>
        </div>
        <div className="ml-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse flex-shrink-0" />
            <div>
              <div className="h-5 bg-gray-200 rounded animate-pulse w-32 mb-2" />
              <div className="h-4 bg-gray-200 rounded animate-pulse w-24" />
            </div>
          </div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-28 mt-2 ml-auto" />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white p-4 rounded-lg shadow text-center">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto mb-2" />
            <div className="h-6 bg-gray-200 rounded animate-pulse w-16 mx-auto" />
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {[...Array(2)].map((_, i) => (
          <div key={i}>
            <div className="h-6 bg-gray-200 rounded animate-pulse w-40 mb-4" />
            <div className="space-y-3">
              {[...Array(4)].map((_, j) => (
                <div key={j} className="h-4 bg-gray-200 rounded animate-pulse w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <div className="h-8 bg-gray-200 rounded animate-pulse w-48 mb-6" />
        <div className="grid grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48 bg-gray-200 animate-pulse">
                <div className="absolute top-3 right-3 bg-gray-300 animate-pulse w-20 h-6 rounded" />
                <div className="absolute inset-x-3 bottom-3">
                  <div className="h-6 bg-gray-300 animate-pulse rounded mb-2" />
                  <div className="h-4 bg-gray-300 animate-pulse rounded w-3/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}