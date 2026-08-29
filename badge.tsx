'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-navy text-white hover:bg-navy/80',
        secondary: 'border-transparent bg-gray-100 text-gray-900 hover:bg-gray-100/80 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-800/80',
        destructive: 'border-transparent bg-red-600 text-white hover:bg-red-600/80',
        outline: 'text-gray-900 border-gray-300 dark:border-gray-600 dark:text-gray-100',
        success: 'border-transparent bg-green-600 text-white hover:bg-green-600/80',
        warning: 'border-transparent bg-yellow-600 text-white hover:bg-yellow-600/80',
        info: 'border-transparent bg-blue-600 text-white hover:bg-blue-600/80',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };