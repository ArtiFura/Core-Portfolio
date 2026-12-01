import React, { useState } from 'react';
import {
  Play,
  TerminalSquare,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Cpu,
  Server,
  Shield,
  BarChart3,
  Workflow,
  Globe2,
  Code2,
  Award,
  Layers,
  Rocket,
  Building2,
  Activity,
  Copy,
  Check,
  BookOpen,
  Users,
  GraduationCap,
  FolderKanban,
} from 'lucide-react';
import type { ProductDemoConfig } from '../types';

interface ProductScreenProps {
  demo: ProductDemoConfig;
}

/**
 * Layer 4: Authentic interactive MOTO / Artifura product UI demonstrations
 * directly adapted from the verified Artifura LMS components in this repository.
 */
export const ProductScreen: React.FC<ProductScreenProps> = ({ demo }) => {
  return (
    <div
      data-presentation-interactive="true"
      data-presentation-scrollable="true"
      className="comic-frame comic-corner-accents moto-demo-scroll"
      style={{
        width: '100%',
        maxHeight: '100%',
        background: 'rgba(11, 11, 12, 0.96)',
        border: '1px solid var(--gold-border-bright)',
        boxShadow: '0 24px 70px rgba(0, 0, 0, 0.92), 0 0 40px rgba(212, 175, 55, 0.16)',
        borderRadius: '4px',
        overflowY: 'auto',
      }}
    >
      {/* Window Chrome */}
      <div
        style={{
          background: '#151517',
          borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          position: 'sticky',
          top: 0,
          zIndex: 5,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '5px' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#ff5f56' }} />
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#ffbd2e' }} />
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#27c93f' }} />
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--gold-bright)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {demo.title || 'ARTIFURA PLATFORM'}
          </span>
        </div>

        {demo.interactiveHint && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              color: '#4ade80',
              background: 'rgba(74, 222, 128, 0.1)',
              border: '1px solid rgba(74, 222, 128, 0.3)',
              padding: '2px 8px',
              letterSpacing: '0.1em',
            }}
          >
            {demo.interactiveHint}
          </span>
        )}
      </div>

      {/* Product UI Body */}
      <div style={{ padding: '16px 18px' }}>
        {demo.id === 'apex-disconnected-panels' && <ApexDisconnectedPanelsDemo />}
        {demo.id === 'apex-overview' && <ApexOverviewDemo />}
        {demo.id === 'apex-student-workflow' && <ApexStudentWorkflowDemo />}
        {demo.id === 'apex-roles-hub' && <ApexRolesHubDemo />}
        {demo.id === 'apex-skill-passport' && <ApexSkillPassportDemo />}
        {demo.id === 'apex-comparison' && <ApexComparisonDemo />}
        {demo.id === 'apex-curriculum-fit' && <ApexCurriculumFitDemo />}
        {demo.id === 'apex-pilot-roadmap' && <ApexPilotRoadmapDemo />}
        {demo.id === 'apex-outcomes-trio' && <ApexOutcomesTrioDemo />}
        {demo.id === 'apex-org-overview' && <ApexOrgOverviewDemo />}
        {demo.id === 'apex-org-skill-evidence' && <ApexOrgSkillEvidenceDemo />}
        {demo.id === 'apex-org-assessment' && <ApexOrgAssessmentDemo />}
        {demo.id === 'apex-org-privacy-control' && <ApexOrgPrivacyControlDemo />}
        {demo.id === 'apex-org-comparison' && <ApexOrgComparisonDemo />}
        {demo.id === 'apex-org-engagement-roadmap' && <ApexOrgEngagementRoadmapDemo />}
        {demo.id === 'apex-org-outcomes' && <ApexOrgOutcomesDemo />}
        {demo.id === 'moto-eval-terminal' && <EvalTerminalDemo />}
        {demo.id === 'moto-ecosystem-grid' && <EcosystemGridDemo highlightKey={demo.highlightKey} />}
        {demo.id === 'moto-3stage-loop' && <ThreeStageLoopDemo />}
        {demo.id === 'moto-faculty-matrix' && <FacultyMatrixDemo />}
        {demo.id === 'moto-learning-pathways' && <LearningPathwaysDemo />}
        {demo.id === 'moto-skill-passport' && <SkillPassportDemo />}
        {demo.id === 'moto-privacy-gateway' && <PrivacyGatewayDemo />}
        {demo.id === 'moto-campus-onboarding' && <CampusOnboardingDemo />}
        {demo.id === 'moto-candidate-discovery' && <CandidateDiscoveryDemo />}
        {demo.id === 'moto-evidence-vault' && <EvidenceVaultDemo />}
        {demo.id === 'moto-hiring-pipeline' && <HiringPipelineDemo />}
        {demo.id === 'moto-scale-modes' && <ScaleModesDemo />}
      </div>
    </div>
  );
};

/* 1. Automated Containerized Sandbox Terminal (HomePage.tsx & Chapter03LearnBuildProve.tsx) */
const EvalTerminalDemo: React.FC = () => {
  const [step, setStep] = useState(4);
  const [running, setRunning] = useState(false);

  const runSuite = () => {
    if (running) return;
    setRunning(true);
    setStep(1);
    setTimeout(() => setStep(2), 260);
    setTimeout(() => setStep(3), 520);
    setTimeout(() => {
      setStep(4);
      setRunning(false);
    }, 820);
  };

  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ color: 'var(--gold-bright)' }}>
          $ artifura-eval test --suite=cs402-distributed-cache
        </span>
        <button
          type="button"
          onClick={runSuite}
          disabled={running}
          style={{
            background: 'rgba(212, 175, 55, 0.16)',
            border: '1px solid var(--gold-bright)',
            color: 'var(--gold-bright)',
            padding: '5px 12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.66rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Play size={11} />
          <span>{running ? 'RUNNING SANDBOX...' : 'RE-RUN TEST SUITE'}</span>
        </button>
      </div>

      <div
        style={{
          background: '#080809',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '12px 14px',
          lineHeight: 1.65,
        }}
      >
        <div style={{ color: '#8a8a93' }}>
          [INFO] Provisioning isolated runtime: Linux x86_64 / Docker Sandbox
        </div>
        {step >= 1 && <div style={{ color: '#4ade80' }}>✔ test_consistent_hashing ... OK (14ms)</div>}
        {step >= 2 && <div style={{ color: '#4ade80' }}>✔ test_node_failure_recovery ... OK (32ms)</div>}
        {step >= 3 && <div style={{ color: '#4ade80' }}>✔ test_replication_factor_quorum ... OK (28ms)</div>}
        {step >= 4 && (
          <>
            <div style={{ color: '#4ade80' }}>✔ test_lru_eviction_under_concurrency ... OK (41ms)</div>
            <div style={{ borderTop: '1px dashed rgba(212, 175, 55, 0.25)', margin: '8px 0' }} />
            <div style={{ color: 'var(--text-ivory)', fontWeight: 600 }}>
              TOTAL: 48/48 TESTS PASSED · CODE COVERAGE: 98.4%
            </div>
            <div style={{ color: 'var(--gold-bright)' }}>
              [ATTESTATION] Cryptographic Proof Hash: #art-b892-7f
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* 2. Modular Architecture Grid (Chapter06BuiltToScale.tsx) */
const EcosystemGridDemo: React.FC<{ highlightKey?: string }> = ({ highlightKey }) => {
  const [selected, setSelected] = useState(highlightKey || 'eval');
  const modules = [
    {
      id: 'lms',
      title: 'Adaptive Learning Engines',
      role: 'Structured Curriculum',
      desc: 'Guided pathways that adapt challenge complexity from execution telemetry.',
      icon: Cpu,
    },
    {
      id: 'eval',
      title: 'Assessment Compilers',
      role: 'Docker Test Harness',
      desc: 'Containerized sandboxes running unit suites, memory bounds, and latency benchmarks.',
      icon: Server,
    },
    {
      id: 'ledger',
      title: 'Verified Skill Profiles',
      role: 'Attestation Ledger',
      desc: 'Tamper-proof competency dossiers backed by audited commit history.',
      icon: Shield,
    },
    {
      id: 'inst',
      title: 'Institutional Dashboards',
      role: 'Academic Intelligence',
      desc: 'Cohort mastery tracking, bottleneck insight, and accreditation metrics.',
      icon: BarChart3,
    },
    {
      id: 'recruit',
      title: 'Recruitment Workflows',
      role: 'Consent-First Routing',
      desc: 'Direct matchmaking between authorized builders and engineering teams.',
      icon: Workflow,
    },
    {
      id: 'custom',
      title: 'Custom Solutions',
      role: 'Extensible Platform',
      desc: 'Modular technology built to evolve with institutions and organizations.',
      icon: Globe2,
    },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
        gap: '10px',
      }}
    >
      {modules.map((m) => {
        const Icon = m.icon;
        const active = selected === m.id;
        return (
          <button
            type="button"
            key={m.id}
            onClick={() => setSelected(m.id)}
            style={{
              textAlign: 'left',
              background: active ? 'rgba(212, 175, 55, 0.14)' : '#141416',
              border: active ? '1px solid var(--gold-bright)' : '1px solid rgba(255, 255, 255, 0.08)',
              padding: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <Icon size={16} color="var(--gold-bright)" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--gold-antique)' }}>
                {m.role}
              </span>
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.86rem', fontWeight: 700, color: '#FFF', marginBottom: '4px' }}>
              {m.title}
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{m.desc}</div>
          </button>
        );
      })}
    </div>
  );
};

/* 3. Learn -> Practice -> Prove Loop (Chapter03LearnBuildProve.tsx) */
const ThreeStageLoopDemo: React.FC = () => {
  const [stage, setStage] = useState<1 | 2 | 3>(2);
  const [runs, setRuns] = useState(4);

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {[
          { id: 1 as const, label: '01. LEARN' },
          { id: 2 as const, label: '02. PRACTICE' },
          { id: 3 as const, label: '03. PROVE' },
        ].map((s) => (
          <button
            type="button"
            key={s.id}
            onClick={() => setStage(s.id)}
            style={{
              flex: 1,
              minWidth: '95px',
              padding: '8px 10px',
              background: stage === s.id ? 'var(--gold-gradient)' : '#17171a',
              color: stage === s.id ? '#080808' : 'var(--text-muted)',
              border: '1px solid var(--gold-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {stage === 1 && (
        <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--gold-bright)', marginBottom: '6px' }}>
            <span>PATHWAY: TREE STRUCTURES (CS-401)</span>
            <span>60% COMPLETE</span>
          </div>
          <div style={{ width: '100%', height: '5px', background: '#26262a', marginBottom: '10px' }}>
            <div style={{ width: '60%', height: '100%', background: 'var(--gold-gradient)' }} />
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-ivory)', margin: 0, lineHeight: 1.5 }}>
            Concepts are broken into interactive mental models—students visualize AVL & Red-Black rotations and computational complexity before writing code.
          </p>
        </div>
      )}

      {stage === 2 && (
        <div style={{ background: '#0c0c0e', border: '1px solid var(--gold-border)', padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ color: 'var(--gold-bright)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <TerminalSquare size={13} /> TEST HARNESS // {runs}/4 PASS
            </span>
            <button
              type="button"
              onClick={() => {
                setRuns(1);
                setTimeout(() => setRuns(2), 200);
                setTimeout(() => setRuns(3), 400);
                setTimeout(() => setRuns(4), 650);
              }}
              style={{
                background: 'rgba(212, 175, 55, 0.16)',
                border: '1px solid var(--gold-border)',
                color: 'var(--gold-bright)',
                fontSize: '0.64rem',
                padding: '4px 10px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Play size={10} /> RUN SUITE
            </button>
          </div>
          <div style={{ color: '#4ade80', lineHeight: 1.55 }}>
            {runs >= 1 && <div>✓ [TEST 01] Empty input edge case (0.4ms)</div>}
            {runs >= 2 && <div>✓ [TEST 02] Self-balancing rotation OK (1.2ms)</div>}
            {runs >= 3 && <div>✓ [TEST 03] Memory footprint within 12MB limit</div>}
            {runs >= 4 && <div>✓ [TEST 04] Throughput benchmark: 1.8M ops/sec</div>}
          </div>
        </div>
      )}

      {stage === 3 && (
        <div style={{ background: '#14130d', border: '1px solid var(--gold-bright)', padding: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--gold-bright)', marginBottom: '6px' }}>
            <span>ASSESSMENT ATTESTATION</span>
            <span>100% VERIFIED</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-ivory)', marginBottom: '6px' }}>
            Algorithms: 100 · Systems: 100 · Clean Code: 100
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            Cryptographically sealed to student Skill Passport and exportable to mentors & hiring teams.
          </div>
        </div>
      )}
    </div>
  );
};

/* 4. Faculty & Institutional Competency Matrix (Chapter02TurningPoint.tsx) */
const FacultyMatrixDemo: React.FC = () => {
  const pillars = [
    { skill: 'Data Structures & Algorithms', score: 94 },
    { skill: 'System Design & Scalability', score: 86 },
    { skill: 'Asynchronous Programming', score: 91 },
    { skill: 'Database Query Optimization', score: 84 },
    { skill: 'Code Cleanliness & Documentation', score: 96 },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
      <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.22)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', marginBottom: '10px' }}>
          COMPETENCY MATRIX // 5 PILLARS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {pillars.map((p) => (
            <div key={p.skill}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '3px' }}>
                <span style={{ color: 'var(--text-ivory)' }}>{p.skill}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold-bright)' }}>{p.score}%</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: '#26262a' }}>
                <div style={{ width: `${p.score}%`, height: '100%', background: 'var(--gold-gradient)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.22)', padding: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', marginBottom: '6px' }}>
            COHORT VERIFIED MASTERY
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 800, color: 'var(--gold-bright)', lineHeight: 1.05, marginBottom: '8px' }}>
            90.2%
          </div>
          <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45, margin: 0 }}>
            Aggregated directly from 47 timed unit-tested benchmarks, 3 system builds, and faculty/peer code reviews—ready for departmental accreditation.
          </p>
        </div>
        <div style={{ marginTop: '10px', fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#4ade80' }}>
          ✓ AUTO-GRADED IN ISOLATED CONTAINERS
        </div>
      </div>
    </div>
  );
};

/* 5. Learning Pathways & Coding Challenges (Chapter02TurningPoint.tsx) */
const LearningPathwaysDemo: React.FC = () => {
  const [view, setView] = useState<'paths' | 'challenges'>('challenges');
  const courses = [
    { code: 'CS-401', title: 'Advanced Algorithmic Architectures', progress: 88, focus: 'DP & Graph Traversal' },
    { code: 'SYS-502', title: 'High-Throughput Distributed Systems', progress: 72, focus: 'Event Streaming & Raft' },
    { code: 'AI-301', title: 'Neural Networks & Tensor Ops', progress: 45, focus: 'Embeddings & Attention' },
  ];
  const challenges = [
    { title: 'Red-Black Tree Balancing (Zero Allocations)', diff: 'HARD', pass: '28 / 28 Pass', time: '142ms' },
    { title: 'Distributed Token-Bucket Rate Limiter', diff: 'MEDIUM', pass: '19 / 19 Pass', time: '88ms' },
    { title: 'Zero-Copy Binary Telemetry Serializer', diff: 'HARD', pass: '32 / 32 Pass', time: '210ms' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button
          type="button"
          onClick={() => setView('challenges')}
          style={{
            padding: '6px 12px',
            background: view === 'challenges' ? 'var(--gold-gradient)' : '#17171a',
            color: view === 'challenges' ? '#080808' : 'var(--text-muted)',
            border: '1px solid var(--gold-border)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          LAB CHALLENGES
        </button>
        <button
          type="button"
          onClick={() => setView('paths')}
          style={{
            padding: '6px 12px',
            background: view === 'paths' ? 'var(--gold-gradient)' : '#17171a',
            color: view === 'paths' ? '#080808' : 'var(--text-muted)',
            border: '1px solid var(--gold-border)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          CURRICULUM PATHS
        </button>
      </div>

      {view === 'challenges' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {challenges.map((c) => (
            <div
              key={c.title}
              style={{
                background: '#141416',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                padding: '10px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#FFF' }}>{c.title}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                  {c.diff} · {c.pass} · {c.time}
                </div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#4ade80', border: '1px solid rgba(74, 222, 128, 0.35)', padding: '2px 8px' }}>
                VERIFIED
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '10px' }}>
          {courses.map((c) => (
            <div key={c.code} style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.22)', padding: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--gold-bright)', marginBottom: '4px' }}>
                <span>{c.code}</span>
                <span>{c.progress}%</span>
              </div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#FFF', marginBottom: '4px' }}>{c.title}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '8px' }}>{c.focus}</div>
              <div style={{ width: '100%', height: '4px', background: '#252528' }}>
                <div style={{ width: `${c.progress}%`, height: '100%', background: 'var(--gold-gradient)' }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* 6. Shareable Developer Passport (Chapter04ProofOfAbility.tsx) */
const SkillPassportDemo: React.FC = () => {
  const [copied, setCopied] = useState(false);

  return (
    <div style={{ background: '#121214', border: '1px solid var(--gold-border)', padding: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '10px', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.96rem', color: '#FFF' }}>
            SHAREABLE DEVELOPER PASSPORT
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--gold-bright)' }}>
            ARTIFURA VERIFIED PROFILE #8892-V
          </div>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: '#4ade80', background: 'rgba(74, 222, 128, 0.1)', border: '1px solid rgba(74, 222, 128, 0.35)', padding: '3px 9px' }}>
          <CheckCircle2 size={12} /> VERIFIED
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
        <div style={{ background: '#18181b', padding: '10px', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Award size={11} color="var(--gold-bright)" /> BENCHMARK RUNS
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--gold-bright)' }}>
            142 PASS
          </div>
        </div>
        <div style={{ background: '#18181b', padding: '10px', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Layers size={11} color="#FFF" /> CAPSTONE COMMITS
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: '#FFF' }}>
            48 AUDITED
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0c0c0e', border: '1px dashed var(--gold-border)', padding: '8px 10px', gap: '8px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--gold-bright)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          artifura.com/portfolio/verified/alex-chen-8892
        </span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText('https://artifura.com/portfolio/verified/alex-chen-8892');
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
          style={{
            background: 'rgba(212, 175, 55, 0.18)',
            border: '1px solid var(--gold-bright)',
            color: 'var(--gold-bright)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            padding: '4px 10px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            flexShrink: 0,
          }}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          <span>{copied ? 'COPIED' : 'COPY'}</span>
        </button>
      </div>
    </div>
  );
};

/* 7. Student-Authorized Privacy Gateway (Chapter05Opportunity.tsx) */
const PrivacyGatewayDemo: React.FC = () => {
  const [authorized, setAuthorized] = useState(true);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#151518',
          border: '1px solid rgba(212, 175, 55, 0.35)',
          padding: '10px 14px',
          marginBottom: '12px',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {authorized ? <Unlock size={16} color="#4ade80" /> : <Lock size={16} color="#ef4444" />}
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#FFF', fontWeight: 700 }}>
            CONSENT GATEWAY: {authorized ? 'AUTHORIZED' : 'RESTRICTED'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setAuthorized(!authorized)}
          style={{
            background: authorized ? 'var(--gold-gradient)' : '#232326',
            color: authorized ? '#080808' : 'var(--text-muted)',
            border: authorized ? 'none' : '1px solid #444',
            padding: '6px 12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.66rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          {authorized ? <Eye size={12} /> : <EyeOff size={12} />}
          <span>TOGGLE CONSENT</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', fontSize: '0.75rem' }}>
        <div style={{ background: '#131315', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '10px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--gold-bright)', marginBottom: '6px' }}>
            STUDENT CONTROLS
          </div>
          <div style={{ color: '#4ade80', marginBottom: '4px' }}>✓ Verified Capstone Repos (Shared)</div>
          <div style={{ color: '#4ade80', marginBottom: '4px' }}>✓ Benchmark Scores (Shared)</div>
          <div style={{ color: '#ef4444' }}>✕ Draft Retries & Notes (Private)</div>
        </div>

        <div style={{ background: '#131315', border: authorized ? '1px solid rgba(74, 222, 128, 0.35)' : '1px dashed rgba(239, 68, 68, 0.4)', padding: '10px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: authorized ? '#4ade80' : '#ef4444', marginBottom: '6px' }}>
            RECRUITER AUDIT SCREEN
          </div>
          {authorized ? (
            <div style={{ color: 'var(--text-ivory)', lineHeight: 1.45 }}>
              <strong>Audit Active:</strong> Distributed Cache (100% pass) · Telemetry Pipeline (50k events/s) · Overall Mastery: 94.8%.
            </div>
          ) : (
            <div style={{ color: 'var(--text-muted)', lineHeight: 1.45 }}>
              Dossier locked. Student consent is required before competency metrics or repositories can be viewed.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* 8. Campus Onboarding 3-Phase Rollout (Derived from HomePage + CollegePage) */
const CampusOnboardingDemo: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const steps = [
    {
      num: 'PHASE 01',
      title: 'Embed Containerized Sandboxes',
      detail: 'Map APEX LMS automated test runners directly onto existing CS courses with zero disruption to faculty syllabi.',
    },
    {
      num: 'PHASE 02',
      title: 'Activate Faculty & Cohort Dashboards',
      detail: 'Instructors monitor real-time mastery matrices, spot curriculum bottlenecks early, and audit authentic student git commits instead of manual paper grading.',
    },
    {
      num: 'PHASE 03',
      title: 'Launch Verified Passports & Placement Signal',
      detail: 'Graduating cohorts publish consent-controlled Proof-of-Ability Passports directly to hiring partners—turning campus rigor into measurable placement velocity.',
    },
  ];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
        {steps.map((s, idx) => (
          <button
            type="button"
            key={s.num}
            onClick={() => setPhase(idx)}
            style={{
              padding: '8px',
              background: phase === idx ? 'rgba(212, 175, 55, 0.16)' : '#141416',
              border: phase === idx ? '1px solid var(--gold-bright)' : '1px solid rgba(255, 255, 255, 0.08)',
              color: phase === idx ? 'var(--gold-bright)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.num}
          </button>
        ))}
      </div>
      <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.98rem', fontWeight: 700, color: '#FFF', marginBottom: '6px' }}>
          {steps[phase].title}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
          {steps[phase].detail}
        </p>
      </div>
    </div>
  );
};

/* 9. Candidate Discovery Studio (companyChapters/Chapter03Solution.tsx) */
const CandidateDiscoveryDemo: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'systems' | 'web' | 'cloud'>('all');
  const [selectedId, setSelectedId] = useState(0);

  const candidates = [
    {
      id: 0,
      name: 'Aarav Sharma',
      domain: 'systems',
      score: '96% RIGOR',
      project: 'Chronos-DB // Distributed Raft Store',
      metrics: '14,200 ops/s · 3.1ms P99 · 98.4% Coverage',
      snippet: 'func (n *RaftNode) CommitLogEntry(e *LogEntry) error {\n  return n.replicateToQuorum(e)\n}',
    },
    {
      id: 1,
      name: 'Elena Rostova',
      domain: 'web',
      score: '94% RIGOR',
      project: 'Nexus Canvas // 60FPS WebGL Graph',
      metrics: '60 FPS · 50,000+ Nodes · <22ms CRDT Sync',
      snippet: 'export class SpatialIndex {\n  insert(node: GraphNode): void { /* QuadTree */ }\n}',
    },
    {
      id: 2,
      name: 'Devon Vance',
      domain: 'cloud',
      score: '95% RIGOR',
      project: 'Vanguard // eBPF Chaos Mesh Operator',
      metrics: '-72% MTTR · 1,400+ Runs · 64 Nodes',
      snippet: 'func (o *ChaosOperator) InjectNetworkDrop(pod *v1.Pod) error {\n  return o.attachTCFilter(pod.InterfaceName, filter)\n}',
    },
  ];

  const list = filter === 'all' ? candidates : candidates.filter((c) => c.domain === filter);
  const active = candidates.find((c) => c.id === selectedId) || list[0] || candidates[0];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)' }}>
          VERIFIED CANDIDATES ({list.length})
        </span>
        <div style={{ display: 'flex', gap: '5px' }}>
          {(['all', 'systems', 'web', 'cloud'] as const).map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => {
                setFilter(d);
                const first = d === 'all' ? candidates[0] : candidates.find((c) => c.domain === d);
                if (first) setSelectedId(first.id);
              }}
              style={{
                padding: '3px 8px',
                background: filter === d ? 'var(--gold-gradient)' : '#17171a',
                color: filter === d ? '#080808' : 'var(--text-muted)',
                border: '1px solid var(--gold-border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {list.map((c) => (
            <button
              type="button"
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              style={{
                textAlign: 'left',
                padding: '9px 11px',
                background: active.id === c.id ? 'rgba(212, 175, 55, 0.14)' : '#141416',
                border: active.id === c.id ? '1px solid var(--gold-bright)' : '1px solid rgba(255, 255, 255, 0.08)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, color: '#FFF' }}>
                <span>{c.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--gold-bright)' }}>{c.score}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {c.project}
              </div>
            </button>
          ))}
        </div>

        <div style={{ background: '#0b0b0d', border: '1px solid var(--gold-border)', padding: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-bright)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>
            <Code2 size={14} /> <span>{active.project}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#4ade80', marginBottom: '8px' }}>
            {active.metrics}
          </div>
          <pre
            style={{
              margin: 0,
              padding: '8px',
              background: '#060607',
              border: '1px solid #222',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              color: '#cbd5e1',
              overflowX: 'auto',
            }}
          >
            {active.snippet}
          </pre>
        </div>
      </div>
    </div>
  );
};

/* 10. Objective Evidence Vault (companyChapters/Chapter04Evidence.tsx) */
const EvidenceVaultDemo: React.FC = () => {
  const [tab, setTab] = useState<'telemetry' | 'commits'>('telemetry');

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button
          type="button"
          onClick={() => setTab('telemetry')}
          style={{
            padding: '6px 12px',
            background: tab === 'telemetry' ? 'var(--gold-gradient)' : '#17171a',
            color: tab === 'telemetry' ? '#080808' : 'var(--text-muted)',
            border: '1px solid var(--gold-border)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.66rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          DIAGNOSTIC TELEMETRY
        </button>
        <button
          type="button"
          onClick={() => setTab('commits')}
          style={{
            padding: '6px 12px',
            background: tab === 'commits' ? 'var(--gold-gradient)' : '#17171a',
            color: tab === 'commits' ? '#080808' : 'var(--text-muted)',
            border: '1px solid var(--gold-border)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.66rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          AUDITED GIT LOGS
        </button>
      </div>

      {tab === 'telemetry' ? (
        <div style={{ background: '#13110c', border: '1px solid var(--gold-border)', padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-bright)', marginBottom: '6px' }}>
            <Activity size={14} /> OBSERVED DIAGNOSTIC BENCHMARK
          </div>
          <div style={{ color: '#FFF', fontFamily: 'var(--font-heading)', fontSize: '0.9rem', marginBottom: '6px' }}>
            Challenge: Resolve Memory Leak in Async TCP Listener
          </div>
          <div style={{ color: '#4ade80', lineHeight: 1.55 }}>
            <div>RESOLUTION TIME: 11m 42s · TOOLING: pprof flamegraphs</div>
            <div>ROOT CAUSE: Unclosed goroutine channel leak</div>
            <div style={{ color: 'var(--gold-bright)' }}>PASS SCORE: 100% (Zero memory regression)</div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.74rem' }}>
          <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.2)', padding: '9px 11px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold-bright)', fontSize: '0.65rem' }}>commit 7e92a1 · </span>
            <span style={{ color: '#FFF' }}>Replace mutex lock with lock-free ring buffer</span>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>↳ Eliminated 94% lock contention under 10k concurrent requests</div>
          </div>
          <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.2)', padding: '9px 11px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold-bright)', fontSize: '0.65rem' }}>commit 3f810b · </span>
            <span style={{ color: '#FFF' }}>Handle asymmetric network split in Raft election</span>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>↳ Passed Jepsen partition test suite (12/12)</div>
          </div>
        </div>
      )}
    </div>
  );
};

/* 11. 3-Step Mutual-Consent Hiring Pipeline (companyChapters/Chapter05Connection.tsx) */
const HiringPipelineDemo: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(2);

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {[
          { id: 1 as const, label: '1. EXPLORE WORK' },
          { id: 2 as const, label: '2. REQUEST INTRO' },
          { id: 3 as const, label: '3. DIRECT INTERVIEW' },
        ].map((s) => (
          <button
            type="button"
            key={s.id}
            onClick={() => setStep(s.id)}
            style={{
              flex: 1,
              minWidth: '100px',
              padding: '7px 10px',
              background: step === s.id ? 'var(--gold-gradient)' : '#17171a',
              color: step === s.id ? '#080808' : 'var(--text-muted)',
              border: '1px solid var(--gold-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '12px', marginBottom: '10px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.92rem', fontWeight: 700, color: '#FFF', marginBottom: '4px' }}>
          {step === 1 && 'Step 1: Inspect Validated Code Sandboxes'}
          {step === 2 && 'Step 2: Mutual-Consent Introduction Request'}
          {step === 3 && 'Step 3: Direct Technical Alignment'}
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
          {step === 1 && 'Review verified pull requests, test telemetry, and benchmark passes before scheduling a single screening call.'}
          {step === 2 && 'Send an introduction request—candidates review your team role and explicitly authorize sharing their dossier.'}
          {step === 3 && 'Start interviews discussing real architecture decisions instead of generic keyword trivia.'}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#4ade80' }}>
        <ShieldCheck size={14} />
        <span>ETHICAL STANDARD: Supports discovery & consent-first connection; candidate privacy protected.</span>
      </div>
    </div>
  );
};

/* 12. Startups vs Enterprises Configuration Modes (companyChapters/Chapter06BuiltForDifferentCompanies.tsx) */
const ScaleModesDemo: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
      <div style={{ background: '#141416', border: '1px solid var(--gold-border)', padding: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <Rocket size={15} color="var(--gold-bright)" />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#FFF', fontSize: '0.9rem' }}>
            FOR STARTUPS
          </span>
        </div>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
          <li>Inspect real repositories & commit velocity upfront</li>
          <li>Discover autonomous early-career builders</li>
          <li>Skip non-technical filtering to reach offers faster</li>
        </ul>
      </div>

      <div style={{ background: '#141416', border: '1px solid var(--gold-border)', padding: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <Building2 size={15} color="var(--gold-bright)" />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#FFF', fontSize: '0.9rem' }}>
            FOR ENTERPRISES
          </span>
        </div>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
          <li>Cross-campus signal without prestige filter bias</li>
          <li>Standardized assessment telemetry across cohorts</li>
          <li>Early pipeline incubation with engineering departments</li>
        </ul>
      </div>
    </div>
  );
};

/* ============================================================================
   APEX LMS COLLEGE PRESENTATION PRODUCT DEMONSTRATIONS
   Plain-English, authentic interfaces strictly grounded in implemented modules.
   ============================================================================ */

/* A1. Slide 03: Separate Systems Visual Composition */
const ApexDisconnectedPanelsDemo: React.FC = () => {
  const panels = [
    { label: 'SYSTEM 01', title: 'Learning Materials', note: 'Shared slides & lecture notes' },
    { label: 'SYSTEM 02', title: 'Practical Assignments', note: 'Uploaded files & manual sorting' },
    { label: 'SYSTEM 03', title: 'Student Progress', note: 'Separate spreadsheets & marks' },
    { label: 'SYSTEM 04', title: 'Skill Records', note: 'Hard to gather in one view' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '10px' }}>
      {panels.map((p) => (
        <div
          key={p.label}
          style={{
            background: '#141417',
            border: '1px dashed rgba(239, 68, 68, 0.45)',
            padding: '12px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: '#f87171', marginBottom: '4px' }}>
            {p.label} · DISCONNECTED
          </div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.88rem', fontWeight: 700, color: '#FFF', marginBottom: '4px' }}>
            {p.title}
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{p.note}</div>
        </div>
      ))}
    </div>
  );
};

/* A2. Slide 06: Meet APEX LMS Interactive Product Overview */
const ApexOverviewDemo: React.FC = () => {
  const [selected, setSelected] = useState<'learn' | 'practise' | 'improve' | 'track'>('learn');

  const pillars = [
    {
      id: 'learn' as const,
      label: 'LEARN',
      title: 'Structured Learning Pathways',
      helps: 'Helps students build clear concepts step by step before tackling assignments.',
      detail: 'Topics are broken down into guided lessons alongside core engineering subjects.',
      icon: BookOpen,
    },
    {
      id: 'practise' as const,
      label: 'PRACTISE',
      title: 'Containerized Practical Sandbox',
      helps: 'Helps students write and test real solutions directly in a structured lab workspace.',
      detail: 'Automated checks verify test cases, memory limits, and practical behaviour safely.',
      icon: TerminalSquare,
    },
    {
      id: 'improve' as const,
      label: 'IMPROVE',
      title: 'Immediate Feedback & Retries',
      helps: 'Helps students spot errors early, fix edge cases, and strengthen code quality.',
      detail: 'Clear pass/fail feedback guides iteration instead of waiting weeks for manual grading.',
      icon: Cpu,
    },
    {
      id: 'track' as const,
      label: 'TRACK PROGRESS',
      title: 'Unified Progress & Skill Records',
      helps: 'Helps faculty and students follow skill development across core areas in one place.',
      detail: 'Completed lab work builds into structured skill records and shareable portfolios.',
      icon: BarChart3,
    },
  ];

  const active = pillars.find((p) => p.id === selected) || pillars[0];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px', marginBottom: '12px' }}>
        {pillars.map((p) => {
          const Icon = p.icon;
          const isSelected = p.id === selected;
          return (
            <button
              type="button"
              key={p.id}
              onClick={() => setSelected(p.id)}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                background: isSelected ? 'rgba(212, 175, 55, 0.16)' : '#141416',
                border: isSelected ? '1px solid var(--gold-bright)' : '1px solid rgba(255, 255, 255, 0.08)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                <Icon size={15} color={isSelected ? 'var(--gold-bright)' : '#999'} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--gold-bright)', fontWeight: 700 }}>
                  {p.label}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.82rem', fontWeight: 700, color: '#FFF' }}>
                {p.title}
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ background: '#121214', border: '1px solid var(--gold-border)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#4ade80', marginBottom: '4px' }}>
          WHAT THIS PART HELPS USERS DO
        </div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', fontWeight: 700, color: '#FFF', marginBottom: '5px' }}>
          {active.helps}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{active.detail}</div>
      </div>
    </div>
  );
};

/* A3. Slide 07: How Students Use APEX (4-step practical workflow + real sandbox runner) */
const ApexStudentWorkflowDemo: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(3);
  const [runCount, setRunCount] = useState(3);

  const steps = [
    { id: 1 as const, label: '1. ACTIVITY' },
    { id: 2 as const, label: '2. PRACTISE' },
    { id: 3 as const, label: '3. TEST' },
    { id: 4 as const, label: '4. PROGRESS' },
  ];

  const triggerTestRun = () => {
    setRunCount(1);
    setTimeout(() => setRunCount(2), 220);
    setTimeout(() => setRunCount(3), 460);
  };

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '12px' }}>
        {steps.map((s) => (
          <button
            type="button"
            key={s.id}
            onClick={() => setStep(s.id)}
            style={{
              padding: '7px 6px',
              background: step === s.id ? 'var(--gold-gradient)' : '#17171a',
              color: step === s.id ? '#080808' : 'var(--text-muted)',
              border: '1px solid var(--gold-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {step === 1 && (
        <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '13px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', marginBottom: '5px' }}>
            STEP 01 · ACCESS LEARNING ACTIVITY
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FFF', marginBottom: '5px' }}>
            Data Structures — Balanced Tree Logic
          </div>
          <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
            Review the guided concept steps before moving directly into the practical coding exercise.
          </p>
        </div>
      )}

      {step === 2 && (
        <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '13px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', marginBottom: '5px' }}>
            STEP 02 · WORK ON PRACTICAL TASK
          </div>
          <pre
            style={{
              margin: 0,
              padding: '9px',
              background: '#09090b',
              border: '1px solid #242429',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              color: '#e2e8f0',
              overflowX: 'auto',
            }}
          >
            {`function balanceNode(node) {\n  // Check height difference and apply rotation\n  return rebalanceSubtree(node);\n}`}
          </pre>
        </div>
      )}

      {step === 3 && (
        <div style={{ background: '#0c0c0e', border: '1px solid var(--gold-border)', padding: '13px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--gold-bright)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <TerminalSquare size={13} /> AUTOMATED SANDBOX ({runCount}/3 CHECKS)
            </span>
            <button
              type="button"
              onClick={triggerTestRun}
              style={{
                background: 'rgba(212, 175, 55, 0.16)',
                border: '1px solid var(--gold-border)',
                color: 'var(--gold-bright)',
                fontSize: '0.62rem',
                padding: '4px 10px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Play size={10} /> RUN SANDBOX
            </button>
          </div>
          <div style={{ color: '#4ade80', lineHeight: 1.55 }}>
            {runCount >= 1 && <div>✓ Empty input check passed</div>}
            {runCount >= 2 && <div>✓ Rotation & structure check passed</div>}
            {runCount >= 3 && <div>✓ Memory & execution check passed</div>}
          </div>
        </div>
      )}

      {step === 4 && (
        <div style={{ background: '#14130d', border: '1px solid var(--gold-bright)', padding: '13px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--gold-bright)', marginBottom: '5px' }}>
            <span>STEP 04 · TRACK ACHIEVEMENTS</span>
            <span style={{ color: '#4ade80' }}>COMPLETED</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-ivory)', lineHeight: 1.5 }}>
            Passing practical tasks updates the student&apos;s skill progress and verified record inside APEX LMS.
          </div>
        </div>
      )}
    </div>
  );
};

/* A4. Slide 08: One Platform, Different Roles */
const ApexRolesHubDemo: React.FC = () => {
  const [role, setRole] = useState<'students' | 'faculty' | 'institutions'>('students');

  const roles = [
    {
      id: 'students' as const,
      title: 'STUDENTS',
      summary: 'Learn, practise and follow personal progress.',
      bullets: [
        'Follow structured learning activities at a steady pace',
        'Practise and test code solutions directly in the sandbox',
        'See personal improvement and completed project records',
      ],
      icon: GraduationCap,
    },
    {
      id: 'faculty' as const,
      title: 'FACULTY',
      summary: 'Guide students and follow their practical work.',
      bullets: [
        'Review student practical work and skill development clearly',
        'Spot where students need support during the course',
        'Spend more time guiding instead of manual sorting',
      ],
      icon: Users,
    },
    {
      id: 'institutions' as const,
      title: 'INSTITUTIONS',
      summary: 'Manage learning activities and gain visibility into student progress.',
      bullets: [
        'Keep courses and practical tasks organized in one platform',
        'Understand practical progress across student groups',
        'Prepare verified skill records across departments',
      ],
      icon: Building2,
    },
  ];

  const active = roles.find((r) => r.id === role) || roles[0];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
        {roles.map((r) => {
          const Icon = r.icon;
          const isSelected = r.id === role;
          return (
            <button
              type="button"
              key={r.id}
              onClick={() => setRole(r.id)}
              style={{
                padding: '9px 10px',
                background: isSelected ? 'var(--gold-gradient)' : '#141416',
                color: isSelected ? '#080808' : 'var(--text-ivory)',
                border: '1px solid var(--gold-border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <Icon size={13} />
              <span>{r.title}</span>
            </button>
          );
        })}
      </div>

      <div style={{ background: '#131316', border: '1px solid rgba(212, 175, 55, 0.28)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', fontWeight: 700, color: 'var(--gold-bright)', marginBottom: '6px' }}>
          {active.summary}
        </div>
        <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.78rem', color: 'var(--text-ivory)', lineHeight: 1.6 }}>
          {active.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* A5. Slide 09: Skills That Can Be Shared (Skill Passport + Student Consent Toggle) */
const ApexSkillPassportDemo: React.FC = () => {
  const [authorized, setAuthorized] = useState(true);
  const [copied, setCopied] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ background: '#121214', border: '1px solid var(--gold-border)', padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.92rem', color: '#FFF' }}>
              APEX SKILL PASSPORT
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--gold-bright)' }}>
              STUDENT RECORD · VERIFIED LABS &amp; PROJECTS
            </div>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#4ade80', background: 'rgba(74, 222, 128, 0.1)', border: '1px solid rgba(74, 222, 128, 0.35)', padding: '2px 8px' }}>
            <CheckCircle2 size={11} /> VERIFIED WORK
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.74rem' }}>
          <div style={{ background: '#18181b', padding: '8px 10px', border: '1px solid rgba(212, 175, 55, 0.18)' }}>
            <div style={{ color: 'var(--gold-bright)', fontFamily: 'var(--font-mono)', fontSize: '0.58rem' }}>CAPSTONE PROJECT</div>
            <div style={{ color: '#FFF', fontWeight: 600 }}>Balanced Cache Engine · Tests Passed</div>
          </div>
          <div style={{ background: '#18181b', padding: '8px 10px', border: '1px solid rgba(212, 175, 55, 0.18)' }}>
            <div style={{ color: 'var(--gold-bright)', fontFamily: 'var(--font-mono)', fontSize: '0.58rem' }}>SKILL RECORD</div>
            <div style={{ color: '#FFF', fontWeight: 600 }}>Data Structures · Systems Practice</div>
          </div>
        </div>
      </div>

      <div style={{ background: '#131316', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '11px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {authorized ? <Unlock size={14} color="#4ade80" /> : <Lock size={14} color="#ef4444" />}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: '#FFF', fontWeight: 700 }}>
              SHARING CONTROL: {authorized ? 'OPEN FOR REVIEW' : 'PRIVATE ONLY'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAuthorized(!authorized)}
            style={{
              background: authorized ? 'var(--gold-gradient)' : '#232326',
              color: authorized ? '#080808' : 'var(--text-muted)',
              border: authorized ? 'none' : '1px solid #444',
              padding: '4px 10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            {authorized ? <Eye size={11} /> : <EyeOff size={11} />}
            <span>{authorized ? 'SHARING ON' : 'SHARING OFF'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', fontSize: '0.73rem', flexWrap: 'wrap' }}>
          <span style={{ color: authorized ? '#4ade80' : 'var(--text-muted)' }}>
            {authorized
              ? '✓ Verified projects & test results visible · Practice drafts kept private'
              : '✕ Profile hidden until the student chooses to share it'}
          </span>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText('https://artifura.com/portfolio/verified/student-record');
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            style={{
              background: 'rgba(212, 175, 55, 0.16)',
              border: '1px solid var(--gold-bright)',
              color: 'var(--gold-bright)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              padding: '3px 9px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            {copied ? <Check size={10} /> : <Copy size={10} />}
            <span>{copied ? 'LINK COPIED' : 'SHARE LINK'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* A6. Slide 10: Why APEX LMS? Clean Disconnected vs Connected Comparison */
const ApexComparisonDemo: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
      <div style={{ background: '#141416', border: '1px dashed rgba(239, 68, 68, 0.45)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#f87171', marginBottom: '8px', fontWeight: 700 }}>
          DISCONNECTED APPROACH
        </div>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
          <li>Learning activities in different places</li>
          <li>Practical work tracked separately</li>
          <li>Achievements spread across records</li>
        </ul>
      </div>

      <div style={{ background: 'rgba(212, 175, 55, 0.08)', border: '1px solid var(--gold-bright)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', marginBottom: '8px', fontWeight: 700 }}>
          APEX LMS APPROACH
        </div>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.78rem', color: 'var(--text-ivory)', lineHeight: 1.65 }}>
          <li>Connected learning experience</li>
          <li>Structured practical activities</li>
          <li>Better visibility into student progress</li>
        </ul>
      </div>
    </div>
  );
};

/* A7. Slide 11: Fits Into Your College */
const ApexCurriculumFitDemo: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState(0);
  const courses = [
    {
      code: 'COURSE 01',
      name: 'Data Structures & Algorithms',
      practice: 'Add structured coding exercises where students build and test core algorithms.',
    },
    {
      code: 'COURSE 02',
      name: 'Systems & Backend Labs',
      practice: 'Pair lab sessions with automated test checks to build real debugging habits.',
    },
    {
      code: 'COURSE 03',
      name: 'Department Capstone Work',
      practice: 'Track project milestones and keep verified student achievements together.',
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {courses.map((c, idx) => (
          <button
            type="button"
            key={c.code}
            onClick={() => setSelectedCourse(idx)}
            style={{
              flex: 1,
              minWidth: '140px',
              padding: '8px 10px',
              background: selectedCourse === idx ? 'var(--gold-gradient)' : '#141416',
              color: selectedCourse === idx ? '#080808' : 'var(--text-muted)',
              border: '1px solid var(--gold-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <FolderKanban size={12} />
            <span>{c.name}</span>
          </button>
        ))}
      </div>

      <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--gold-bright)', marginBottom: '4px' }}>
          EXISTING SYLLABUS + APEX PRACTICAL ACTIVITIES
        </div>
        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFF', marginBottom: '5px' }}>
          {courses[selectedCourse].name}
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
          {courses[selectedCourse].practice} Start with selected courses and expand only as your department needs.
        </p>
      </div>
    </div>
  );
};

/* A8. Slide 12: Three-Phase College Onboarding Roadmap */
const ApexPilotRoadmapDemo: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const steps = [
    {
      num: 'PHASE 01 — PILOT',
      title: 'Start With One Department',
      detail: 'Start with one selected department or student group. Introduce suitable practical activities and test the workflow.',
    },
    {
      num: 'PHASE 02 — EXPAND',
      title: 'Grow Across Courses',
      detail: 'Extend the platform to additional courses or departments based on the pilot experience. Support faculty and students during adoption.',
    },
    {
      num: 'PHASE 03 — SCALE',
      title: 'College-Wide Practical Learning',
      detail: 'Expand across the institution according to its needs to build a wider practical learning environment.',
    },
  ];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
        {steps.map((s, idx) => (
          <button
            type="button"
            key={s.num}
            onClick={() => setPhase(idx)}
            style={{
              padding: '8px',
              background: phase === idx ? 'rgba(212, 175, 55, 0.16)' : '#141416',
              border: phase === idx ? '1px solid var(--gold-bright)' : '1px solid rgba(255, 255, 255, 0.08)',
              color: phase === idx ? 'var(--gold-bright)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.num}
          </button>
        ))}
      </div>
      <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', fontWeight: 700, color: '#FFF', marginBottom: '6px' }}>
          {steps[phase].title}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
          {steps[phase].detail}
        </p>
      </div>
    </div>
  );
};

/* A9. Slide 13: The Future We Want to Build */
const ApexOutcomesTrioDemo: React.FC = () => {
  const outcomes = [
    {
      role: 'STUDENTS',
      desc: 'More opportunities to practise and demonstrate skills.',
    },
    {
      role: 'FACULTY',
      desc: 'A clearer view of practical work and student progress.',
    },
    {
      role: 'INSTITUTIONS',
      desc: 'A connected approach to managing practical learning.',
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '10px' }}>
      {outcomes.map((o) => (
        <div key={o.role} style={{ background: '#141416', border: '1px solid var(--gold-border)', padding: '14px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', fontWeight: 700, marginBottom: '6px' }}>
            {o.role}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-ivory)', lineHeight: 1.5 }}>{o.desc}</div>
        </div>
      ))}
    </div>
  );
};

/* ============================================================================
   APEX LMS COMPANY / ORGANIZATION PRESENTATION PRODUCT DEMONSTRATIONS
   Plain-English, honest interfaces for employers & hiring teams.
   ============================================================================ */

/* O1. Slide 06: Meet APEX LMS (Company Perspective Overview) */
const ApexOrgOverviewDemo: React.FC = () => {
  const [selected, setSelected] = useState<'work' | 'skills' | 'assess' | 'records'>('work');

  const items = [
    {
      id: 'work' as const,
      label: 'PRACTICAL WORK',
      title: 'Real Coding Projects',
      helps: 'Helps companies see completed practical tasks instead of only reading skill keywords.',
      detail: 'Candidates build working solutions to structured software challenges during their learning.',
      icon: Code2,
    },
    {
      id: 'skills' as const,
      label: 'SKILL DEVELOPMENT',
      title: 'Structured Practice Paths',
      helps: 'Helps companies understand the areas a candidate has actively practised.',
      detail: 'Guided learning pathways organize exercises across algorithms, systems, and software structure.',
      icon: BookOpen,
    },
    {
      id: 'assess' as const,
      label: 'ASSESSMENT',
      title: 'Automated Sandbox Checks',
      helps: 'Helps teams review whether submitted solutions passed automated test cases.',
      detail: 'Isolated test runners check edge cases and task requirements consistently.',
      icon: TerminalSquare,
    },
    {
      id: 'records' as const,
      label: 'ACHIEVEMENT RECORDS',
      title: 'Shareable Skill Passport',
      helps: 'Helps organizations explore achievements shared directly with candidate permission.',
      detail: 'Projects and supported test results come together in one clear record.',
      icon: Award,
    },
  ];

  const active = items.find((i) => i.id === selected) || items[0];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px', marginBottom: '12px' }}>
        {items.map((item) => {
          const Icon = item.icon;
          const isSelected = item.id === selected;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => setSelected(item.id)}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                background: isSelected ? 'rgba(212, 175, 55, 0.16)' : '#141416',
                border: isSelected ? '1px solid var(--gold-bright)' : '1px solid rgba(255, 255, 255, 0.08)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                <Icon size={15} color={isSelected ? 'var(--gold-bright)' : '#999'} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--gold-bright)', fontWeight: 700 }}>
                  {item.label}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.82rem', fontWeight: 700, color: '#FFF' }}>
                {item.title}
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ background: '#121214', border: '1px solid var(--gold-border)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#4ade80', marginBottom: '4px' }}>
          WHAT ORGANIZATIONS CAN UNDERSTAND HERE
        </div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', fontWeight: 700, color: '#FFF', marginBottom: '5px' }}>
          {active.helps}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{active.detail}</div>
      </div>
    </div>
  );
};

/* O2. Slide 07: See the Work, Not Just the Claims (Sample Skill Passport Walkthrough) */
const ApexOrgSkillEvidenceDemo: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(2);

  const steps = [
    { id: 1 as const, label: '1. RECORD' },
    { id: 2 as const, label: '2. PROJECT' },
    { id: 3 as const, label: '3. RESULTS' },
    { id: 4 as const, label: '4. REVIEW' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--gold-bright)', background: 'rgba(212, 175, 55, 0.12)', border: '1px solid var(--gold-border)', padding: '2px 8px' }}>
          SAMPLE DEMONSTRATION DATA
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>
          CANDIDATE RECORD WALKTHROUGH
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '12px' }}>
        {steps.map((s) => (
          <button
            type="button"
            key={s.id}
            onClick={() => setStep(s.id)}
            style={{
              padding: '7px 6px',
              background: step === s.id ? 'var(--gold-gradient)' : '#17171a',
              color: step === s.id ? '#080808' : 'var(--text-muted)',
              border: '1px solid var(--gold-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {step === 1 && (
        <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '13px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--gold-bright)', marginBottom: '4px' }}>
            1. SHARED SKILL RECORD (SAMPLE CANDIDATE)
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FFF', marginBottom: '5px' }}>
            Developer Skill Passport — Sample Profile
          </div>
          <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
            Lists completed practical tracks, verified capstone submissions, and test summaries chosen for sharing.
          </p>
        </div>
      )}

      {step === 2 && (
        <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '13px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--gold-bright)', marginBottom: '4px' }}>
            2. COMPLETED CAPSTONE PROJECT (SAMPLE)
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FFF', marginBottom: '6px' }}>
            In-Memory Cache Service — Modular Storage Task
          </div>
          <pre
            style={{
              margin: 0,
              padding: '8px',
              background: '#09090b',
              border: '1px solid #242429',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              color: '#e2e8f0',
              overflowX: 'auto',
            }}
          >
            {`// Evicts oldest entry when capacity limit is reached\nfunction putEntry(cache, key, value) {\n  return cache.writeWithEviction(key, value);\n}`}
          </pre>
        </div>
      )}

      {step === 3 && (
        <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '13px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#4ade80', marginBottom: '5px' }}>
            3. SUPPORTED ASSESSMENT &amp; TEST RESULTS (SAMPLE)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.74rem' }}>
            <div style={{ background: '#1a1a1e', padding: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ color: 'var(--gold-bright)', fontFamily: 'var(--font-mono)', fontSize: '0.58rem' }}>SANDBOX SUITE</div>
              <div style={{ color: '#FFF', fontWeight: 600 }}>Core &amp; Edge Cases Passed</div>
            </div>
            <div style={{ background: '#1a1a1e', padding: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ color: 'var(--gold-bright)', fontFamily: 'var(--font-mono)', fontSize: '0.58rem' }}>PROJECT RECORD</div>
              <div style={{ color: '#FFF', fontWeight: 600 }}>Code History Available</div>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div style={{ background: '#14130d', border: '1px solid var(--gold-bright)', padding: '13px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--gold-bright)', marginBottom: '4px' }}>
            4. RECRUITER &amp; TEAM REVIEW
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-ivory)', margin: 0, lineHeight: 1.5 }}>
            Your team sees real project structure and supported test outcomes first—making interviews more focused and meaningful.
          </p>
        </div>
      )}
    </div>
  );
};

/* O3. Slide 08: Understand Practical Ability */
const ApexOrgAssessmentDemo: React.FC = () => {
  const [view, setView] = useState<'sandbox' | 'areas'>('sandbox');
  const [checks, setChecks] = useState(3);

  const skillAreas = [
    { area: 'Data Structures & Problem Solving', context: 'Verified across practical coding exercises' },
    { area: 'Systems & Concurrency Practice', context: 'Tested with edge-case sandbox checks' },
    { area: 'Code Structure & Readability', context: 'Available in shared project commits' },
  ];

  const rerun = () => {
    setChecks(1);
    setTimeout(() => setChecks(2), 200);
    setTimeout(() => setChecks(3), 440);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button
          type="button"
          onClick={() => setView('sandbox')}
          style={{
            padding: '6px 12px',
            background: view === 'sandbox' ? 'var(--gold-gradient)' : '#17171a',
            color: view === 'sandbox' ? '#080808' : 'var(--text-muted)',
            border: '1px solid var(--gold-border)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.64rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          PRACTICAL TASK &amp; TESTS
        </button>
        <button
          type="button"
          onClick={() => setView('areas')}
          style={{
            padding: '6px 12px',
            background: view === 'areas' ? 'var(--gold-gradient)' : '#17171a',
            color: view === 'areas' ? '#080808' : 'var(--text-muted)',
            border: '1px solid var(--gold-border)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.64rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          DEMONSTRATED SKILL AREAS
        </button>
      </div>

      {view === 'sandbox' ? (
        <div style={{ background: '#0c0c0e', border: '1px solid var(--gold-border)', padding: '13px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--gold-bright)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <TerminalSquare size={13} /> SAMPLE TASK CHECKS ({checks}/3)
            </span>
            <button
              type="button"
              onClick={rerun}
              style={{
                background: 'rgba(212, 175, 55, 0.16)',
                border: '1px solid var(--gold-border)',
                color: 'var(--gold-bright)',
                fontSize: '0.6rem',
                padding: '4px 10px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Play size={10} /> RUN DEMO CHECKS
            </button>
          </div>
          <div style={{ color: '#4ade80', lineHeight: 1.55 }}>
            {checks >= 1 && <div>✓ Input validation &amp; edge-case check passed</div>}
            {checks >= 2 && <div>✓ Core logic &amp; error recovery passed</div>}
            {checks >= 3 && <div>✓ Resource boundary check passed</div>}
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.62rem', color: 'var(--text-muted)' }}>
            Note: Reflects the candidate&apos;s submitted solution on this specific challenge.
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {skillAreas.map((s) => (
            <div key={s.area} style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.22)', padding: '10px 12px' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FFF', marginBottom: '2px' }}>{s.area}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{s.context}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* O4. Slide 09: Verified Skills and Student Ownership (Privacy & Consent Gateway) */
const ApexOrgPrivacyControlDemo: React.FC = () => {
  const [authorized, setAuthorized] = useState(true);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#151518',
          border: '1px solid rgba(212, 175, 55, 0.35)',
          padding: '10px 14px',
          marginBottom: '12px',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {authorized ? <Unlock size={16} color="#4ade80" /> : <Lock size={16} color="#ef4444" />}
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#FFF', fontWeight: 700 }}>
            CANDIDATE CONSENT: {authorized ? 'SHARING AUTHORIZED' : 'PRIVATE ONLY'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setAuthorized(!authorized)}
          style={{
            background: authorized ? 'var(--gold-gradient)' : '#232326',
            color: authorized ? '#080808' : 'var(--text-muted)',
            border: authorized ? 'none' : '1px solid #444',
            padding: '6px 12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.64rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          {authorized ? <Eye size={12} /> : <EyeOff size={12} />}
          <span>TOGGLE CONSENT</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', fontSize: '0.75rem' }}>
        <div style={{ background: '#131315', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '11px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--gold-bright)', marginBottom: '6px' }}>
            CANDIDATE SHARING SETTINGS
          </div>
          <div style={{ color: '#4ade80', marginBottom: '4px' }}>✓ Shareable Projects &amp; Achievements</div>
          <div style={{ color: '#4ade80', marginBottom: '4px' }}>✓ Supported Test &amp; Assessment Summary</div>
          <div style={{ color: '#ef4444' }}>✕ Practice Attempts &amp; Drafts (Private)</div>
        </div>

        <div style={{ background: '#131315', border: authorized ? '1px solid rgba(74, 222, 128, 0.35)' : '1px dashed rgba(239, 68, 68, 0.4)', padding: '11px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: authorized ? '#4ade80' : '#ef4444', marginBottom: '6px' }}>
            RECRUITER REVIEW ACCESS
          </div>
          {authorized ? (
            <div style={{ color: 'var(--text-ivory)', lineHeight: 1.45 }}>
              <strong>Visible to Your Team:</strong> Completed project record and verified assessment summary shared by the candidate.
            </div>
          ) : (
            <div style={{ color: 'var(--text-muted)', lineHeight: 1.45 }}>
              Record locked. Achievements remain private until the candidate permits sharing.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* O5. Slide 10: A Clearer Way to Review Talent (Common vs APEX Approach) */
const ApexOrgComparisonDemo: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
      <div style={{ background: '#141416', border: '1px dashed rgba(239, 68, 68, 0.45)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#f87171', marginBottom: '8px', fontWeight: 700 }}>
          COMMON APPROACH
        </div>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
          <li>Read listed skills</li>
          <li>Review certificates</li>
          <li>Open different project links</li>
          <li>Try to understand practical ability</li>
        </ul>
      </div>

      <div style={{ background: 'rgba(212, 175, 55, 0.08)', border: '1px solid var(--gold-bright)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', marginBottom: '8px', fontWeight: 700 }}>
          APEX APPROACH
        </div>
        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.78rem', color: 'var(--text-ivory)', lineHeight: 1.65 }}>
          <li>Explore organised skill records</li>
          <li>Review available project evidence</li>
          <li>Understand supported assessment results</li>
          <li>View information shared with permission</li>
        </ul>
      </div>
    </div>
  );
};

/* O6. Slide 12: How Companies Can Get Started (3-Phase Engagement Roadmap) */
const ApexOrgEngagementRoadmapDemo: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const steps = [
    {
      num: 'PHASE 01 — EXPLORE',
      title: 'Understand the APEX Platform',
      detail: 'Understand the APEX platform, discuss skills and practical capabilities relevant to your organization, and identify ways to evaluate available features.',
    },
    {
      num: 'PHASE 02 — CONNECT',
      title: 'Review Workflows & Shared Records',
      detail: 'Explore suitable practical assessments, skill evidence, and organization-facing views—seeing how candidates can share achievements with your company.',
    },
    {
      num: 'PHASE 03 — GROW',
      title: 'Build Wider Collaboration',
      detail: 'Build a wider engagement based on your initial experience, exploring additional skill areas and ongoing collaboration opportunities.',
    },
  ];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
        {steps.map((s, idx) => (
          <button
            type="button"
            key={s.num}
            onClick={() => setPhase(idx)}
            style={{
              padding: '8px',
              background: phase === idx ? 'rgba(212, 175, 55, 0.16)' : '#141416',
              border: phase === idx ? '1px solid var(--gold-bright)' : '1px solid rgba(255, 255, 255, 0.08)',
              color: phase === idx ? 'var(--gold-bright)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.num}
          </button>
        ))}
      </div>
      <div style={{ background: '#141416', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '14px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', fontWeight: 700, color: '#FFF', marginBottom: '6px' }}>
          {steps[phase].title}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
          {steps[phase].detail}
        </p>
      </div>
    </div>
  );
};

/* O7. Slide 13: The Outcome We Want */
const ApexOrgOutcomesDemo: React.FC = () => {
  const cards = [
    {
      role: 'COMPANIES',
      desc: 'Get a clearer view of demonstrated skills.',
    },
    {
      role: 'CANDIDATES',
      desc: 'Show practical work and achievements.',
    },
    {
      role: 'INDUSTRY',
      desc: 'Build a stronger connection between learning and workplace needs.',
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '10px' }}>
      {cards.map((c) => (
        <div key={c.role} style={{ background: '#141416', border: '1px solid var(--gold-border)', padding: '14px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--gold-bright)', fontWeight: 700, marginBottom: '6px' }}>
            {c.role}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-ivory)', lineHeight: 1.5 }}>{c.desc}</div>
        </div>
      ))}
    </div>
  );
};
