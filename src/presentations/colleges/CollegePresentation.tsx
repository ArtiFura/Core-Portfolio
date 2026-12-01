import React from 'react';
import { PresentationShell } from '../components/PresentationShell';
import { collegePresentationConfig } from './collegeStoryConfig';

interface CollegePresentationProps {
  onExit: () => void;
  onSwitchPresentation: (route: 'for-colleges' | 'for-orgs') => void;
  onOpenInquiry: (type: 'college' | 'business' | 'startup' | 'enterprise') => void;
}

export const CollegePresentation: React.FC<CollegePresentationProps> = ({
  onExit,
  onSwitchPresentation,
  onOpenInquiry,
}) => {
  return (
    <PresentationShell
      config={collegePresentationConfig}
      onExit={onExit}
      onSwitchPresentation={onSwitchPresentation}
      onOpenInquiry={onOpenInquiry}
    />
  );
};

export default CollegePresentation;
