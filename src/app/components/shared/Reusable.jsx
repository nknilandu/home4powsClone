import React from 'react';

const Reusable = ({children}) => {
    return (
        <div className='bg-linear-to-r from-indigo-600 to-blue-600 
           hover:from-indigo-700 hover:to-blue-700
           bg-clip-text text-transparent font-bold text-md'>
           {children} 
        </div>
    );
};

export default Reusable;