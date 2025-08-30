import React from 'react'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col gap-4 w-full max-w-md text-center">
        <h1 className="text-4xl font-bold text-red-600 mb-2">404 Not Found</h1>
        <p className="text-gray-700 mb-4">
          The page you're looking for doesn't exist!
        </p>
        <a
          href="/"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}

export default NotFound;