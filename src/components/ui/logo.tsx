import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  wrapperClassName?: string;
}

const Logo: React.FC<LogoProps> = ({
  className = '',
  wrapperClassName = '',
}) => {
  return (
    <div className={cn('', wrapperClassName)}>
      <Link href="/" className={cn('flex items-center gap-2', className)}>
        <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          HOA Alchemy
        </span>
      </Link>
    </div>
  );
};

export default Logo;
