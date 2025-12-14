'use client';

import { useState, useEffect } from 'react';

interface PaginatedMessageProps {
  content: string;
  chunkSize?: number;
}

export default function PaginatedMessage({ content, chunkSize = 600 }: PaginatedMessageProps) {
  const [currentPage, setCurrentPage] = useState(0);
  
  // Reset to first page when content changes
  useEffect(() => {
    setCurrentPage(0);
  }, [content]);
  
  // Split content into chunks
  const chunks: string[] = [];
  for (let i = 0; i < content.length; i += chunkSize) {
    chunks.push(content.slice(i, i + chunkSize));
  }
  
  const totalPages = chunks.length;
  const hasMultiplePages = totalPages > 1;
  
  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };
  
  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };
  
  return (
    <div>
      <p className="leading-relaxed text-sm">
        {chunks[currentPage]}
        {hasMultiplePages && currentPage < totalPages - 1 && '...'}
      </p>
      
      {hasMultiplePages && (
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-primary-dark/30">
          <button
            onClick={goToPrevPage}
            disabled={currentPage === 0}
            className="p-1.5 rounded-full hover:bg-primary-dark/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Previous"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          
          <span className="text-xs text-foreground/60 font-medium">
            {currentPage + 1} / {totalPages}
          </span>
          
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages - 1}
            className="p-1.5 rounded-full hover:bg-primary-dark/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Next"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
