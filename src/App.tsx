import { useState, useEffect, lazy, Suspense } from 'react';
import { HomePage } from './components/HomePage';
import { CollegePage } from './components/CollegePage';
import { CompaniesPage } from './components/CompaniesPage';
import { ComicLightboxProvider } from './components/common/ComicLightboxContext';
import { ComicLightboxModal } from './components/common/ComicLightboxModal';
import { ProjectModal } from './components/common/ProjectModal';
import { CompanyEnquiryModal } from './components/common/CompanyEnquiryModal';
import { scrollToTarget } from './motion/lenisManager';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CollegePresentation = lazy(
  () => import('./presentations/colleges/CollegePresentation')
);
const OrganizationPresentation = lazy(
  () => import('./presentations/organizations/OrganizationPresentation')
);

gsap.registerPlugin(ScrollTrigger);

export type AppPage = 'home' | 'colleges' | 'companies' | 'for-colleges' | 'for-orgs';

function getInitialPage(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '').toLowerCase();
  let path = window.location.pathname.toLowerCase();
  if (base && path.startsWith(base)) {
    path = path.slice(base.length);
  }
  const hash = window.location.hash.toLowerCase();

  if (
    path.startsWith('/for-colleges') ||
    hash === '#for-colleges' ||
    hash.startsWith('#/for-colleges')
  ) {
    return 'for-colleges';
  }
  if (
    path.startsWith('/for-orgs') ||
    hash === '#for-orgs' ||
    hash.startsWith('#/for-orgs')
  ) {
    return 'for-orgs';
  }
  if (
    path.startsWith('/companies') ||
    hash === '#companies' ||
    hash.startsWith('#/companies')
  ) {
    return 'companies';
  }
  if (
    path.startsWith('/colleges') ||
    path.startsWith('/students') ||
    hash === '#colleges' ||
    hash === '#students' ||
    hash.startsWith('#/colleges') ||
    hash.startsWith('#/students')
  ) {
    return 'colleges';
  }
  return 'home';
}

function getPageTitle(page: AppPage): string {
  switch (page) {
    case 'for-colleges':
      return 'APEX LMS for Colleges // Interactive Presentation — ARTIFURA';
    case 'for-orgs':
      return 'APEX LMS for Organizations // Interactive Presentation — ARTIFURA';
    case 'companies':
      return 'ARTIFURA for Companies';
    case 'colleges':
      return 'ARTIFURA for Colleges';
    case 'home':
    default:
      return 'ARTIFURA';
  }
}

export function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(getInitialPage);
  const [presentationInquiry, setPresentationInquiry] = useState<
    null | 'college' | 'business' | 'startup' | 'enterprise'
  >(null);

  useEffect(() => {
    const handleLocationChange = () => {
      const page = getInitialPage();
      setCurrentPage(page);
      document.title = getPageTitle(page);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    // Initial document title
    document.title = getPageTitle(getInitialPage());

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const handleNavigate = (page: AppPage, targetSection?: string) => {
    // Clear and refresh any active ScrollTriggers before transitioning
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    setCurrentPage(page);

    const isHeroTarget = targetSection === '#chapter-00' || targetSection === '#home-hero';
    const hash = targetSection && !isHeroTarget ? targetSection : '';

    const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
    const prefix = base || '';

    if (page === 'for-colleges') {
      window.history.pushState(null, '', prefix + '/for-colleges');
    } else if (page === 'for-orgs') {
      window.history.pushState(null, '', prefix + '/for-orgs');
    } else if (page === 'companies') {
      window.history.pushState(null, '', prefix + '/companies' + hash);
    } else if (page === 'colleges') {
      window.history.pushState(null, '', prefix + '/colleges' + hash);
    } else {
      window.history.pushState(null, '', (prefix || '') + '/' + hash);
    }

    document.title = getPageTitle(page);

    if (page === 'for-colleges' || page === 'for-orgs') {
      return;
    }

    if (targetSection && !isHeroTarget) {
      setTimeout(() => {
        scrollToTarget(targetSection, -60);
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Refresh ScrollTrigger after DOM repaint
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
  };

  if (currentPage === 'for-colleges' || currentPage === 'for-orgs') {
    return (
      <>
        <Suspense
          fallback={
            <div
              style={{
                position: 'fixed',
                inset: 0,
                background: '#080808',
                color: '#F5D76E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
              }}
            >
              INITIALIZING APEX LMS PRESENTATION...
            </div>
          }
        >
          {currentPage === 'for-colleges' ? (
            <CollegePresentation
              onExit={() => handleNavigate('home')}
              onSwitchPresentation={(route) => handleNavigate(route)}
              onOpenInquiry={(type) => setPresentationInquiry(type)}
            />
          ) : (
            <OrganizationPresentation
              onExit={() => handleNavigate('home')}
              onSwitchPresentation={(route) => handleNavigate(route)}
              onOpenInquiry={(type) => setPresentationInquiry(type)}
            />
          )}
        </Suspense>

        <ProjectModal
          isOpen={presentationInquiry === 'college' || presentationInquiry === 'business'}
          onClose={() => setPresentationInquiry(null)}
          initialType={presentationInquiry === 'business' ? 'business' : 'college'}
        />
        <CompanyEnquiryModal
          isOpen={presentationInquiry === 'startup' || presentationInquiry === 'enterprise'}
          onClose={() => setPresentationInquiry(null)}
          initialType={presentationInquiry === 'enterprise' ? 'enterprise' : 'startup'}
        />
      </>
    );
  }

  return (
    <ComicLightboxProvider>
      {currentPage === 'companies' ? (
        <CompaniesPage
          onNavigatePage={handleNavigate}
          onNavigateToStudents={(section) => handleNavigate('colleges', section)}
        />
      ) : currentPage === 'colleges' ? (
        <CollegePage
          onNavigatePage={handleNavigate}
          onNavigateToCompanies={(section) => handleNavigate('companies', section)}
          onNavigateToHome={() => handleNavigate('home')}
        />
      ) : (
        <HomePage onNavigatePage={handleNavigate} />
      )}
      <ComicLightboxModal />
    </ComicLightboxProvider>
  );
}

export default App;
