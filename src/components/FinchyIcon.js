import React from 'react';

const FinchyIcon = ({ className = "w-6 h-6", ...props }) => {
  return (
    <img src="/finchy-blank-background.png" alt="Finchy" className={className} {...props} />
  );
};

export default FinchyIcon;
