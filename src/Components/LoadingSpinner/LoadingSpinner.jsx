import React from 'react';
import { ClockLoader } from 'react-spinners';

const LoadingSpinner = () => {
    return (
        <div className='flex justify-center items-center h-[calc(100vh-407px)]'>
            <ClockLoader></ClockLoader>
        </div>
    );
};

export default LoadingSpinner;