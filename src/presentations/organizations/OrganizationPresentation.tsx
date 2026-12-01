import React from 'react';
import { PresentationShell } from '../components/PresentationShell';
import { orgPresentationConfig } from './orgStoryConfig';

interface OrganizationPresentationProps {
  onExit: () => void;
  onSwitchPresentation: (route: 'for-colleges' | 'for-orgs') => void;
  onOpenInquiry: (type: 'college' | 'business' | 'startup' | 'enterprise') => void;
}

export const OrganizationPresentation: React.FC<OrganizationPresentationProps> = ({
  onExit,
  onSwitchPresentation,
  onOpenInquiry,
}) => {
  return (
    <PresentationShell
      config={orgPresentationConfig}
      onExit={onExit}
      onSwitchPresentation={onSwitchPresentation}
      onOpenInquiry={onOpenInquiry}
    />
  );
};

export default OrganizationPresentation;
