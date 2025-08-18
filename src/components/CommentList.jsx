import React from 'react';

function CommentList({ postId }) {
  // Placeholder for comments (to be replaced with real data in next task)
  const commentSkeletons = Array(3).fill(null); // Simulate 3 comments

  return (
    <div className="space-y-4">
      {commentSkeletons.map((_, index) => (
        <div key={index} className="bg-white p-4 rounded-lg shadow-md ml-4 border-l-4 border-gray-200">
          <div className="animate-pulse flex space-x-4">
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
          {/* Nested comment placeholder */}
          {index === 0 && (
            <div className="ml-8 mt-2">
              <div className="animate-pulse flex space-x-4">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default CommentList;