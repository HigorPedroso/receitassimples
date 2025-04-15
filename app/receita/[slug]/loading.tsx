export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto py-4 md:py-8 px-2 md:px-4">
      <div className="relative h-48 md:h-96 mb-4 md:mb-8 rounded-lg overflow-hidden bg-gray-200 animate-pulse" />
      
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6 md:mb-8">
        <div className="max-w-2xl w-full">
          <div className="h-8 md:h-12 bg-gray-200 rounded animate-pulse mb-4 w-3/4" />
          <div className="space-y-2">
            <div className="h-4 md:h-5 bg-gray-200 rounded animate-pulse w-full" />
            <div className="h-4 md:h-5 bg-gray-200 rounded animate-pulse w-4/5" />
            <div className="h-4 md:h-5 bg-gray-200 rounded animate-pulse w-2/3" />
          </div>
        </div>
        <div className="flex md:block items-center justify-between w-full md:w-auto md:ml-8">
          <div className="flex items-center gap-2 md:gap-3 mb-0 md:mb-2">
            <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gray-200 animate-pulse flex-shrink-0" />
            <div>
              <div className="h-4 md:h-5 bg-gray-200 rounded animate-pulse w-24 md:w-32 mb-1 md:mb-2" />
              <div className="h-3 md:h-4 bg-gray-200 rounded animate-pulse w-20 md:w-24" />
            </div>
          </div>
          <div className="h-3 md:h-4 bg-gray-200 rounded animate-pulse w-24 md:w-28" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mb-6 md:mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white p-3 md:p-4 rounded-lg shadow text-center">
            <div className="h-3 md:h-4 bg-gray-200 rounded animate-pulse w-16 md:w-20 mx-auto mb-2" />
            <div className="h-5 md:h-6 bg-gray-200 rounded animate-pulse w-12 md:w-16 mx-auto" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="bg-white p-4 md:p-6 rounded-lg shadow-md">
            <div className="h-5 md:h-6 bg-gray-200 rounded animate-pulse w-32 md:w-40 mb-4" />
            <div className="space-y-3">
              {[...Array(4)].map((_, j) => (
                <div key={j} className="h-3 md:h-4 bg-gray-200 rounded animate-pulse w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="h-8 bg-gray-200 rounded animate-pulse w-32 mb-6" />
          
          <div className="flex flex-col items-center gap-4">
            <div className="flex gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
              ))}
            </div>
            
            <div className="text-center">
              <div className="h-7 bg-gray-200 rounded animate-pulse w-36 mb-2" />
              <div className="h-5 bg-gray-200 rounded animate-pulse w-24" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 md:mt-12">
        <div className="h-6 md:h-8 bg-gray-200 rounded animate-pulse w-36 md:w-48 mb-4 md:mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-40 md:h-48 bg-gray-200 animate-pulse">
                <div className="absolute top-2 md:top-3 right-2 md:right-3 bg-gray-300 animate-pulse w-16 md:w-20 h-5 md:h-6 rounded" />
                <div className="absolute inset-x-2 md:inset-x-3 bottom-2 md:bottom-3">
                  <div className="h-5 md:h-6 bg-gray-300 animate-pulse rounded mb-1 md:mb-2" />
                  <div className="h-3 md:h-4 bg-gray-300 animate-pulse rounded w-3/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}