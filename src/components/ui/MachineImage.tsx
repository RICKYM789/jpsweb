import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO } from '../../data/company';

interface MachineImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  eager?: boolean;
}

export const MachineImage: React.FC<MachineImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-contain',
  aspectClass = '',
  eager = true,
}) => {
  const [currentSrc, setCurrentSrc] = useState(src || COMPANY_INFO.logoUrl);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const nextSrc = src || COMPANY_INFO.logoUrl;
    setCurrentSrc(nextSrc);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const handleError = () => {
    if (currentSrc.includes('-500x500.jpg')) {
      setCurrentSrc(currentSrc.replace('-500x500.jpg', '-250x250.jpg'));
    } else if (currentSrc !== COMPANY_INFO.logoUrl) {
      setCurrentSrc(COMPANY_INFO.logoUrl);
    } else {
      setLoaded(true);
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden ${aspectClass}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-200/70 via-slate-100/80 to-slate-200/70 pointer-events-none" />
      )}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`${className} transition-transform duration-500`}
      />
    </div>
  );
};
