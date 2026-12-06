import React from 'react';

const LoadingScreen = ({ message = 'Loading' }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] w-full bg-[var(--bg)]">
            <div className="loader-core" />
            <p className="loading-text font-mono">
                {message}
            </p>
        </div>
    );
};

export default LoadingScreen;
