import React from 'react';
import { BookOpen, Code2, Cpu, Linkedin } from 'lucide-react';
import type { SocialLink } from '../data/profile';

export const PlatformIcon: React.FC<{ id: SocialLink['id']; className?: string }> = ({
  id,
  className = 'w-4 h-4',
}) => {
  switch (id) {
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'github':
      return <Code2 className={className} aria-hidden="true" />;
    case 'kaggle':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M6 4v16" />
          <path d="M18 4l-8 8 8 8" />
        </svg>
      );
    case 'huggingface':
      return <Cpu className={className} aria-hidden="true" />;
    case 'ssrn':
      return <BookOpen className={className} aria-hidden="true" />;
  }
};
