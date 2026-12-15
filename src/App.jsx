import React, { useState, useEffect, useRef, useMemo, createContext, useContext, useCallback } from 'react';
import {
  Sparkles,
  Wind,
  Brain,
  Moon,
  Sun,
  Flame,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  TrendingUp,
  Search,
  Volume2,
  Database,
  Activity,
  ChevronRight,
  ChevronLeft,
  X,
  Clock,
  Lock,
  Mail,
  Phone,
  Eye,
  EyeOff,
  LogOut,
  User,
  Send,
  Bot,
  KeyRound,
  CheckCheck,
  Bell,
  ShieldCheck,
  Zap,
  RefreshCw,
  Award,
  Edit3,
  Check,
  Compass,
  BookOpen
} from 'lucide-react';

// ============================================================================
// 1. DOMAIN DATA & CURATED WELLNESS CATALOG (BRAINSOULNYOU.COM)
// ============================================================================

const INITIAL_SESSIONS_CATALOG = [
  {
    id: 'sess-101',
    title: 'Vagal Tone Reset & 4-7-8 Cadence',
    subtitle: 'Down-regulate sympathetic overdrive in under ten minutes',
    pillar: 'Breathwork',
    durationMinutes: 8,
    cadence: { inhale: 4, hold: 7, exhale: 8, label: '4-7-8 Nervous System Reset' },
    intensity: 'Gentle',
    guide: 'Dr. Elena Rostova',
    matchScore: 98,
    tags: ['Stress Relief', 'HRV Boost', 'Afternoon Reset'],
    description:
      'A clinically grounded diaphragmatic protocol engineered to stimulate the vagus nerve, lower resting cortisol, and restore parasympathetic equilibrium between deep work sprints.',
    gradient: 'from-[#3A6B5C] via-[#2C5347] to-[#1A2421]',
    accent: '#3A6B5C'
  },
  {
    id: 'sess-102',
    title: '40Hz Gamma Cognitive Priming',
    subtitle: 'Acoustic entrainment + box breathing for executive clarity',
    pillar: 'Cognitive Focus',
    durationMinutes: 15,
    cadence: { inhale: 4, hold: 4, exhale: 4, label: '4-4-4-4 Box Equilibrium' },
    intensity: 'Focused',
    guide: 'Marcus Vance, MSc',
    matchScore: 95,
    tags: ['Mindful Focus', 'Deep Work', 'Neuroplasticity'],
    description:
      'Pairs rhythmic box respiration with subtle harmonic resonance to synchronize prefrontal neural networks prior to high-stakes analytical or creative execution.',
    gradient: 'from-[#C87D55] via-[#9E5D3B] to-[#3B261C]',
    accent: '#C87D55'
  },
  {
    id: 'sess-103',
    title: 'Somatic Spine & Fascia Unwinding',
    subtitle: 'Micro-movements to release desk-bound thoracic tension',
    pillar: 'Somatic Yoga',
    durationMinutes: 20,
    cadence: { inhale: 5, hold: 2, exhale: 6, label: '5-2-6 Somatic Flow' },
    intensity: 'Moderate',
    guide: 'Sora Takahashi',
    matchScore: 92,
    tags: ['Emotional Balance', 'Thoracic Mobility', 'Embodied Presence'],
    description:
      'Slow, interoceptive pandiculation and gentle spinal rotations designed to dissolve chronic shoulder and cervical guarding accumulated during prolonged screen focus.',
    gradient: 'from-[#5A6E58] via-[#3E4F3D] to-[#1F291E]',
    accent: '#5A6E58'
  },
  {
    id: 'sess-104',
    title: 'Non-Sleep Deep Rest (NSDR) Sanctuary',
    subtitle: 'Yoga Nidra rotation of consciousness for rapid recovery',
    pillar: 'Deep Sleep',
    durationMinutes: 30,
    cadence: { inhale: 4, hold: 0, exhale: 8, label: '4-8 Delta Descent' },
    intensity: 'Restorative',
    guide: 'Dr. Elena Rostova',
    matchScore: 96,
    tags: ['Deep Sleep', 'Dopamine Restoration', 'Evening'],
    description:
      'Guides brainwave states from active Beta down through Alpha and Theta borderlands, replenishing striatal dopamine reserves and preparing architecture for slow-wave sleep.',
    gradient: 'from-[#2E3B4E] via-[#1E2736] to-[#121721]',
    accent: '#4A607A'
  },
  {
    id: 'sess-105',
    title: 'Coherent Heart-Brain Resonance (5.5s)',
    subtitle: 'Optimize baroreflex sensitivity & emotional composure',
    pillar: 'Breathwork',
    durationMinutes: 5,
    cadence: { inhale: 5, hold: 0, exhale: 5, label: '5-5 Cardiac Coherence' },
    intensity: 'Gentle',
    guide: 'Julian Mercer',
    matchScore: 94,
    tags: ['Emotional Balance', 'Stress Relief', 'HRV'],
    description:
      'Six breaths per minute aligns respiratory sinus arrhythmia with blood pressure oscillations, creating measurable physiological coherence in 300 seconds.',
    gradient: 'from-[#3A6B5C] via-[#4C7A6B] to-[#233D35]',
    accent: '#3A6B5C'
  },
  {
    id: 'sess-106',
    title: 'Attention Residue Clearing Protocol',
    subtitle: 'Cognitive off-loading between context switches',
    pillar: 'Cognitive Focus',
    durationMinutes: 6,
    cadence: { inhale: 4, hold: 2, exhale: 6, label: '4-2-6 Clarity Cadence' },
    intensity: 'Gentle',
    guide: 'Marcus Vance, MSc',
    matchScore: 91,
    tags: ['Mindful Focus', 'Context Switch', 'Mental Clarity'],
    description:
      'A structured sensory-gating meditation that clears lingering working-memory loops so you can transition cleanly into your next priority.',
    gradient: 'from-[#B8734C] via-[#855033] to-[#2E1E14]',
    accent: '#C87D55'
  },
  {
    id: 'sess-107',
    title: 'Grounding Hip & Psoas Release',
    subtitle: 'Floor-based somatic stillness for stored stress',
    pillar: 'Somatic Yoga',
    durationMinutes: 15,
    cadence: { inhale: 5, hold: 3, exhale: 7, label: '5-3-7 Grounding Breath' },
    intensity: 'Gentle',
    guide: 'Sora Takahashi',
    matchScore: 89,
    tags: ['Stress Relief', 'Emotional Balance', 'Grounding'],
    description:
      'Targets the deep hip flexors and pelvic floor through supported yin postures, signaling structural safety to the autonomic nervous system.',
    gradient: 'from-[#6B6353] via-[#4A4438] to-[#211E18]',
    accent: '#827762'
  },
  {
    id: 'sess-108',
    title: 'Twilight Melatonin & Thermal Wind-Down',
    subtitle: 'Prepare circadian biomarkers for uninterrupted rest',
    pillar: 'Deep Sleep',
    durationMinutes: 18,
    cadence: { inhale: 4, hold: 4, exhale: 8, label: '4-4-8 Nocturnal Cadence' },
    intensity: 'Restorative',
    guide: 'Julian Mercer',
    matchScore: 93,
    tags: ['Deep Sleep', 'Circadian', 'Night'],
    description:
      'Combines progressive autogenic heaviness cues with extended exhalations to accelerate sleep onset latency.',
    gradient: 'from-[#283342] via-[#1C242E] to-[#11151C]',
    accent: '#3E5169'
  }
];

const INITIAL_HISTORY = [
  {
    id: 'log-904',
    sessionId: 'sess-101',
    sessionTitle: 'Vagal Tone Reset & 4-7-8 Cadence',
    pillar: 'Breathwork',
    durationMinutes: 8,
    completedAt: '2026-12-15T08:15:00Z',
    moodBefore: 5,
    moodAfter: 8,
    notes: 'Felt noticeably calmer before the morning architecture review. Heart rate dropped 9 bpm.'
  },
  {
    id: 'log-903',
    sessionId: 'sess-104',
    sessionTitle: 'Non-Sleep Deep Rest (NSDR) Sanctuary',
    pillar: 'Deep Sleep',
    durationMinutes: 30,
    completedAt: '2026-12-14T22:10:00Z',
    moodBefore: 6,
    moodAfter: 9,
    notes: 'Drifted into deep theta state around minute 18. Slept 7h 50m uninterrupted.'
  },
  {
    id: 'log-902',
    sessionId: 'sess-102',
    sessionTitle: '40Hz Gamma Cognitive Priming',
    pillar: 'Cognitive Focus',
    durationMinutes: 15,
    completedAt: '2026-12-13T14:00:00Z',
    moodBefore: 6,
    moodAfter: 8,
    notes: 'Eliminated post-lunch brain fog. Knocked out two complex GraphQL schema migrations.'
  },
  {
    id: 'log-901',
    sessionId: 'sess-103',
    sessionTitle: 'Somatic Spine & Fascia Unwinding',
    pillar: 'Somatic Yoga',
    durationMinutes: 20,
    completedAt: '2026-12-12T18:30:00Z',
    moodBefore: 5,
    moodAfter: 8,
    notes: 'Upper trap tension completely melted after thoracic openers.'
  },
  {
    id: 'log-900',
    sessionId: 'sess-105',
    sessionTitle: 'Coherent Heart-Brain Resonance (5.5s)',
    pillar: 'Breathwork',
    durationMinutes: 5,
    completedAt: '2026-12-11T11:20:00Z',
    moodBefore: 6,
    moodAfter: 8,
    notes: 'Quick 5-minute reset between back-to-back calls.'
  }
];

const INITIAL_WEEKLY_BIORHYTHM = [
  { day: 'Wed', minutes: 15, readiness: 76, mood: 7.2, focus: 74 },
  { day: 'Thu', minutes: 22, readiness: 81, mood: 7.8, focus: 80 },
  { day: 'Fri', minutes: 18, readiness: 79, mood: 7.5, focus: 78 },
  { day: 'Sat', minutes: 35, readiness: 88, mood: 8.6, focus: 84 },
  { day: 'Sun', minutes: 28, readiness: 91, mood: 8.9, focus: 86 },
  { day: 'Mon', minutes: 23, readiness: 84, mood: 8.1, focus: 85 },
  { day: 'Tue', minutes: 18, readiness: 87, mood: 8.5, focus: 88 }
];

const DEFAULT_MEMBER_PROFILE = {
  id: 'usr_01',
  name: 'Aarav Sharma',
  email: 'aarav@brainsoulnyou.com',
  phone: '+91 98112 44092',
  wellnessGoal: 'Mindful Focus',
  initials: 'AS',
  verified: true,
  joinedAt: '2026-10-02'
};

// ============================================================================
// 2. APOLLO-STYLE GRAPHQL CLIENT ARCHITECTURE
//    - Normalized Entity Cache (`__typename:id`)
//    - Cache-First vs Network-Only Fetch Policies
//    - Optimistic UI Mutations (Auth, Check-In, Session, Reflections, Assistant)
// ============================================================================

const GraphQLContext = createContext(null);

function computeInitials(name) {
  if (!name) return 'NY';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function normalizeStore(sessions, history, dashboard, member) {
  const entities = {};
  if (member) {
    entities[`Member:${member.id}`] = {
      __typename: 'Member',
      ...member
    };
  }
  sessions.forEach((s) => {
    entities[`WellnessSession:${s.id}`] = { __typename: 'WellnessSession', ...s };
  });
  history.forEach((h) => {
    entities[`SessionLog:${h.id}`] = { __typename: 'SessionLog', ...h };
  });
  entities['UserSanctuary:me'] = {
    __typename: 'UserSanctuary',
    id: 'me',
    memberRef: member ? `Member:${member.id}` : null,
    ...dashboard,
    recommendedSessionIds: sessions.map((s) => `WellnessSession:${s.id}`),
    historyLogIds: history.map((h) => `SessionLog:${h.id}`)
  };
  return entities;
}

export function GraphQLProvider({ children }) {
  // Hydrate persisted Member entity from localStorage
  const [member, setMember] = useState(() => {
    try {
      const saved = localStorage.getItem('brainsoulnyou_member');
      return saved ? JSON.parse(saved) : null;
    } catch (_) {
      return null;
    }
  });

  // Pending 6-digit OTP verification challenge state
  const [pendingAuthChallenge, setPendingAuthChallenge] = useState(null);
  const [simulatedOtpToast, setSimulatedOtpToast] = useState(null);

  const [sessions] = useState(INITIAL_SESSIONS_CATALOG);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [dashboard, setDashboard] = useState({
    userName: member?.name?.split(' ')[0] || 'Aarav',
    readinessScore: 87,
    streakDays: 14,
    weeklyGoalMinutes: 150,
    completedMinutesThisWeek: 159,
    currentMood: 8,
    currentEnergy: 82,
    currentStress: 3,
    currentSleepQuality: 8,
    checkInCompletedToday: false,
    weeklySeries: INITIAL_WEEKLY_BIORHYTHM
  });

  useEffect(() => {
    if (member?.name) {
      setDashboard((prev) => ({
        ...prev,
        userName: member.name.trim().split(/\s+/)[0]
      }));
    }
  }, [member]);

  // GraphQL Client Controls & Live Telemetry
  const [cachePolicy, setCachePolicy] = useState('cache-first'); // 'cache-first' | 'network-only'
  const [simulatedLatencyMs, setSimulatedLatencyMs] = useState(220);
  const [cacheEpoch, setCacheEpoch] = useState(1);
  const [operationLogs, setOperationLogs] = useState([
    {
      id: 'op-init-1',
      type: 'QUERY',
      name: 'GetWellnessDashboard',
      variables: { userId: 'me', window: '7D' },
      source: 'CACHE_HYDRATED',
      latencyMs: 5,
      status: '200 OK',
      timestamp: new Date().toLocaleTimeString(),
      optimistic: false
    },
    {
      id: 'op-init-2',
      type: 'QUERY',
      name: 'GetPersonalizedContent',
      variables: { pillar: 'ALL', intention: 'ALL' },
      source: 'CACHE_HYDRATED',
      latencyMs: 8,
      status: '200 OK',
      timestamp: new Date().toLocaleTimeString(),
      optimistic: false
    }
  ]);

  const queryCacheRef = useRef(new Map());

  const normalizedCache = useMemo(
    () => normalizeStore(sessions, history, dashboard, member),
    [sessions, history, dashboard, member]
  );

  const recordOperation = useCallback((entry) => {
    setOperationLogs((prev) => [
      {
        id: `op-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toLocaleTimeString(),
        ...entry
      },
      ...prev.slice(0, 39)
    ]);
  }, []);

  // ==========================================================================
  // AUTHENTICATION GRAPHQL MUTATIONS (RegisterMember, RequestLoginOtp, VerifyOtp)
  // ==========================================================================

  const generateSixDigitCode = () => String(Math.floor(100000 + Math.random() * 900000));

  const registerMember = useCallback(
    async ({ name, email, phone, wellnessGoal }) => {
      const code = generateSixDigitCode();
      recordOperation({
        type: 'MUTATION',
        name: 'RegisterMember',
        variables: { email, wellnessGoal },
        source: 'OPTIMISTIC_WRITE',
        latencyMs: 3,
        status: 'PENDING_OTP',
        optimistic: true
      });

      await new Promise((r) => setTimeout(r, simulatedLatencyMs));

      const challenge = {
        flow: 'REGISTER',
        code,
        expiresAt: Date.now() + 5 * 60 * 1000,
        candidateProfile: {
          id: 'usr_01',
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone?.trim() || '+91 98112 44092',
          wellnessGoal: wellnessGoal || 'Stress Relief',
          initials: computeInitials(name),
          verified: false,
          joinedAt: new Date().toISOString().slice(0, 10)
        }
      };

      setPendingAuthChallenge(challenge);
      setSimulatedOtpToast({
        code,
        recipient: email.trim(),
        channel: 'Encrypted Email & SMS Dispatch',
        issuedAt: new Date().toLocaleTimeString()
      });

      recordOperation({
        type: 'MUTATION',
        name: 'RegisterMember',
        variables: { email, otpDispatched: true },
        source: 'NETWORK_COMMITTED',
        latencyMs: simulatedLatencyMs,
        status: '200 OK',
        optimistic: false
      });

      return challenge;
    },
    [simulatedLatencyMs, recordOperation]
  );

  const requestLoginOtp = useCallback(
    async ({ identifier, method = 'OTP' }) => {
      const code = generateSixDigitCode();
      const isEmail = identifier.includes('@');
      const inferredName = isEmail
        ? identifier
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase())
        : 'Aarav Sharma';

      recordOperation({
        type: 'MUTATION',
        name: 'RequestLoginOtp',
        variables: { identifier, method },
        source: 'OPTIMISTIC_WRITE',
        latencyMs: 3,
        status: 'DISPATCHING',
        optimistic: true
      });

      await new Promise((r) => setTimeout(r, simulatedLatencyMs));

      const challenge = {
        flow: 'LOGIN',
        code,
        expiresAt: Date.now() + 5 * 60 * 1000,
        candidateProfile: {
          id: 'usr_01',
          name: inferredName,
          email: isEmail ? identifier.trim().toLowerCase() : 'member@brainsoulnyou.com',
          phone: !isEmail ? identifier.trim() : '+91 98112 44092',
          wellnessGoal: 'Emotional Balance',
          initials: computeInitials(inferredName),
          verified: false,
          joinedAt: '2026-10-02'
        }
      };

      setPendingAuthChallenge(challenge);
      setSimulatedOtpToast({
        code,
        recipient: identifier.trim(),
        channel: isEmail ? 'Sanctuary Email OTP' : 'SMS Gateway OTP',
        issuedAt: new Date().toLocaleTimeString()
      });

      recordOperation({
        type: 'MUTATION',
        name: 'RequestLoginOtp',
        variables: { identifier, otpDispatched: true },
        source: 'NETWORK_COMMITTED',
        latencyMs: simulatedLatencyMs,
        status: '200 OK',
        optimistic: false
      });

      return challenge;
    },
    [simulatedLatencyMs, recordOperation]
  );

  const resendOtpCode = useCallback(async () => {
    if (!pendingAuthChallenge) return null;
    const newCode = generateSixDigitCode();
    await new Promise((r) => setTimeout(r, 160));

    setPendingAuthChallenge((prev) =>
      prev ? { ...prev, code: newCode, expiresAt: Date.now() + 5 * 60 * 1000 } : null
    );
    setSimulatedOtpToast({
      code: newCode,
      recipient: pendingAuthChallenge.candidateProfile.email,
      channel: 'Resent 6-Digit Security Code',
      issuedAt: new Date().toLocaleTimeString()
    });

    recordOperation({
      type: 'MUTATION',
      name: 'ResendVerificationOtp',
      variables: { email: pendingAuthChallenge.candidateProfile.email },
      source: 'NETWORK_COMMITTED',
      latencyMs: 160,
      status: '200 OK',
      optimistic: false
    });

    return newCode;
  }, [pendingAuthChallenge, recordOperation]);

  const verifyOtpMutation = useCallback(
    async (enteredCode) => {
      if (!pendingAuthChallenge) {
        return { success: false, error: 'No active OTP challenge. Please request a new code.' };
      }

      recordOperation({
        type: 'MUTATION',
        name: 'VerifyOtpMutation',
        variables: { flow: pendingAuthChallenge.flow, digits: enteredCode.length },
        source: 'OPTIMISTIC_WRITE',
        latencyMs: 2,
        status: 'VERIFYING',
        optimistic: true
      });

      await new Promise((r) => setTimeout(r, simulatedLatencyMs));

      if (enteredCode.trim() !== pendingAuthChallenge.code) {
        recordOperation({
          type: 'MUTATION',
          name: 'VerifyOtpMutation',
          variables: { valid: false },
          source: 'NETWORK_REJECTED',
          latencyMs: simulatedLatencyMs,
          status: '401 INVALID_OTP',
          optimistic: false
        });
        return {
          success: false,
          error: 'The 6-digit code does not match our dispatch. Check the incoming OTP banner.'
        };
      }

      const verifiedMember = {
        ...pendingAuthChallenge.candidateProfile,
        verified: true
      };

      setMember(verifiedMember);
      try {
        localStorage.setItem('brainsoulnyou_member', JSON.stringify(verifiedMember));
      } catch (_) {}

      setPendingAuthChallenge(null);
      setSimulatedOtpToast(null);
      queryCacheRef.current.clear();

      recordOperation({
        type: 'MUTATION',
        name: 'VerifyOtpMutation',
        variables: { memberId: verifiedMember.id, verified: true },
        source: 'NETWORK_COMMITTED',
        latencyMs: simulatedLatencyMs,
        status: '200 OK',
        optimistic: false
      });

      return { success: true, member: verifiedMember };
    },
    [pendingAuthChallenge, simulatedLatencyMs, recordOperation]
  );

  const loginWithDemoAccount = useCallback(() => {
    setMember(DEFAULT_MEMBER_PROFILE);
    try {
      localStorage.setItem('brainsoulnyou_member', JSON.stringify(DEFAULT_MEMBER_PROFILE));
    } catch (_) {}
    setPendingAuthChallenge(null);
    setSimulatedOtpToast(null);
    recordOperation({
      type: 'MUTATION',
      name: 'HydrateDemoSanctuaryMember',
      variables: { memberId: DEFAULT_MEMBER_PROFILE.id },
      source: 'APOLLO_CACHE_HIT',
      latencyMs: 4,
      status: '200 OK',
      optimistic: false
    });
  }, [recordOperation]);

  const signOutMember = useCallback(() => {
    setMember(null);
    setPendingAuthChallenge(null);
    setSimulatedOtpToast(null);
    try {
      localStorage.removeItem('brainsoulnyou_member');
    } catch (_) {}
    queryCacheRef.current.clear();
    recordOperation({
      type: 'CACHE_EVENT',
      name: 'SignOutAndEvictMember',
      variables: { evicted: 'Member:usr_01' },
      source: 'CACHE_EVICTED',
      latencyMs: 2,
      status: 'SIGNED_OUT',
      optimistic: false
    });
  }, [recordOperation]);

  // ==========================================================================
  // QUERY EXECUTOR & OPTIMISTIC DOMAIN MUTATIONS
  // ==========================================================================

  const executeQuery = useCallback(
    async (operationName, variables, resolverFn) => {
      const cacheKey = `${operationName}:${JSON.stringify(variables)}:v${cacheEpoch}`;
      const start = performance.now();

      if (cachePolicy === 'cache-first' && queryCacheRef.current.has(cacheKey)) {
        const cachedData = queryCacheRef.current.get(cacheKey);
        const elapsed = Math.max(3, Math.round(performance.now() - start + 4));
        recordOperation({
          type: 'QUERY',
          name: operationName,
          variables,
          source: 'APOLLO_CACHE_HIT',
          latencyMs: elapsed,
          status: '200 OK',
          optimistic: false
        });
        return { data: cachedData, fromCache: true, latencyMs: elapsed };
      }

      const jitter = Math.floor(Math.random() * 50);
      const wait = simulatedLatencyMs + jitter;
      await new Promise((r) => setTimeout(r, wait));

      const freshData = resolverFn();
      queryCacheRef.current.set(cacheKey, freshData);

      recordOperation({
        type: 'QUERY',
        name: operationName,
        variables,
        source: 'NETWORK_GRAPHQL',
        latencyMs: wait,
        status: '200 OK',
        optimistic: false
      });

      return { data: freshData, fromCache: false, latencyMs: wait };
    },
    [cachePolicy, cacheEpoch, simulatedLatencyMs, recordOperation]
  );

  // Optimistic Mutation: Log Daily Bio-Calibration (Stress, Energy, Sleep, Mood)
  const logDailyCheckIn = useCallback(
    async ({ mood, energy, stress, sleepQuality, intention }) => {
      const readinessDelta = Math.round(
        (mood - 5) * 1.6 + (energy - 50) * 0.1 + (sleepQuality - 5) * 1.4 - (stress - 5) * 1.5
      );
      const newReadiness = Math.min(99, Math.max(52, 81 + readinessDelta));

      setDashboard((prev) => {
        const updatedSeries = [...prev.weeklySeries];
        const lastIdx = updatedSeries.length - 1;
        updatedSeries[lastIdx] = {
          ...updatedSeries[lastIdx],
          readiness: newReadiness,
          mood: Number(((updatedSeries[lastIdx].mood + mood) / 2).toFixed(1))
        };
        return {
          ...prev,
          currentMood: mood,
          currentEnergy: energy,
          currentStress: stress,
          currentSleepQuality: sleepQuality,
          readinessScore: newReadiness,
          checkInCompletedToday: true,
          lastIntention: intention,
          weeklySeries: updatedSeries
        };
      });

      recordOperation({
        type: 'MUTATION',
        name: 'LogDailyCheckIn',
        variables: { mood, energy, stress, sleepQuality, intention },
        source: 'OPTIMISTIC_WRITE',
        latencyMs: 2,
        status: 'OPTIMISTIC',
        optimistic: true
      });

      await new Promise((r) => setTimeout(r, simulatedLatencyMs));
      queryCacheRef.current.clear();

      recordOperation({
        type: 'MUTATION',
        name: 'LogDailyCheckIn',
        variables: { mood, energy, stress, sleepQuality },
        source: 'NETWORK_COMMITTED',
        latencyMs: simulatedLatencyMs,
        status: '200 OK',
        optimistic: false
      });
    },
    [simulatedLatencyMs, recordOperation]
  );

  // Optimistic Mutation: Complete Wellness Session
  const completeSession = useCallback(
    async ({ session, actualMinutes, moodBefore, moodAfter, notes }) => {
      const mins = Math.max(1, Math.round(actualMinutes || session.durationMinutes));
      const newLog = {
        id: `log-${Date.now()}`,
        sessionId: session.id,
        sessionTitle: session.title,
        pillar: session.pillar,
        durationMinutes: mins,
        completedAt: new Date().toISOString(),
        moodBefore,
        moodAfter,
        notes: notes?.trim() || 'Completed guided session in BrainsoulNYOU Sanctuary.'
      };

      setHistory((prev) => [newLog, ...prev]);
      setDashboard((prev) => {
        const updatedSeries = [...prev.weeklySeries];
        const lastIdx = updatedSeries.length - 1;
        updatedSeries[lastIdx] = {
          ...updatedSeries[lastIdx],
          minutes: updatedSeries[lastIdx].minutes + mins,
          readiness: Math.min(99, updatedSeries[lastIdx].readiness + 2),
          mood: Number(Math.min(10, (updatedSeries[lastIdx].mood + moodAfter) / 2).toFixed(1))
        };
        return {
          ...prev,
          streakDays: prev.streakDays === 14 ? 15 : prev.streakDays,
          completedMinutesThisWeek: prev.completedMinutesThisWeek + mins,
          readinessScore: Math.min(99, prev.readinessScore + 2),
          currentMood: moodAfter,
          weeklySeries: updatedSeries
        };
      });

      recordOperation({
        type: 'MUTATION',
        name: 'CompleteWellnessSession',
        variables: { sessionId: session.id, mins, moodBefore, moodAfter },
        source: 'OPTIMISTIC_WRITE',
        latencyMs: 3,
        status: 'OPTIMISTIC',
        optimistic: true
      });

      await new Promise((r) => setTimeout(r, simulatedLatencyMs));
      queryCacheRef.current.clear();

      recordOperation({
        type: 'MUTATION',
        name: 'CompleteWellnessSession',
        variables: { sessionId: session.id, mins, moodBefore, moodAfter },
        source: 'NETWORK_COMMITTED',
        latencyMs: simulatedLatencyMs,
        status: '200 OK',
        optimistic: false
      });

      return newLog;
    },
    [simulatedLatencyMs, recordOperation]
  );

  // Optimistic Mutation: Update Session Reflection Notes
  const updateSessionNote = useCallback(
    async (logId, updatedNotes) => {
      setHistory((prev) =>
        prev.map((item) => (item.id === logId ? { ...item, notes: updatedNotes } : item))
      );

      recordOperation({
        type: 'MUTATION',
        name: 'UpdateSessionReflection',
        variables: { logId, length: updatedNotes.length },
        source: 'OPTIMISTIC_WRITE',
        latencyMs: 2,
        status: 'OPTIMISTIC',
        optimistic: true
      });

      await new Promise((r) => setTimeout(r, Math.min(180, simulatedLatencyMs)));

      recordOperation({
        type: 'MUTATION',
        name: 'UpdateSessionReflection',
        variables: { logId },
        source: 'NETWORK_COMMITTED',
        latencyMs: Math.min(180, simulatedLatencyMs),
        status: '200 OK',
        optimistic: false
      });
    },
    [simulatedLatencyMs, recordOperation]
  );

  // Mutation: Log Assistant Message Interaction
  const sendAssistantMessageMutation = useCallback(
    ({ promptLength, recommendedSessionId, source }) => {
      recordOperation({
        type: 'MUTATION',
        name: 'SendAssistantMessage',
        variables: { promptLength, recommendedSessionId: recommendedSessionId || 'none' },
        source,
        latencyMs: source === 'GEMINI_FLASH_API' ? 390 : 75,
        status: '200 OK',
        optimistic: false
      });
    },
    [recordOperation]
  );

  const flushCacheAndRefetch = useCallback(() => {
    queryCacheRef.current.clear();
    setCacheEpoch((e) => e + 1);
    recordOperation({
      type: 'CACHE_EVENT',
      name: 'ApolloStore.resetStore()',
      variables: { evictedKeys: Object.keys(normalizedCache).length },
      source: 'CACHE_EVICTED',
      latencyMs: 1,
      status: 'RESET',
      optimistic: false
    });
  }, [normalizedCache, recordOperation]);

  const value = {
    member,
    pendingAuthChallenge,
    setPendingAuthChallenge,
    simulatedOtpToast,
    setSimulatedOtpToast,
    registerMember,
    requestLoginOtp,
    resendOtpCode,
    verifyOtpMutation,
    loginWithDemoAccount,
    signOutMember,
    sessions,
    history,
    dashboard,
    normalizedCache,
    operationLogs,
    cachePolicy,
    setCachePolicy,
    simulatedLatencyMs,
    setSimulatedLatencyMs,
    cacheEpoch,
    executeQuery,
    logDailyCheckIn,
    completeSession,
    updateSessionNote,
    sendAssistantMessageMutation,
    flushCacheAndRefetch
  };

  return <GraphQLContext.Provider value={value}>{children}</GraphQLContext.Provider>;
}

function useGraphQL() {
  return useContext(GraphQLContext);
}

// ============================================================================
// 3. WEB AUDIO API AMBIENT SOUNDSCAPE SYNTHESIZER
//    Synthesizes 432Hz Theta Binaural, Rain, Singing Bowls & Alpine Wind
// ============================================================================

class AmbientSoundEngine {
  constructor() {
    this.ctx = null;
    this.nodes = {};
    this.masterGain = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.35;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleTrack(trackId, enabled) {
    if (!enabled) {
      this.stopTrack(trackId);
      return;
    }
    this.init();
    if (this.nodes[trackId]) return;

    const ctx = this.ctx;
    const trackGain = ctx.createGain();
    trackGain.gain.setValueAtTime(0.001, ctx.currentTime);
    trackGain.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 1.2);
    trackGain.connect(this.masterGain);

    if (trackId === 'binaural') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const sub = ctx.createOscillator();
      osc1.type = 'sine';
      osc2.type = 'sine';
      sub.type = 'sine';
      osc1.frequency.value = 216;
      osc2.frequency.value = 220; // 4Hz Theta beat
      sub.frequency.value = 108;

      const subGain = ctx.createGain();
      subGain.gain.value = 0.35;

      osc1.connect(trackGain);
      osc2.connect(trackGain);
      sub.connect(subGain);
      subGain.connect(trackGain);

      osc1.start();
      osc2.start();
      sub.start();
      this.nodes[trackId] = {
        stop: () => {
          osc1.stop();
          osc2.stop();
          sub.stop();
        },
        gain: trackGain
      };
    } else if (trackId === 'rain') {
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 950;

      whiteNoise.connect(filter);
      filter.connect(trackGain);
      whiteNoise.start();
      this.nodes[trackId] = { stop: () => whiteNoise.stop(), gain: trackGain };
    } else if (trackId === 'bowls') {
      const freqs = [256, 384, 512];
      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        g.gain.value = 0.25 / (idx + 1);
        osc.connect(g);
        g.connect(trackGain);
        osc.start();
        return osc;
      });

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 0.12;
      lfo.connect(lfoGain);
      lfoGain.connect(trackGain.gain);
      lfo.start();

      this.nodes[trackId] = {
        stop: () => {
          oscs.forEach((o) => o.stop());
          lfo.stop();
        },
        gain: trackGain
      };
    } else if (trackId === 'wind') {
      const bufferSize = 2 * ctx.sampleRate;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.15;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 340;
      bandpass.Q.value = 3.5;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain);
      lfoGain.connect(bandpass.frequency);

      src.connect(bandpass);
      bandpass.connect(trackGain);
      src.start();
      lfo.start();

      this.nodes[trackId] = {
        stop: () => {
          src.stop();
          lfo.stop();
        },
        gain: trackGain
      };
    }
  }

  stopTrack(trackId) {
    const entry = this.nodes[trackId];
    if (entry && this.ctx) {
      try {
        entry.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
        setTimeout(() => {
          try {
            entry.stop();
          } catch (_) {}
        }, 400);
      } catch (_) {}
      delete this.nodes[trackId];
    }
  }

  stopAll() {
    Object.keys(this.nodes).forEach((k) => this.stopTrack(k));
  }
}

// ============================================================================
// 4. REUSABLE EDITORIAL UI & SVG BIO-RHYTHM CHART
// ============================================================================

const PILLAR_META = {
  Breathwork: {
    icon: Wind,
    badgeBg: 'bg-[#3A6B5C]/12 text-[#2B5246] border-[#3A6B5C]/25'
  },
  'Cognitive Focus': {
    icon: Brain,
    badgeBg: 'bg-[#C87D55]/15 text-[#8F4F2D] border-[#C87D55]/30'
  },
  'Somatic Yoga': {
    icon: Sparkles,
    badgeBg: 'bg-[#5A6E58]/15 text-[#3C4B3B] border-[#5A6E58]/30'
  },
  'Deep Sleep': {
    icon: Moon,
    badgeBg: 'bg-[#2E3B4E]/12 text-[#243040] border-[#2E3B4E]/25'
  }
};

function PillarBadge({ pillar }) {
  const meta = PILLAR_META[pillar] || PILLAR_META.Breathwork;
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${meta.badgeBg}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {pillar}
    </span>
  );
}

function BioRhythmChart({ series }) {
  const [hoveredIdx, setHoveredIdx] = useState(series.length - 1);
  const width = 560;
  const height = 210;
  const padLeft = 34;
  const padRight = 22;
  const padTop = 24;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxMins = Math.max(40, ...series.map((d) => d.minutes));

  const points = series.map((item, i) => {
    const x = padLeft + (i / Math.max(1, series.length - 1)) * plotW;
    const yReadiness = padTop + plotH - ((item.readiness - 50) / 50) * plotH;
    const barH = (item.minutes / maxMins) * (plotH * 0.78);
    const yBar = padTop + plotH - barH;
    return { ...item, x, yReadiness, yBar, barH };
  });

  const linePath = useMemo(() => {
    if (points.length === 0) return '';
    return points.reduce((acc, pt, idx, arr) => {
      if (idx === 0) return `M ${pt.x} ${pt.yReadiness}`;
      const prev = arr[idx - 1];
      const cx1 = prev.x + (pt.x - prev.x) * 0.45;
      const cx2 = pt.x - (pt.x - prev.x) * 0.45;
      return `${acc} C ${cx1} ${prev.yReadiness}, ${cx2} ${pt.yReadiness}, ${pt.x} ${pt.yReadiness}`;
    }, '');
  }, [points]);

  const areaPath = useMemo(() => {
    if (points.length === 0) return '';
    const first = points[0];
    const last = points[points.length - 1];
    return `${linePath} L ${last.x} ${padTop + plotH} L ${first.x} ${padTop + plotH} Z`;
  }, [linePath, points, padTop, plotH]);

  const activePoint = points[hoveredIdx] || points[points.length - 1];

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/8 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#1A2421]">{activePoint?.day} Snapshot</span>
          <span className="text-[#1A2421]/40">•</span>
          <span className="text-[#3A6B5C] font-medium">
            Readiness: <strong>{activePoint?.readiness}%</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[#1A2421]/75">
          <span>
            Practice: <strong className="text-[#1A2421]">{activePoint?.minutes}m</strong>
          </span>
          <span>
            Mood Index: <strong className="text-[#C87D55]">{activePoint?.mood}/10</strong>
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none overflow-visible"
          role="img"
          aria-label="Weekly Bio-Rhythm Readiness and Practice Minutes Chart"
        >
          <defs>
            <linearGradient id="readinessAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3A6B5C" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#3A6B5C" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="barSandGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C87D55" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C87D55" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          {[0, 0.5, 1].map((t, i) => {
            const y = padTop + t * plotH;
            const labelVal = Math.round(100 - t * 50);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#1A2421"
                  strokeOpacity="0.07"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#1A2421]/45 text-[10px] font-mono"
                >
                  {labelVal}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#readinessAreaGrad)" />

          {points.map((pt, idx) => {
            const isSelected = idx === hoveredIdx;
            return (
              <g
                key={pt.day}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
              >
                <rect
                  x={pt.x - 13}
                  y={pt.yBar}
                  width={26}
                  height={Math.max(4, pt.barH)}
                  rx={6}
                  fill={isSelected ? '#C87D55' : 'url(#barSandGrad)'}
                  fillOpacity={isSelected ? 0.85 : 1}
                  className="transition-all duration-200"
                />
                <rect x={pt.x - 24} y={padTop} width={48} height={plotH + 24} fill="transparent" />
                <text
                  x={pt.x}
                  y={height - 10}
                  textAnchor="middle"
                  className={`text-[11px] transition-colors ${
                    isSelected ? 'fill-[#1A2421] font-semibold' : 'fill-[#1A2421]/55'
                  }`}
                >
                  {pt.day}
                </text>
              </g>
            );
          })}

          <path
            d={linePath}
            fill="none"
            stroke="#3A6B5C"
            strokeWidth="2.75"
            strokeLinecap="round"
          />

          {points.map((pt, idx) => {
            const isSelected = idx === hoveredIdx;
            return (
              <g
                key={`node-${pt.day}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
              >
                {isSelected && (
                  <circle cx={pt.x} cy={pt.yReadiness} r={10} fill="#3A6B5C" fillOpacity="0.16" />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.yReadiness}
                  r={isSelected ? 5 : 3.5}
                  fill={isSelected ? '#3A6B5C' : '#FAF8F5'}
                  stroke="#3A6B5C"
                  strokeWidth="2.2"
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-end gap-5 mt-1 text-[11px] text-[#1A2421]/65">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3A6B5C]" />
          Bio-Readiness Score
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#C87D55]/75" />
          Mindful Minutes
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 5. IMMERSIVE SESSION STUDIO MODAL (BREATH VISUALIZER + WEB AUDIO MIXER)
// ============================================================================

function SessionStudioModal({ session, onClose, onSessionCompleted }) {
  const { completeSession, dashboard } = useGraphQL();
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const totalSeconds = session.durationMinutes * 60;

  const soundEngineRef = useRef(null);
  const [soundTracks, setSoundTracks] = useState({
    binaural: false,
    rain: false,
    bowls: false,
    wind: false
  });

  const [showCompletionDrawer, setShowCompletionDrawer] = useState(false);
  const [moodBefore, setMoodBefore] = useState(dashboard.currentMood || 6);
  const [moodAfter, setMoodAfter] = useState(Math.min(10, (dashboard.currentMood || 6) + 2));
  const [reflectionNotes, setReflectionNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    soundEngineRef.current = new AmbientSoundEngine();
    return () => {
      if (soundEngineRef.current) {
        soundEngineRef.current.stopAll();
      }
    };
  }, []);

  const handleToggleSound = (trackId) => {
    setSoundTracks((prev) => {
      const nextVal = !prev[trackId];
      if (soundEngineRef.current) {
        soundEngineRef.current.toggleTrack(trackId, nextVal);
      }
      return { ...prev, [trackId]: nextVal };
    });
  };

  useEffect(() => {
    if (!isPlaying || showCompletionDrawer) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= totalSeconds) {
          setIsPlaying(false);
          setShowCompletionDrawer(true);
          return totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, showCompletionDrawer, totalSeconds]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' && !showCompletionDrawer && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, showCompletionDrawer]);

  const { inhale, hold, exhale, label: cadenceLabel } = session.cadence;
  const cycleDuration = inhale + hold + exhale;
  const cyclePos = elapsedSeconds % cycleDuration;

  let breathPhase = 'Inhale';
  let orbScale = 1;
  let phaseCountdown = inhale;

  if (cyclePos < inhale) {
    breathPhase = 'Inhale Slowly';
    const progress = (cyclePos + 0.5) / inhale;
    orbScale = 0.78 + progress * 0.44;
    phaseCountdown = inhale - cyclePos;
  } else if (hold > 0 && cyclePos < inhale + hold) {
    breathPhase = 'Hold Gently';
    orbScale = 1.22;
    phaseCountdown = inhale + hold - cyclePos;
  } else {
    breathPhase = 'Exhale & Release';
    const exhaleElapsed = cyclePos - inhale - hold;
    const progress = (exhaleElapsed + 0.5) / exhale;
    orbScale = 1.22 - progress * 0.44;
    phaseCountdown = exhale - exhaleElapsed;
  }

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleCompleteSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const loggedMinutes = Math.max(1, Math.round(elapsedSeconds / 60) || session.durationMinutes);
    await completeSession({
      session,
      actualMinutes: loggedMinutes,
      moodBefore,
      moodAfter,
      notes: reflectionNotes
    });
    if (soundEngineRef.current) {
      soundEngineRef.current.stopAll();
    }
    setIsSubmitting(false);
    onSessionCompleted?.(session.title);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121917]/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-modal-title"
    >
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#18221F] text-[#FAF8F5] border border-white/12 shadow-2xl overflow-hidden my-auto">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${session.gradient} opacity-45 pointer-events-none`}
        />

        <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-[#FAF8F5] border border-white/15">
              {session.pillar}
            </span>
            <span className="text-xs text-white/60 hidden sm:inline">
              Guided by {session.guide} • {cadenceLabel}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/8 hover:bg-white/15 text-white/80 hover:text-white transition"
            aria-label="Close Session Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative z-10 p-6 sm:p-8">
          {!showCompletionDrawer ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col items-center justify-center py-4">
                <div className="text-center mb-6">
                  <h2
                    id="studio-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#FAF8F5]"
                  >
                    {session.title}
                  </h2>
                  <p className="text-sm text-white/65 mt-1">{session.subtitle}</p>
                </div>

                {/* Breathing Orb Visualizer */}
                <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center my-2">
                  <div
                    style={{
                      transform: `scale(${isPlaying ? orbScale * 1.14 : 1})`,
                      transition: 'transform 1000ms ease-in-out'
                    }}
                    className="absolute inset-4 rounded-full border border-white/15 bg-[#3A6B5C]/15"
                  />
                  <div
                    style={{
                      transform: `scale(${isPlaying ? orbScale * 1.06 : 0.96})`,
                      transition: 'transform 1000ms ease-in-out'
                    }}
                    className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#3A6B5C]/40 to-[#C87D55]/35 blur-md"
                  />
                  <div
                    style={{
                      transform: `scale(${isPlaying ? orbScale : 0.92})`,
                      transition: 'transform 1000ms ease-in-out'
                    }}
                    className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-[#FAF8F5]/25 to-[#3A6B5C]/60 backdrop-blur-md border border-white/30 shadow-inner flex flex-col items-center justify-center text-center p-4"
                  >
                    <span className="text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
                      {isPlaying ? breathPhase : 'Paused'}
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-semibold mt-1 text-white">
                      {isPlaying ? `${phaseCountdown}s` : formatTime(totalSeconds - elapsedSeconds)}
                    </span>
                    <span className="text-[11px] text-white/60 mt-1">
                      {inhale}s in {hold > 0 ? `• ${hold}s hold ` : ''}• {exhale}s out
                    </span>
                  </div>
                </div>

                <div className="w-full max-w-md mt-6 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-white/65">
                      <span>{formatTime(elapsedSeconds)}</span>
                      <span>-{formatTime(Math.max(0, totalSeconds - elapsedSeconds))}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={totalSeconds}
                      value={elapsedSeconds}
                      onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                      aria-label="Session timeline scrubber"
                      className="w-full accent-[#C87D55] h-1.5 bg-white/15 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <button
                      onClick={() => setElapsedSeconds(0)}
                      className="p-3 rounded-full bg-white/8 hover:bg-white/15 text-white/80 transition"
                      title="Restart Session"
                      aria-label="Restart Session"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>

                    <button
                      onClick={() => setIsPlaying((p) => !p)}
                      className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF8F5] text-[#1A2421] font-semibold hover:bg-white transition shadow-lg"
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      <span>{isPlaying ? 'Pause' : 'Resume'}</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsPlaying(false);
                        setShowCompletionDrawer(true);
                      }}
                      className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#3A6B5C] hover:bg-[#467E6D] text-white text-sm font-medium border border-white/15 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Complete</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Web Audio Soundscape Mixer */}
              <div className="lg:col-span-5 space-y-5 bg-black/25 rounded-2xl p-5 border border-white/10">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white/85 flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-[#C87D55]" />
                      Acoustic Soundscape Mixer
                    </h3>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/70 font-mono">
                      WebAudio Synth
                    </span>
                  </div>
                  <p className="text-xs text-white/60 mt-1">
                    Layer real-time synthesized frequencies to deepen neural entrainment.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {[
                    {
                      id: 'binaural',
                      name: '432Hz Theta Binaural',
                      desc: '4Hz brainwave synchronization'
                    },
                    {
                      id: 'rain',
                      name: 'Warm Canopy Rain',
                      desc: 'Filtered pink-noise masking'
                    },
                    {
                      id: 'bowls',
                      name: 'Harmonic Singing Bowls',
                      desc: '256Hz / 384Hz overtone swell'
                    },
                    {
                      id: 'wind',
                      name: 'Alpine Forest Breeze',
                      desc: 'Modulated low-band air'
                    }
                  ].map((track) => {
                    const active = soundTracks[track.id];
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => handleToggleSound(track.id)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-left transition ${
                          active
                            ? 'bg-[#3A6B5C]/45 border-[#74B39F] text-white'
                            : 'bg-white/5 border-white/10 text-white/75 hover:bg-white/10'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-medium">{track.name}</div>
                          <div className="text-[11px] text-white/55">{track.desc}</div>
                        </div>
                        <div
                          className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                            active ? 'bg-[#C87D55]' : 'bg-white/20'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full bg-white transition-transform ${
                              active ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-white/10">
                  <div className="text-xs font-medium text-white/80 mb-1">Protocol Guidance</div>
                  <p className="text-xs text-white/65 leading-relaxed">{session.description}</p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCompleteSubmit} className="max-w-xl mx-auto py-4 space-y-6">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#3A6B5C]/40 border border-[#74B39F]/40 text-[#9CE0CA] mb-1">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-medium">Sanctuary Session Complete</h3>
                <p className="text-sm text-white/70">
                  Record your state shift to commit{' '}
                  <code className="text-[#C87D55]">CompleteWellnessSession</code> to your GraphQL journey log.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div>
                  <label className="block text-xs text-white/70 mb-2">
                    Mood Before Session: <strong className="text-white">{moodBefore}/10</strong>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={moodBefore}
                    onChange={(e) => setMoodBefore(Number(e.target.value))}
                    className="w-full accent-[#C87D55]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/70 mb-2">
                    Mood After Session: <strong className="text-[#9CE0CA]">{moodAfter}/10</strong>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={moodAfter}
                    onChange={(e) => setMoodAfter(Number(e.target.value))}
                    className="w-full accent-[#3A6B5C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/80 mb-2">
                  Somatic or Cognitive Observation (Optional)
                </label>
                <textarea
                  rows={3}
                  value={reflectionNotes}
                  onChange={(e) => setReflectionNotes(e.target.value)}
                  placeholder="e.g., Shoulders dropped, mental chatter slowed down, ready for deep work..."
                  className="w-full rounded-xl bg-white/8 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C87D55]"
                />
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCompletionDrawer(false)}
                  className="px-4 py-2.5 rounded-xl text-sm text-white/75 hover:bg-white/10 transition"
                >
                  Back to Studio
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C87D55] hover:bg-[#D48A63] text-white font-semibold text-sm shadow-lg transition disabled:opacity-60"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSubmitting ? 'Syncing GraphQL...' : 'Save & Update Streak'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. GRAPHQL INSPECTOR DRAWER (APOLLO NORMALIZED CACHE & TELEMETRY)
// ============================================================================

function GraphQLInspectorDrawer({ isOpen, onClose }) {
  const {
    operationLogs,
    normalizedCache,
    cachePolicy,
    setCachePolicy,
    simulatedLatencyMs,
    setSimulatedLatencyMs,
    flushCacheAndRefetch
  } = useGraphQL();

  const [activeTab, setActiveTab] = useState('operations');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1A2421]/40 backdrop-blur-xs">
      <div
        className="w-full max-w-xl bg-[#151D1B] text-[#FAF8F5] h-full shadow-2xl border-l border-white/12 flex flex-col"
        role="dialog"
        aria-label="GraphQL Network and Normalized Cache Inspector"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#1A2421]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#3A6B5C]/30 text-[#86D1BA]">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-wide flex items-center gap-2">
                Apollo GraphQL Client Inspector
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#C87D55]/25 text-[#F0A882]">
                  v3.11 Normalized
                </span>
              </h2>
              <p className="text-[11px] text-white/55">
                Live query telemetry, optimistic mutations & entity cache store
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/70 hover:text-white"
            aria-label="Close Inspector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 bg-white/[0.03] border-b border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/65">Fetch Policy:</span>
              <div className="inline-flex rounded-lg bg-black/40 p-0.5 border border-white/10">
                {['cache-first', 'network-only'].map((policy) => (
                  <button
                    key={policy}
                    onClick={() => setCachePolicy(policy)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition ${
                      cachePolicy === policy
                        ? 'bg-[#3A6B5C] text-white font-semibold'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {policy}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={flushCacheAndRefetch}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C87D55]/20 hover:bg-[#C87D55]/30 text-[#F2B18E] border border-[#C87D55]/30 text-xs font-medium transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Cache & Refetch
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="text-white/65">Simulated Edge Latency:</span>
            <div className="flex items-center gap-3 flex-1 max-w-xs">
              <input
                type="range"
                min={50}
                max={1200}
                step={50}
                value={simulatedLatencyMs}
                onChange={(e) => setSimulatedLatencyMs(Number(e.target.value))}
                className="w-full accent-[#3A6B5C]"
              />
              <span className="font-mono text-[#86D1BA] w-14 text-right">{simulatedLatencyMs}ms</span>
            </div>
          </div>
        </div>

        <div className="flex border-b border-white/10 px-4">
          <button
            onClick={() => setActiveTab('operations')}
            className={`px-4 py-2.5 text-xs font-medium border-b-2 transition ${
              activeTab === 'operations'
                ? 'border-[#C87D55] text-white'
                : 'border-transparent text-white/55 hover:text-white'
            }`}
          >
            Operations Log ({operationLogs.length})
          </button>
          <button
            onClick={() => setActiveTab('cache')}
            className={`px-4 py-2.5 text-xs font-medium border-b-2 transition ${
              activeTab === 'cache'
                ? 'border-[#C87D55] text-white'
                : 'border-transparent text-white/55 hover:text-white'
            }`}
          >
            Normalized Cache ({Object.keys(normalizedCache).length} Entities)
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 font-mono text-xs">
          {activeTab === 'operations' ? (
            operationLogs.map((op) => {
              const isCacheHit = op.source.includes('CACHE');
              const isOptimistic = op.optimistic;
              return (
                <div
                  key={op.id}
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/8 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          op.type === 'MUTATION'
                            ? 'bg-[#C87D55]/25 text-[#F4B390]'
                            : op.type === 'CACHE_EVENT'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-[#3A6B5C]/35 text-[#8EE0C7]'
                        }`}
                      >
                        {op.type}
                      </span>
                      <span className="text-white font-semibold">{op.name}</span>
                    </div>
                    <span className="text-[11px] text-white/45">{op.timestamp}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        isOptimistic
                          ? 'text-[#F4B390]'
                          : isCacheHit
                          ? 'text-[#8EE0C7]'
                          : 'text-sky-300'
                      }`}
                    >
                      <Zap className="w-3 h-3" />
                      {op.source} ({op.latencyMs}ms)
                    </span>
                    <span className="text-white/50 truncate max-w-[240px]">
                      vars: {JSON.stringify(op.variables)}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="space-y-3">
              <div className="text-[11px] text-white/60 font-sans">
                Entities normalized by <code className="text-[#8EE0C7]">__typename:id</code> for O(1) reactive UI hydration:
              </div>
              <pre className="p-3.5 rounded-xl bg-black/50 border border-white/10 text-[11px] text-[#9CE0CA] overflow-x-auto leading-relaxed">
                {JSON.stringify(normalizedCache, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. MEMBER AUTHENTICATION GATE (REGISTRATION, LOGIN & 6-DIGIT OTP)
// ============================================================================

function AuthSanctuaryGate() {
  const {
    pendingAuthChallenge,
    setPendingAuthChallenge,
    simulatedOtpToast,
    setSimulatedOtpToast,
    registerMember,
    requestLoginOtp,
    resendOtpCode,
    verifyOtpMutation,
    loginWithDemoAccount
  } = useGraphQL();

  const [authTab, setAuthTab] = useState('register'); // 'login' | 'register'
  const [loginMode, setLoginMode] = useState('otp'); // 'otp' | 'password'
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [wellnessGoal, setWellnessGoal] = useState('Stress Relief');

  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 6-Digit OTP Input State
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [resendCooldown, setResendCooldown] = useState(30);
  const [otpError, setOtpError] = useState('');
  const [otpSuccess, setOtpSuccess] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!pendingAuthChallenge) return;
    setResendCooldown(30);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);
  }, [pendingAuthChallenge]);

  useEffect(() => {
    if (!pendingAuthChallenge || resendCooldown <= 0) return;
    const t = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [pendingAuthChallenge, resendCooldown]);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!regEmail.includes('@')) {
      setFormError('Please provide a valid email address.');
      return;
    }
    if (regPassword.length < 6) {
      setFormError('Password must be at least 6 characters.');
      return;
    }
    setIsLoading(true);
    await registerMember({
      name: fullName,
      email: regEmail,
      phone: regPhone,
      wellnessGoal
    });
    setIsLoading(false);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (loginIdentifier.trim().length < 4) {
      setFormError('Enter your registered email address or phone number.');
      return;
    }
    if (loginMode === 'password' && loginPassword.length < 4) {
      setFormError('Please enter your password or switch to Passwordless OTP.');
      return;
    }
    setIsLoading(true);
    await requestLoginOtp({
      identifier: loginIdentifier,
      method: loginMode === 'otp' ? 'PASSWORDLESS_OTP' : '2FA_OTP'
    });
    setIsLoading(false);
  };

  const submitOtpCode = async (codeStr) => {
    if (isLoading) return;
    setIsLoading(true);
    setOtpError('');
    const result = await verifyOtpMutation(codeStr);
    setIsLoading(false);
    if (!result.success) {
      setOtpError(result.error);
    } else {
      setOtpSuccess(true);
    }
  };

  const handleOtpChange = (index, value) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) {
      const next = [...otpDigits];
      next[index] = '';
      setOtpDigits(next);
      return;
    }

    if (clean.length > 1) {
      const chars = clean.slice(0, 6).split('');
      const next = [...otpDigits];
      chars.forEach((ch, idx) => {
        if (index + idx < 6) next[index + idx] = ch;
      });
      setOtpDigits(next);
      const nextFocus = Math.min(5, index + chars.length);
      inputRefs.current[nextFocus]?.focus();
      if (next.every((d) => d !== '')) {
        submitOtpCode(next.join(''));
      }
      return;
    }

    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    setOtpError('');

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    if (next.every((d) => d !== '')) {
      submitOtpCode(next.join(''));
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((ch, idx) => {
      next[idx] = ch;
    });
    setOtpDigits(next);
    const focusIdx = Math.min(5, pasted.length);
    inputRefs.current[focusIdx]?.focus();
    if (pasted.length === 6) {
      submitOtpCode(pasted);
    }
  };

  const handleAutoFillFromToast = () => {
    if (!simulatedOtpToast?.code) return;
    const chars = simulatedOtpToast.code.split('');
    setOtpDigits(chars);
    submitOtpCode(simulatedOtpToast.code);
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    await resendOtpCode();
    setResendCooldown(30);
    setOtpError('');
  };

  const WELLNESS_GOALS = ['Stress Relief', 'Deep Sleep', 'Mindful Focus', 'Emotional Balance'];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A2421] flex flex-col justify-between relative overflow-x-hidden">
      {/* Simulated Incoming SMS / Email Verification Toast */}
      {simulatedOtpToast && (
        <div className="fixed top-4 right-4 z-50 max-w-sm w-[calc(100%-2rem)] rounded-2xl bg-[#1A2421] text-[#FAF8F5] border border-[#C87D55]/45 shadow-2xl p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#C87D55]/20 text-[#F2B18E] shrink-0 mt-0.5">
                <Bell className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#3A6B5C]/40 text-[#9CE0CA]">
                    Incoming OTP
                  </span>
                  <span className="text-[11px] text-white/50">{simulatedOtpToast.issuedAt}</span>
                </div>
                <p className="text-xs text-white/80">
                  BrainsoulNYOU code for <strong className="text-white">{simulatedOtpToast.recipient}</strong>:
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <span className="font-mono text-xl font-bold tracking-[0.25em] text-[#F2B18E] bg-white/8 px-3 py-1 rounded-lg border border-white/10">
                    {simulatedOtpToast.code}
                  </span>
                  <button
                    type="button"
                    onClick={handleAutoFillFromToast}
                    className="px-3 py-1.5 rounded-lg bg-[#3A6B5C] hover:bg-[#498270] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    Auto-Fill & Verify
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSimulatedOtpToast(null)}
              className="text-white/50 hover:text-white p-1"
              aria-label="Dismiss OTP notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Top Minimal Brand Header */}
      <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#1A2421] text-[#FAF8F5] flex items-center justify-center shadow-xs">
            <Sparkles className="w-5 h-5 text-[#C87D55]" />
          </div>
          <div>
            <div className="font-serif text-xl font-semibold tracking-tight leading-none">
              Brainsoul<span className="text-[#3A6B5C]">NYOU</span>
            </div>
            <div className="text-[10px] tracking-[0.18em] uppercase text-[#1A2421]/50 mt-1">
              brainsoulnyou.com
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={loginWithDemoAccount}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#F3EFEA] text-[#1A2421] border border-[#1A2421]/15 text-xs font-semibold shadow-2xs transition cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5 text-[#C87D55]" />
          Demo Instant Access
        </button>
      </header>

      {/* Center Split Editorial Card */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-white border border-[#1A2421]/10 shadow-xl overflow-hidden">
          {/* Left Editorial Sanctuary Panel */}
          <div className="lg:col-span-5 bg-[#1A2421] text-[#FAF8F5] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#3A6B5C]/35 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#C87D55]/25 blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] text-[#D5E6DF]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C87D55]" />
                Zero-Trust OTP Member Sanctuary
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl leading-tight font-normal">
                Regulate your nervous system with <span className="italic text-[#E4B093]">precision calm</span>.
              </h1>

              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Personalized breathwork protocols, 432Hz acoustic entrainment, and longitudinal bio-rhythm analytics—tailored to your daily cognitive readiness.
              </p>
            </div>

            <div className="relative z-10 space-y-4 pt-8 mt-8 border-t border-white/12">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-white/6 border border-white/10">
                  <div className="font-serif text-xl text-[#9CE0CA]">4-7-8</div>
                  <div className="text-white/60 text-[11px] mt-0.5">Vagal Tone Cadences</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/6 border border-white/10">
                  <div className="font-serif text-xl text-[#E4B093]">NYOU AI</div>
                  <div className="text-white/60 text-[11px] mt-0.5">Bio-Context Assistant</div>
                </div>
              </div>
              <p className="text-[11px] text-white/50">
                GraphQL-normalized identity store with instant optimistic state hydration.
              </p>
            </div>
          </div>

          {/* Right Interactive Auth / OTP Verification Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            {!pendingAuthChallenge ? (
              <div className="max-w-md mx-auto w-full space-y-6">
                <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#FAF8F5] border border-[#1A2421]/10">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('register');
                      setFormError('');
                    }}
                    className={`py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      authTab === 'register'
                        ? 'bg-[#1A2421] text-white shadow-xs'
                        : 'text-[#1A2421]/65 hover:text-[#1A2421]'
                    }`}
                  >
                    Create Sanctuary Account
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('login');
                      setFormError('');
                    }}
                    className={`py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      authTab === 'login'
                        ? 'bg-[#1A2421] text-white shadow-xs'
                        : 'text-[#1A2421]/65 hover:text-[#1A2421]'
                    }`}
                  >
                    Member Sign In
                  </button>
                </div>

                {formError && (
                  <div className="px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                    {formError}
                  </div>
                )}

                {authTab === 'register' ? (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1A2421]/80 mb-1">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#1A2421]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g., Ananya Verma"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 text-sm focus:outline-none focus:border-[#3A6B5C]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#1A2421]/80 mb-1">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#1A2421]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            placeholder="you@domain.com"
                            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 text-sm focus:outline-none focus:border-[#3A6B5C]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#1A2421]/80 mb-1">
                          Phone (Optional)
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#1A2421]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            placeholder="+91 98112 00000"
                            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 text-sm focus:outline-none focus:border-[#3A6B5C]"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1A2421]/80 mb-1">
                        Create Password
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#1A2421]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="Minimum 6 characters"
                          className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 text-sm focus:outline-none focus:border-[#3A6B5C]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A2421]/45 hover:text-[#1A2421]"
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1A2421]/80 mb-1.5">
                        Primary Sanctuary Intention
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {WELLNESS_GOALS.map((goal) => (
                          <button
                            key={goal}
                            type="button"
                            onClick={() => setWellnessGoal(goal)}
                            className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition cursor-pointer flex items-center justify-between ${
                              wellnessGoal === goal
                                ? 'bg-[#3A6B5C]/12 border-[#3A6B5C] text-[#1A2421] font-semibold'
                                : 'bg-[#FAF8F5] border-[#1A2421]/10 text-[#1A2421]/70 hover:border-[#1A2421]/25'
                            }`}
                          >
                            <span>{goal}</span>
                            {wellnessGoal === goal && <Check className="w-3.5 h-3.5 text-[#3A6B5C]" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3 rounded-xl bg-[#1A2421] hover:bg-[#2A3834] text-[#FAF8F5] text-xs font-semibold tracking-wide shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                    >
                      <KeyRound className="w-4 h-4 text-[#C87D55]" />
                      <span>
                        {isLoading ? 'Dispatching 6-Digit OTP...' : 'Continue & Send Verification OTP'}
                      </span>
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#1A2421]/65">Authentication Method:</span>
                      <div className="inline-flex rounded-lg bg-[#FAF8F5] p-0.5 border border-[#1A2421]/10 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setLoginMode('otp')}
                          className={`px-2.5 py-1 rounded-md font-medium transition ${
                            loginMode === 'otp' ? 'bg-[#3A6B5C] text-white' : 'text-[#1A2421]/65'
                          }`}
                        >
                          Passwordless OTP
                        </button>
                        <button
                          type="button"
                          onClick={() => setLoginMode('password')}
                          className={`px-2.5 py-1 rounded-md font-medium transition ${
                            loginMode === 'password'
                              ? 'bg-[#3A6B5C] text-white'
                              : 'text-[#1A2421]/65'
                          }`}
                        >
                          Password + 2FA
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1A2421]/80 mb-1">
                        Email Address or Mobile Number
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#1A2421]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={loginIdentifier}
                          onChange={(e) => setLoginIdentifier(e.target.value)}
                          placeholder="aarav@brainsoulnyou.com or +91 98112..."
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 text-sm focus:outline-none focus:border-[#3A6B5C]"
                        />
                      </div>
                    </div>

                    {loginMode === 'password' && (
                      <div>
                        <label className="block text-xs font-medium text-[#1A2421]/80 mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-[#1A2421]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 text-sm focus:outline-none focus:border-[#3A6B5C]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((s) => !s)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A2421]/45"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3 rounded-xl bg-[#1A2421] hover:bg-[#2A3834] text-[#FAF8F5] text-xs font-semibold tracking-wide shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                    >
                      <KeyRound className="w-4 h-4 text-[#C87D55]" />
                      <span>
                        {isLoading ? 'Sending 6-Digit Code...' : 'Request 6-Digit Verification OTP'}
                      </span>
                    </button>
                  </form>
                )}

                <div className="pt-2 border-t border-[#1A2421]/8 flex items-center justify-between text-[11px] text-[#1A2421]/55">
                  <span>End-to-end encrypted GraphQL session</span>
                  <button
                    type="button"
                    onClick={loginWithDemoAccount}
                    className="text-[#3A6B5C] font-semibold hover:underline cursor-pointer"
                  >
                    Skip with Demo Profile →
                  </button>
                </div>
              </div>
            ) : (
              /* 6-Digit OTP Verification View */
              <div className="max-w-md mx-auto w-full space-y-6">
                <button
                  type="button"
                  onClick={() => setPendingAuthChallenge(null)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#1A2421]/60 hover:text-[#1A2421] transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to {pendingAuthChallenge.flow === 'REGISTER' ? 'Registration' : 'Sign In'}
                </button>

                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#3A6B5C]/12 text-[#2E574B] text-[11px] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Step 2 of 2 • Identity Verification
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1A2421]">
                    Enter 6-Digit Verification Code
                  </h2>
                  <p className="text-xs text-[#1A2421]/65 leading-relaxed">
                    We dispatched a one-time security code to{' '}
                    <strong className="text-[#1A2421]">
                      {pendingAuthChallenge.candidateProfile.email}
                    </strong>
                    . Type, paste, or click Auto-Fill on the notification banner.
                  </p>
                </div>

                {otpError && (
                  <div className="px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                    {otpError}
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 sm:gap-3" onPaste={handleOtpPaste}>
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (inputRefs.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`OTP digit ${idx + 1}`}
                      className="w-11 h-13 sm:w-13 sm:h-15 text-center font-mono text-xl sm:text-2xl font-bold rounded-2xl bg-[#FAF8F5] border-2 border-[#1A2421]/15 focus:border-[#3A6B5C] focus:bg-white focus:outline-none transition"
                    />
                  ))}
                </div>

                <button
                  type="button"
                  disabled={isLoading || otpDigits.some((d) => !d)}
                  onClick={() => submitOtpCode(otpDigits.join(''))}
                  className="w-full py-3 rounded-xl bg-[#3A6B5C] hover:bg-[#2F584B] disabled:opacity-50 text-white text-xs font-semibold tracking-wide shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isLoading
                      ? 'Verifying GraphQL Token...'
                      : otpSuccess
                      ? 'Verified! Entering Sanctuary...'
                      : 'Verify & Enter Sanctuary'}
                  </span>
                </button>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-[#1A2421]/8">
                  <span className="text-[#1A2421]/60">Didn’t receive the dispatch?</span>
                  <button
                    type="button"
                    disabled={resendCooldown > 0}
                    onClick={handleResend}
                    className={`font-semibold ${
                      resendCooldown > 0
                        ? 'text-[#1A2421]/40 cursor-not-allowed'
                        : 'text-[#C87D55] hover:underline cursor-pointer'
                    }`}
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend 6-Digit Code'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center py-4 text-[11px] text-[#1A2421]/45">
        BrainsoulNYOU Wellness Platform • Apollo Normalized GraphQL Architecture
      </footer>
    </div>
  );
}

// ============================================================================
// 8. AI WELLNESS ASSISTANT CHATBOT ("NYOU GUIDE")
//    - Synced with Live GraphQL Readiness, Mood, Goal & Session History
//    - Gemini API Integration + Rich Bio-Rhythm Fallback
//    - Embedded Actionable Protocol Launch Cards
// ============================================================================

function NyouAssistantPanel({ isDrawer = false, onClose, onLaunchSession }) {
  const { dashboard, member, sessions, history, sendAssistantMessageMutation } = useGraphQL();

  const [messages, setMessages] = useState(() => [
    {
      id: 'msg-welcome',
      role: 'assistant',
      text: `Welcome to your AI Sanctuary Guide, ${dashboard.userName}. Your nervous system readiness is currently ${dashboard.readinessScore}% with a focus on ${member?.wellnessGoal || 'Mindful Focus'}. How would you like to calibrate your state today?`,
      recommendedSessionId: 'sess-101',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  const QUICK_PROMPTS = [
    'Build a 5-min evening wind-down',
    "I'm feeling overwhelmed right now",
    'Recommend a session for my mood',
    'Analyze my weekly bio-rhythm'
  ];

  const buildContextualFallbackReply = (prompt) => {
    const q = prompt.toLowerCase();
    const avgMinutes = Math.round(
      dashboard.weeklySeries.reduce((sum, d) => sum + d.minutes, 0) / dashboard.weeklySeries.length
    );

    if (q.includes('overwhelm') || q.includes('stress') || q.includes('anxious')) {
      return {
        text: `When sympathetic arousal spikes, extending your exhalation twice as long as your inhalation triggers immediate vagal braking. Given your ${dashboard.readinessScore}% readiness today, I recommend starting with our 4-7-8 Vagal Tone Reset to lower heart rate within 4 cycles.`,
        recommendedSessionId: 'sess-101'
      };
    }

    if (q.includes('sleep') || q.includes('evening') || q.includes('wind-down') || q.includes('night')) {
      return {
        text: `For an evening down-regulation ritual aligned with your ${member?.wellnessGoal || 'restorative'} focus, dim ambient blue light and transition into a 4-4-8 nocturnal cadence. Our Non-Sleep Deep Rest (NSDR) Sanctuary will guide your brainwaves smoothly toward delta recovery.`,
        recommendedSessionId: 'sess-104'
      };
    }

    if (q.includes('bio-rhythm') || q.includes('analyze') || q.includes('weekly') || q.includes('trend')) {
      return {
        text: `Looking at your 7-day GraphQL telemetry: you've logged ${dashboard.completedMinutesThisWeek} mindful minutes (averaging ${avgMinutes}m/day) and maintained a ${dashboard.streakDays}-day streak. Your readiness peaked at 91% on Sunday following a 28-minute restorative session. A brief midday cognitive reset today will keep your trajectory optimal.`,
        recommendedSessionId: 'sess-102'
      };
    }

    if (q.includes('focus') || q.includes('work') || q.includes('brain fog') || q.includes('mood')) {
      return {
        text: `With your current mood index at ${dashboard.currentMood}/10 and neural energy at ${dashboard.currentEnergy}%, pairing 4-4-4-4 box respiration with 40Hz Gamma entrainment will sharpen prefrontal clarity without jitteriness.`,
        recommendedSessionId: 'sess-102'
      };
    }

    return {
      text: `Based on your ${dashboard.readinessScore}% readiness score and "${member?.wellnessGoal || 'Mindful Focus'}" intention, a 5-minute Coherent Heart-Brain Resonance practice will synchronize your baroreflex and anchor your attention before your next commitment.`,
      recommendedSessionId: 'sess-105'
    };
  };

  const handleSendMessage = async (promptOverride) => {
    const rawText = (promptOverride ?? inputText).trim();
    if (!rawText || isGenerating) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: rawText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptOverride) setInputText('');
    setIsGenerating(true);

    let replyText = '';
    let matchedSessionId = null;
    let source = 'NYOU_BIO_ENGINE';

    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const systemPrompt = `You are NYOU Guide, the empathetic, neuroscience-informed AI wellness concierge for BrainsoulNYOU (brainsoulnyou.com).
Member Context:
- Name: ${dashboard.userName}
- Primary Goal: ${member?.wellnessGoal || 'Mindful Focus'}
- Current Readiness Score: ${dashboard.readinessScore}%
- Current Mood: ${dashboard.currentMood}/10, Energy: ${dashboard.currentEnergy}%, Stress: ${dashboard.currentStress}/10
- Active Streak: ${dashboard.streakDays} days, Weekly Minutes: ${dashboard.completedMinutesThisWeek}m
- Recent Completed Sessions: ${history.slice(0, 3).map((h) => h.sessionTitle).join(', ')}
Available Sessions (pick the single best matching session ID at the end as [SESSION:id]):
${sessions.map((s) => `${s.id}: ${s.title} (${s.pillar}, ${s.durationMinutes}m)`).join('\n')}
Keep your response warm, concise (2-3 sentences), grounded in autonomic nervous system science, and end with [SESSION:sess-XXX].`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: rawText }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      if (response.ok) {
        const data = await response.json();
        const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidateText) {
          const match = candidateText.match(/\[SESSION:(sess-\d+)\]/);
          matchedSessionId = match ? match[1] : 'sess-101';
          replyText = candidateText.replace(/\[SESSION:sess-\d+\]/g, '').trim();
          source = 'GEMINI_FLASH_API';
        }
      }
    } catch (_) {
      // Fallback handled seamlessly below
    }

    if (!replyText) {
      await new Promise((r) => setTimeout(r, 420));
      const fallback = buildContextualFallbackReply(rawText);
      replyText = fallback.text;
      matchedSessionId = fallback.recommendedSessionId;
    }

    sendAssistantMessageMutation({
      promptLength: rawText.length,
      recommendedSessionId: matchedSessionId,
      source
    });

    const assistantMsg = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: replyText,
      recommendedSessionId: matchedSessionId,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsGenerating(false);
  };

  return (
    <div
      className={`flex flex-col bg-white border border-[#1A2421]/10 overflow-hidden ${
        isDrawer
          ? 'h-full rounded-none sm:rounded-l-3xl shadow-2xl'
          : 'h-[calc(100vh-12rem)] min-h-[540px] rounded-3xl shadow-xs'
      }`}
    >
      <div className="px-5 py-4 bg-[#1A2421] text-[#FAF8F5] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[#3A6B5C] flex items-center justify-center text-white shadow-inner">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg font-medium leading-none">NYOU Guide</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#C87D55]/25 text-[#F2B896]">
                Bio-Context AI
              </span>
            </div>
            <p className="text-[11px] text-white/65 mt-1">
              Synced with Readiness ({dashboard.readinessScore}%) • Mood ({dashboard.currentMood}/10)
            </p>
          </div>
        </div>

        {isDrawer && onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition"
            aria-label="Close NYOU Guide"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#FAF8F5]/70">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const linkedSession = msg.recommendedSessionId
            ? sessions.find((s) => s.id === msg.recommendedSessionId)
            : null;

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                  isUser
                    ? 'bg-[#1A2421] text-[#FAF8F5] rounded-br-sm'
                    : 'bg-white text-[#1A2421] border border-[#1A2421]/10 rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>
                <div
                  className={`text-[10px] mt-1.5 flex items-center justify-end gap-1 ${
                    isUser ? 'text-white/50' : 'text-[#1A2421]/40'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {isUser && <CheckCheck className="w-3 h-3 text-[#74B39F]" />}
                </div>
              </div>

              {!isUser && linkedSession && (
                <div className="max-w-[88%] w-full rounded-2xl bg-white border border-[#3A6B5C]/30 p-3.5 shadow-xs flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#3A6B5C]">
                        Recommended Protocol
                      </span>
                      <span className="text-[10px] text-[#1A2421]/50">
                        • {linkedSession.durationMinutes} min
                      </span>
                    </div>
                    <div className="font-serif text-sm font-semibold text-[#1A2421] truncate mt-0.5">
                      {linkedSession.title}
                    </div>
                    <div className="text-[11px] text-[#1A2421]/60 truncate">
                      {linkedSession.cadence.label}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onLaunchSession(linkedSession);
                      if (isDrawer && onClose) onClose();
                    }}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#3A6B5C] hover:bg-[#2E574B] text-white text-xs font-semibold shadow-xs transition cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Start
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {isGenerating && (
          <div className="flex items-center gap-2 text-xs text-[#1A2421]/60 bg-white border border-[#1A2421]/10 rounded-2xl px-4 py-3 w-fit">
            <span className="w-2 h-2 rounded-full bg-[#3A6B5C] animate-bounce" />
            <span className="w-2 h-2 rounded-full bg-[#3A6B5C] animate-bounce [animation-delay:150ms]" />
            <span className="w-2 h-2 rounded-full bg-[#3A6B5C] animate-bounce [animation-delay:300ms]" />
            <span className="ml-1">Synthesizing bio-rhythm guidance...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="px-4 py-2.5 bg-white border-t border-[#1A2421]/8 flex items-center gap-1.5 overflow-x-auto">
        {QUICK_PROMPTS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => handleSendMessage(chip)}
            disabled={isGenerating}
            className="shrink-0 px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#3A6B5C]/12 text-[#1A2421]/80 hover:text-[#2B5246] border border-[#1A2421]/10 text-[11px] font-medium transition cursor-pointer"
          >
            {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3.5 bg-white border-t border-[#1A2421]/10 flex items-center gap-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask NYOU Guide about stress, sleep, or breathwork..."
          className="flex-1 rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 px-3.5 py-2.5 text-xs sm:text-sm text-[#1A2421] focus:outline-none focus:border-[#3A6B5C]"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isGenerating}
          className="p-2.5 rounded-xl bg-[#1A2421] hover:bg-[#3A6B5C] disabled:opacity-40 text-white transition cursor-pointer"
          aria-label="Send message to NYOU Guide"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// 9. MAIN SANCTUARY DASHBOARD (READINESS RING, CALIBRATION, BIO-RHYTHM, FEED)
// ============================================================================

function SanctuaryDashboard({ onLaunchSession }) {
  const { dashboard, member, sessions, executeQuery, logDailyCheckIn, cacheEpoch, cachePolicy } =
    useGraphQL();

  // Daily Check-In Calibration State (Mood, Energy, Stress, Sleep, Intention)
  const [moodInput, setMoodInput] = useState(dashboard.currentMood || 8);
  const [energyInput, setEnergyInput] = useState(dashboard.currentEnergy || 80);
  const [stressInput, setStressInput] = useState(dashboard.currentStress || 3);
  const [sleepInput, setSleepInput] = useState(dashboard.currentSleepQuality || 8);
  const [intentionInput, setIntentionInput] = useState(
    member?.wellnessGoal || 'Grounded clarity & calm execution'
  );
  const [checkInToast, setCheckInToast] = useState(false);

  // Personalized Protocol Feed Filters
  const [selectedPillar, setSelectedPillar] = useState('All');
  const [selectedIntention, setSelectedIntention] = useState('All');
  const [feedData, setFeedData] = useState(sessions.slice(0, 6));
  const [isLoadingFeed, setIsLoadingFeed] = useState(false);
  const [feedMeta, setFeedMeta] = useState({ fromCache: true, latencyMs: 6 });

  useEffect(() => {
    let active = true;
    async function fetchPersonalizedFeed() {
      setIsLoadingFeed(true);
      const res = await executeQuery(
        'GetPersonalizedContent',
        {
          pillar: selectedPillar,
          intention: selectedIntention,
          userReadiness: dashboard.readinessScore
        },
        () => {
          return sessions.filter((item) => {
            const pillarMatch = selectedPillar === 'All' || item.pillar === selectedPillar;
            const intentionMatch =
              selectedIntention === 'All' || item.tags.includes(selectedIntention);
            return pillarMatch && intentionMatch;
          });
        }
      );
      if (active) {
        setFeedData(res.data);
        setFeedMeta({ fromCache: res.fromCache, latencyMs: res.latencyMs });
        setIsLoadingFeed(false);
      }
    }
    fetchPersonalizedFeed();
    return () => {
      active = false;
    };
  }, [
    selectedPillar,
    selectedIntention,
    cacheEpoch,
    cachePolicy,
    executeQuery,
    sessions,
    dashboard.readinessScore
  ]);

  const handleCheckInSubmit = async (e) => {
    e.preventDefault();
    await logDailyCheckIn({
      mood: moodInput,
      energy: energyInput,
      stress: stressInput,
      sleepQuality: sleepInput,
      intention: intentionInput
    });
    setCheckInToast(true);
    setTimeout(() => setCheckInToast(false), 3200);
  };

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (dashboard.readinessScore / 100) * circumference;

  return (
    <div className="space-y-8">
      {/* Editorial Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1A2421] text-[#FAF8F5] p-6 sm:p-8 lg:p-10 shadow-xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#3A6B5C]/30 blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-24 w-72 h-72 rounded-full bg-[#C87D55]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-[#D5E6DF]">
              <Sun className="w-3.5 h-3.5 text-[#C87D55]" />
              <span>
                Tuesday, Dec 15 • Focus: <strong>{member?.wellnessGoal || 'Mindful Focus'}</strong>
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] font-normal tracking-tight">
              Welcome back to your sanctuary,{' '}
              <span className="italic text-[#E4B093]">{dashboard.userName}</span>.
            </h1>

            <p className="text-sm sm:text-base text-[#FAF8F5]/75 max-w-xl leading-relaxed">
              Your nervous system readiness is trending{' '}
              <strong className="text-white">+6% above baseline</strong>. An 8-minute vagal breathwork reset is primed to sustain your afternoon cognitive flow.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onLaunchSession(sessions[0])}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#C87D55] hover:bg-[#D68960] text-white font-medium text-sm shadow-lg transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Recommended Protocol (8m)
              </button>
              <div className="flex items-center gap-4 px-4 py-2.5 rounded-full bg-white/8 border border-white/10 text-xs">
                <span className="flex items-center gap-1.5 text-[#F2B896]">
                  <Flame className="w-4 h-4" />
                  <strong>{dashboard.streakDays}-Day</strong> Streak
                </span>
                <span className="text-white/25">|</span>
                <span className="text-white/80">
                  <strong>{dashboard.completedMinutesThisWeek}</strong> /{' '}
                  {dashboard.weeklyGoalMinutes}m Weekly Goal
                </span>
              </div>
            </div>
          </div>

          {/* Readiness Ring */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <div className="w-full sm:w-auto flex items-center gap-6 p-5 sm:p-6 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/12">
              <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="9"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="#C87D55"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-serif text-3xl font-semibold text-white">
                    {dashboard.readinessScore}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-white/60">
                    Readiness
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="text-white/60 uppercase tracking-wider text-[10px] font-semibold">
                  Biometric Synthesis
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/75">Mood / Stress</span>
                  <span className="font-semibold text-[#9CE0CA]">
                    {dashboard.currentMood}/10 • {dashboard.currentStress}/10
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/75">Neural Energy</span>
                  <span className="font-semibold text-white">{dashboard.currentEnergy}%</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/75">Sleep Architecture</span>
                  <span className="font-semibold text-[#E4B093]">
                    {dashboard.currentSleepQuality}/10 Optimal
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Check-In Calibration + Bio-Rhythm Chart */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#1A2421]/10 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3A6B5C]">
                Daily Calibration
              </span>
              <span className="text-[11px] font-mono text-[#1A2421]/45">
                mutation: LogDailyCheckIn
              </span>
            </div>
            <h2 className="font-serif text-2xl text-[#1A2421]">
              How is your nervous system arriving?
            </h2>
            <p className="text-xs text-[#1A2421]/65 mt-1">
              Calibrate mood, stress, sleep, and energy to update your readiness score optimistically.
            </p>

            <form onSubmit={handleCheckInSubmit} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-[#1A2421]/80">Mood Calm</span>
                    <span className="text-[#3A6B5C] font-semibold">{moodInput}/10</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={moodInput}
                    onChange={(e) => setMoodInput(Number(e.target.value))}
                    className="w-full accent-[#3A6B5C] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-[#1A2421]/80">Stress Load</span>
                    <span className="text-[#C87D55] font-semibold">{stressInput}/10</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={stressInput}
                    onChange={(e) => setStressInput(Number(e.target.value))}
                    className="w-full accent-[#C87D55] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-[#1A2421]/80">Sleep Quality</span>
                    <span className="text-[#3A6B5C] font-semibold">{sleepInput}/10</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={sleepInput}
                    onChange={(e) => setSleepInput(Number(e.target.value))}
                    className="w-full accent-[#3A6B5C] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-[#1A2421]/80">Energy Reserve</span>
                    <span className="text-[#C87D55] font-semibold">{energyInput}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={energyInput}
                    onChange={(e) => setEnergyInput(Number(e.target.value))}
                    className="w-full accent-[#C87D55] cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1A2421]/80 mb-1">
                  Primary Intention
                </label>
                <input
                  type="text"
                  value={intentionInput}
                  onChange={(e) => setIntentionInput(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF8F5] border border-[#1A2421]/12 px-3.5 py-2 text-xs text-[#1A2421] focus:outline-none focus:border-[#3A6B5C]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#1A2421] hover:bg-[#2A3834] text-[#FAF8F5] text-xs font-semibold tracking-wide transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C87D55]" />
                {dashboard.checkInCompletedToday
                  ? 'Recalibrate Check-In'
                  : 'Log Check-In (Optimistic)'}
              </button>
            </form>
          </div>

          {checkInToast && (
            <div className="mt-3 px-3.5 py-2 rounded-xl bg-[#3A6B5C]/12 border border-[#3A6B5C]/25 text-[#274B40] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Optimistic mutation committed — Readiness score & chart updated.</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#1A2421]/10 p-6 shadow-xs flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C87D55]">
                7-Day Telemetry
              </span>
              <h2 className="font-serif text-2xl text-[#1A2421]">
                Bio-Rhythm & Practice Consistency
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs bg-[#FAF8F5] px-3 py-1.5 rounded-full border border-[#1A2421]/8">
              <TrendingUp className="w-3.5 h-3.5 text-[#3A6B5C]" />
              <span className="text-[#1A2421]/75">
                Avg Readiness: <strong className="text-[#1A2421]">84%</strong>
              </span>
            </div>
          </div>

          <BioRhythmChart series={dashboard.weeklySeries} />
        </div>
      </section>

      {/* Curated Personalized Protocol Feed */}
      <section className="space-y-5">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1A2421]">
                Curated For Your State
              </h2>
              <span
                className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                  feedMeta.fromCache
                    ? 'bg-[#3A6B5C]/10 text-[#2E574B] border-[#3A6B5C]/25'
                    : 'bg-sky-500/10 text-sky-800 border-sky-500/25'
                }`}
              >
                {feedMeta.fromCache
                  ? `Cache Hit • ${feedMeta.latencyMs}ms`
                  : `GraphQL Network • ${feedMeta.latencyMs}ms`}
              </span>
            </div>
            <p className="text-sm text-[#1A2421]/65 mt-1">
              Filtered by category & intention via{' '}
              <code className="text-xs bg-[#1A2421]/6 px-1.5 py-0.5 rounded">
                GetPersonalizedContent
              </code>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-2xl border border-[#1A2421]/10">
              {['All', 'Breathwork', 'Cognitive Focus', 'Somatic Yoga', 'Deep Sleep'].map((pillar) => (
                <button
                  key={pillar}
                  onClick={() => setSelectedPillar(pillar)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                    selectedPillar === pillar
                      ? 'bg-[#1A2421] text-[#FAF8F5]'
                      : 'text-[#1A2421]/70 hover:text-[#1A2421] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {pillar}
                </button>
              ))}
            </div>

            {/* Intention Filter */}
            <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-2xl border border-[#1A2421]/10">
              {['All', 'Stress Relief', 'Deep Sleep', 'Mindful Focus', 'Emotional Balance'].map(
                (intent) => (
                  <button
                    key={intent}
                    onClick={() => setSelectedIntention(intent)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                      selectedIntention === intent
                        ? 'bg-[#3A6B5C] text-white'
                        : 'text-[#1A2421]/70 hover:text-[#1A2421]'
                    }`}
                  >
                    {intent}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {isLoadingFeed ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-3xl bg-white border border-[#1A2421]/8 p-6 space-y-4 animate-pulse"
              >
                <div className="flex justify-between">
                  <div className="h-6 w-28 bg-[#1A2421]/10 rounded-full" />
                  <div className="h-6 w-14 bg-[#1A2421]/10 rounded-full" />
                </div>
                <div className="h-7 w-4/5 bg-[#1A2421]/10 rounded-lg" />
                <div className="h-4 w-full bg-[#1A2421]/8 rounded" />
                <div className="h-4 w-2/3 bg-[#1A2421]/8 rounded" />
                <div className="pt-4 flex justify-between items-center">
                  <div className="h-4 w-24 bg-[#1A2421]/10 rounded" />
                  <div className="h-9 w-24 bg-[#1A2421]/12 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : feedData.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#1A2421]/10 p-12 text-center space-y-3">
            <p className="font-serif text-xl text-[#1A2421]">
              No protocols match this exact category & intention combination.
            </p>
            <button
              onClick={() => {
                setSelectedPillar('All');
                setSelectedIntention('All');
              }}
              className="px-4 py-2 rounded-full bg-[#1A2421] text-white text-xs font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {feedData.map((session) => (
              <article
                key={session.id}
                onClick={() => onLaunchSession(session)}
                className="group rounded-3xl bg-white border border-[#1A2421]/10 hover:border-[#3A6B5C]/45 p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <PillarBadge pillar={session.pillar} />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3A6B5C] bg-[#3A6B5C]/10 px-2.5 py-1 rounded-full">
                      {session.matchScore}% Match
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#1A2421] group-hover:text-[#3A6B5C] transition-colors leading-snug">
                      {session.title}
                    </h3>
                    <p className="text-xs text-[#1A2421]/65 mt-1.5 line-clamp-2 leading-relaxed">
                      {session.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {session.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-0.5 rounded-md bg-[#FAF8F5] text-[#1A2421]/70 border border-[#1A2421]/8"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-[#1A2421]/8 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-[#1A2421]/65">
                    <span className="inline-flex items-center gap-1 font-medium text-[#1A2421]">
                      <Clock className="w-3.5 h-3.5 text-[#C87D55]" />
                      {session.durationMinutes} min
                    </span>
                    <span>•</span>
                    <span>{session.intensity}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] group-hover:bg-[#1A2421] text-[#1A2421] group-hover:text-white text-xs font-semibold border border-[#1A2421]/12 transition-colors">
                    <Play className="w-3 h-3 fill-current" />
                    Begin
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// 10. EXPLORE PROTOCOLS LIBRARY VIEW
// ============================================================================

function ExploreLibraryView({ onLaunchSession }) {
  const { sessions } = useGraphQL();
  const [searchQuery, setSearchQuery] = useState('');
  const [pillarFilter, setPillarFilter] = useState('All');

  const filtered = useMemo(() => {
    return sessions.filter((s) => {
      const matchesPillar = pillarFilter === 'All' || s.pillar === pillarFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.guide.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q));
      return matchesPillar && matchesSearch;
    });
  }, [sessions, searchQuery, pillarFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#3A6B5C]">
            Evidence-Based Modalities
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1A2421] mt-1">
            Sanctuary Protocol Library
          </h1>
          <p className="text-sm text-[#1A2421]/65 mt-1">
            Explore all {sessions.length} neuro-acoustic, breathwork, and somatic guided sessions.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#1A2421]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search protocols, guides, tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#1A2421]/12 text-sm text-[#1A2421] focus:outline-none focus:border-[#3A6B5C]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', 'Breathwork', 'Cognitive Focus', 'Somatic Yoga', 'Deep Sleep'].map((pillar) => (
          <button
            key={pillar}
            onClick={() => setPillarFilter(pillar)}
            className={`px-4 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${
              pillarFilter === pillar
                ? 'bg-[#1A2421] text-white border-[#1A2421]'
                : 'bg-white text-[#1A2421]/75 border-[#1A2421]/12 hover:border-[#1A2421]/30'
            }`}
          >
            {pillar}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((session) => (
          <div
            key={session.id}
            onClick={() => onLaunchSession(session)}
            className="group rounded-3xl bg-white border border-[#1A2421]/10 hover:border-[#3A6B5C]/45 p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition cursor-pointer"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <PillarBadge pillar={session.pillar} />
                <span className="text-xs font-mono text-[#1A2421]/55">{session.cadence.label}</span>
              </div>
              <h2 className="font-serif text-2xl text-[#1A2421] group-hover:text-[#3A6B5C] transition-colors">
                {session.title}
              </h2>
              <p className="text-xs text-[#1A2421]/70 leading-relaxed">{session.description}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#1A2421]/8">
              <div className="text-xs text-[#1A2421]/65">
                Guide: <strong className="text-[#1A2421]">{session.guide}</strong> •{' '}
                <span>{session.durationMinutes} min</span>
              </div>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A2421] text-white text-xs font-medium group-hover:bg-[#3A6B5C] transition">
                <Play className="w-3.5 h-3.5 fill-current" />
                Enter Studio
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 11. JOURNEY LOG & INLINE OPTIMISTIC REFLECTION EDITOR
// ============================================================================

function JourneyLogView() {
  const { history, dashboard, updateSessionNote } = useGraphQL();
  const [searchTerm, setSearchTerm] = useState('');
  const [pillarFilter, setPillarFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [draftNote, setDraftNote] = useState('');

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const matchesPillar = pillarFilter === 'All' || item.pillar === pillarFilter;
      const q = searchTerm.toLowerCase();
      const matchesQuery =
        !q ||
        item.sessionTitle.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q);
      return matchesPillar && matchesQuery;
    });
  }, [history, searchTerm, pillarFilter]);

  const totalMinutesLogged = useMemo(
    () => history.reduce((sum, item) => sum + item.durationMinutes, 0),
    [history]
  );

  const avgMoodLift = useMemo(() => {
    if (!history.length) return '+0.0';
    const sumDelta = history.reduce((acc, item) => acc + (item.moodAfter - item.moodBefore), 0);
    return `+${(sumDelta / history.length).toFixed(1)}`;
  }, [history]);

  const startEditing = (log) => {
    setEditingId(log.id);
    setDraftNote(log.notes);
  };

  const saveEdit = async (logId) => {
    await updateSessionNote(logId, draftNote);
    setEditingId(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#C87D55]">
          Longitudinal Practice Ledger
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1A2421] mt-1">
          Journey Log & Somatic Telemetry
        </h1>
        <p className="text-sm text-[#1A2421]/65 mt-1">
          Every completed session commits a normalized{' '}
          <code className="text-xs bg-[#1A2421]/6 px-1.5 py-0.5 rounded">SessionLog</code> node with mood delta tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white border border-[#1A2421]/10 p-5 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-[#C87D55]/15 text-[#C87D55]">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#1A2421]/60">Active Consistency Streak</div>
            <div className="font-serif text-2xl font-semibold text-[#1A2421]">
              {dashboard.streakDays} Consecutive Days
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#1A2421]/10 p-5 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-[#3A6B5C]/15 text-[#3A6B5C]">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#1A2421]/60">Cumulative Sanctuary Time</div>
            <div className="font-serif text-2xl font-semibold text-[#1A2421]">
              {totalMinutesLogged} Mindful Minutes
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#1A2421]/10 p-5 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-[#2E3B4E]/12 text-[#2E3B4E]">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#1A2421]/60">Mean Post-Session Mood Lift</div>
            <div className="font-serif text-2xl font-semibold text-[#3A6B5C]">
              {avgMoodLift} Points
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#1A2421]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter reflections or session titles..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#1A2421]/12 text-sm text-[#1A2421] focus:outline-none focus:border-[#3A6B5C]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['All', 'Breathwork', 'Cognitive Focus', 'Somatic Yoga', 'Deep Sleep'].map((p) => (
            <button
              key={p}
              onClick={() => setPillarFilter(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                pillarFilter === p
                  ? 'bg-[#1A2421] text-white border-[#1A2421]'
                  : 'bg-white text-[#1A2421]/70 border-[#1A2421]/10'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredHistory.map((log) => {
          const delta = log.moodAfter - log.moodBefore;
          const isEditing = editingId === log.id;
          const formattedDate = new Date(log.completedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          });

          return (
            <div
              key={log.id}
              className="rounded-3xl bg-white border border-[#1A2421]/10 p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <PillarBadge pillar={log.pillar} />
                    <span className="text-xs text-[#1A2421]/55">{formattedDate}</span>
                    <span className="text-xs font-medium text-[#1A2421]/75">
                      • {log.durationMinutes} min
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-[#1A2421]">{log.sessionTitle}</h3>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#1A2421]/10 text-xs">
                  <span className="text-[#1A2421]/60">State Shift:</span>
                  <span className="font-mono font-medium text-[#1A2421]">
                    {log.moodBefore} → {log.moodAfter}
                  </span>
                  <span
                    className={`font-semibold px-1.5 py-0.5 rounded ${
                      delta >= 0
                        ? 'bg-[#3A6B5C]/15 text-[#2C5448]'
                        : 'bg-amber-500/15 text-amber-800'
                    }`}
                  >
                    {delta >= 0 ? `+${delta}` : delta}
                  </span>
                </div>
              </div>

              <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#1A2421]/8">
                {isEditing ? (
                  <div className="space-y-2.5">
                    <textarea
                      rows={2}
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#3A6B5C] p-2.5 text-xs text-[#1A2421] focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1 rounded-lg text-xs text-[#1A2421]/65 hover:bg-[#1A2421]/5"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => saveEdit(log.id)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#3A6B5C] text-white text-xs font-medium"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save Optimistically
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs sm:text-sm text-[#1A2421]/80 italic leading-relaxed">
                      “{log.notes}”
                    </p>
                    <button
                      onClick={() => startEditing(log)}
                      className="shrink-0 inline-flex items-center gap-1 text-xs text-[#3A6B5C] hover:underline font-medium"
                      title="Edit reflection note"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 12. ROOT SHELL & NAVIGATION ARCHITECTURE
// ============================================================================

function BrainsoulShell() {
  const { member, signOutMember, operationLogs, dashboard } = useGraphQL();
  const [activeRoute, setActiveRoute] = useState('sanctuary'); // 'sanctuary' | 'library' | 'journey' | 'guide'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeStudioSession, setActiveStudioSession] = useState(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [assistantDrawerOpen, setAssistantDrawerOpen] = useState(false);
  const [completionBanner, setCompletionBanner] = useState(null);

  if (!member) {
    return <AuthSanctuaryGate />;
  }

  const navItems = [
    { id: 'sanctuary', label: "Today's Sanctuary", icon: Compass },
    { id: 'library', label: 'Protocol Library', icon: BookOpen },
    { id: 'journey', label: 'Journey & Telemetry', icon: Activity },
    { id: 'guide', label: 'AI Sanctuary Guide', icon: Bot }
  ];

  const latestOp = operationLogs[0];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A2421] flex flex-col lg:flex-row selection:bg-[#3A6B5C] selection:text-white">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col justify-between bg-[#F3EFEA] border-r border-[#1A2421]/10 transition-all duration-300 shrink-0 ${
          sidebarCollapsed ? 'w-20' : 'w-68'
        }`}
      >
        <div className="p-5 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-2xl bg-[#1A2421] text-[#FAF8F5] flex items-center justify-center shrink-0 shadow-xs">
                <Sparkles className="w-5 h-5 text-[#C87D55]" />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <div className="font-serif text-xl font-semibold tracking-tight leading-none">
                    Brainsoul<span className="text-[#3A6B5C]">NYOU</span>
                  </div>
                  <div className="text-[10px] tracking-[0.18em] uppercase text-[#1A2421]/50 mt-1">
                    brainsoulnyou.com
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={() => setSidebarCollapsed((c) => !c)}
              className="p-1.5 rounded-lg hover:bg-[#1A2421]/8 text-[#1A2421]/60"
              aria-label="Toggle sidebar width"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>

          <nav className="space-y-1.5" aria-label="Main Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveRoute(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#1A2421] text-[#FAF8F5] shadow-xs'
                      : 'text-[#1A2421]/70 hover:bg-[#1A2421]/6 hover:text-[#1A2421]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#C87D55]' : ''}`} />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Authenticated Member Profile & Sign Out */}
        <div className="p-5">
          {!sidebarCollapsed ? (
            <div className="p-4 rounded-2xl bg-white border border-[#1A2421]/10 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#3A6B5C] text-white font-serif font-semibold text-xs flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[#1A2421] truncate">{member.name}</div>
                  <div className="text-[10px] text-[#3A6B5C] font-medium truncate">
                    Goal: {member.wellnessGoal}
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-[#1A2421]/8 flex items-center justify-between text-[11px] font-medium text-[#1A2421]/65">
                <span>{dashboard.streakDays}d Streak</span>
                <button
                  onClick={signOutMember}
                  className="inline-flex items-center gap-1 text-[#C87D55] hover:underline font-semibold cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div
                title={member.name}
                className="w-10 h-10 rounded-full bg-[#3A6B5C] text-white flex items-center justify-center font-serif font-bold text-xs"
              >
                {member.initials}
              </div>
              <button
                onClick={signOutMember}
                title="Sign Out"
                className="p-2 rounded-xl hover:bg-[#1A2421]/8 text-[#C87D55]"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        {/* Sticky Glassmorphic Header */}
        <header className="sticky top-0 z-30 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#1A2421]/8 px-4 sm:px-8 py-3.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Mobile Brand */}
            <div className="flex items-center gap-2.5 lg:hidden">
              <div className="w-8 h-8 rounded-xl bg-[#1A2421] text-[#FAF8F5] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#C87D55]" />
              </div>
              <span className="font-serif text-lg font-semibold">
                Brainsoul<span className="text-[#3A6B5C]">NYOU</span>
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-2 text-xs text-[#1A2421]/55">
              <span>Sanctuary</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#1A2421] font-medium capitalize">{activeRoute}</span>
            </div>

            {/* Action Pills: NYOU Guide, GraphQL Inspector & Sign Out */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setAssistantDrawerOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3A6B5C]/12 hover:bg-[#3A6B5C]/20 text-[#264A3F] border border-[#3A6B5C]/25 text-xs font-semibold transition cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5 text-[#3A6B5C]" />
                <span className="hidden sm:inline">NYOU Guide</span>
              </button>

              <button
                onClick={() => setInspectorOpen(true)}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1A2421] hover:bg-[#283632] text-[#FAF8F5] text-xs font-medium shadow-xs transition cursor-pointer"
                title="Open GraphQL Network & Normalized Cache Inspector"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#74B39F] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#74B39F]" />
                </span>
                <span className="font-mono text-[11px]">GraphQL Inspector</span>
                {latestOp && (
                  <span className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/12 text-[#E4B093]">
                    {latestOp.name} ({latestOp.latencyMs}ms)
                  </span>
                )}
              </button>

              <button
                onClick={signOutMember}
                className="lg:hidden p-2 rounded-full bg-white border border-[#1A2421]/10 text-[#1A2421]/70"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Session Completed Toast */}
        {completionBanner && (
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 pt-4">
            <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#3A6B5C] text-white text-xs sm:text-sm shadow-md">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#B4F0DC] shrink-0" />
                <span>
                  Completed <strong>{completionBanner}</strong> — Journey Log & Streak updated via GraphQL mutation.
                </span>
              </div>
              <button
                onClick={() => setCompletionBanner(null)}
                className="p-1 hover:bg-white/15 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Active Page View */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {activeRoute === 'sanctuary' && (
            <SanctuaryDashboard onLaunchSession={(sess) => setActiveStudioSession(sess)} />
          )}
          {activeRoute === 'library' && (
            <ExploreLibraryView onLaunchSession={(sess) => setActiveStudioSession(sess)} />
          )}
          {activeRoute === 'journey' && <JourneyLogView />}
          {activeRoute === 'guide' && (
            <div className="max-w-3xl mx-auto">
              <NyouAssistantPanel
                isDrawer={false}
                onLaunchSession={(sess) => setActiveStudioSession(sess)}
              />
            </div>
          )}
        </main>
      </div>

      {/* Floating NYOU Guide Launcher */}
      {activeRoute !== 'guide' && (
        <button
          onClick={() => setAssistantDrawerOpen(true)}
          className="fixed bottom-20 lg:bottom-6 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1A2421] hover:bg-[#3A6B5C] text-[#FAF8F5] text-xs font-semibold shadow-xl border border-white/15 transition-all cursor-pointer"
          aria-label="Open NYOU AI Wellness Assistant"
        >
          <Bot className="w-4 h-4 text-[#C87D55]" />
          <span>Ask NYOU Guide</span>
        </button>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#1A2421]/10 flex items-center justify-around py-2 px-2"
        aria-label="Mobile Navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveRoute(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-medium transition ${
                isActive ? 'text-[#3A6B5C] font-semibold' : 'text-[#1A2421]/60'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>

      {/* Slide-Over AI Sanctuary Guide Drawer */}
      {assistantDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#1A2421]/40 backdrop-blur-xs">
          <div className="w-full max-w-md h-full">
            <NyouAssistantPanel
              isDrawer={true}
              onClose={() => setAssistantDrawerOpen(false)}
              onLaunchSession={(sess) => setActiveStudioSession(sess)}
            />
          </div>
        </div>
      )}

      {/* Immersive Session Studio Modal */}
      {activeStudioSession && (
        <SessionStudioModal
          session={activeStudioSession}
          onClose={() => setActiveStudioSession(null)}
          onSessionCompleted={(title) => setCompletionBanner(title)}
        />
      )}

      {/* GraphQL DevTools Slide-Over Drawer */}
      <GraphQLInspectorDrawer isOpen={inspectorOpen} onClose={() => setInspectorOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <GraphQLProvider>
      <BrainsoulShell />
    </GraphQLProvider>
  );
}