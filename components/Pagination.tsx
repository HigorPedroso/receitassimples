interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPageNumbers = () => {
    const pages = [];
    // Em telas pequenas, mostrar menos números de página
    const range = window.innerWidth < 640 ? 1 : 2;
    
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - range && i <= currentPage + range)
      ) {
        pages.push(i);
      } else if (i === currentPage - (range + 1) || i === currentPage + (range + 1)) {
        pages.push('...');
      }
    }
    return pages;
  };

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-2 sm:px-4 py-2 rounded-lg text-sm sm:text-base bg-white text-[#ff4800] border border-[#ff4800] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff4800] hover:text-white transition-colors"
      >
        <span className="hidden sm:inline">Anterior</span>
        <span className="sm:hidden">←</span>
      </button>
      
      <div className="flex flex-wrap gap-1">
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' ? onPageChange(page) : null}
            disabled={page === '...'}
            className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg transition-colors text-sm sm:text-base
              ${typeof page === 'number' && page === currentPage
                ? 'bg-[#ff4800] text-white'
                : page === '...'
                ? 'text-gray-500 cursor-default'
                : 'bg-white text-[#ff4800] border border-[#ff4800] hover:bg-[#ff4800] hover:text-white'
              }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-2 sm:px-4 py-2 rounded-lg text-sm sm:text-base bg-white text-[#ff4800] border border-[#ff4800] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff4800] hover:text-white transition-colors"
      >
        <span className="hidden sm:inline">Próxima</span>
        <span className="sm:hidden">→</span>
      </button>
    </div>
  );
}