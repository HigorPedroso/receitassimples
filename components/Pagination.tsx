interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - 2 && i <= currentPage + 2)
      ) {
        pages.push(i);
      } else if (i === currentPage - 3 || i === currentPage + 3) {
        pages.push('...');
      }
    }
    return pages;
  };

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg bg-white text-[#ff4800] border border-[#ff4800] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff4800] hover:text-white transition-colors"
      >
        Anterior
      </button>
      
      <div className="flex space-x-1">
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' ? onPageChange(page) : null}
            disabled={page === '...'}
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors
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
        className="px-4 py-2 rounded-lg bg-white text-[#ff4800] border border-[#ff4800] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff4800] hover:text-white transition-colors"
      >
        Próxima
      </button>
    </div>
  );
}