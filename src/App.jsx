import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Flame,
  Calendar,
  Clock,
  Heart,
  User,
  LogIn,
  LogOut,
  CheckCircle2,
  Plus,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Users,
  ArrowRight,
  Menu,
  X,
  Play,
  Pause,
  RotateCcw,
  HandHeart,
  Globe,
  Award,
  Filter,
  Loader2,
  AlertCircle
} from 'lucide-react';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://aglbdcljgtenqkgvvfew.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_nR1LQqu0Zymal1PowJmqoQ_bloy6cLH';
const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    flowType: 'pkce',
    detectSessionInUrl: true,
    persistSession: true
  }
});

const DAYS_DE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

function getCurrentWeekDates() {
  const now = new Date();
  const day = now.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() + diffToMonday);

  return DAYS_DE.map((name, index) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + index);
    d.setHours(0, 0, 0, 0);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const dayNum = String(d.getDate()).padStart(2, '0');
    const iso = `${year}-${month}-${dayNum}`;
    const formatted = d.toLocaleDateString('de-AT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });

    return {
      index,
      name,
      shortName: name.slice(0, 2),
      iso,
      formatted,
      date: new Date(d),
      isToday: d.toDateString() === now.toDateString()
    };
  });
}

function CrossEqualsHeart({ className = 'h-6 w-auto' }) {
  return (
    <svg
      viewBox="0 0 132 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kreuz gleich Herz"
    >
      {/* Kreuz */}
      <path
        d="M18 5V31M9 13H27"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {/* Gleichheitszeichen */}
      <path
        d="M46 14.5H62M46 21.5H62"
        stroke="#64748B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Herz in Blutrot */}
      <path
        d="M96 29.5C96 29.5 80 19.8 80 12.2C80 8.3 83.1 5.5 86.8 5.5C89.5 5.5 92.1 6.9 93.6 9.2L96 12.8L98.4 9.2C99.9 6.9 102.5 5.5 105.2 5.5C108.9 5.5 112 8.3 112 12.2C112 19.8 96 29.5 96 29.5Z"
        fill="#B91C1C"
        stroke="#991B1B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PRAYER_GUIDE = [
  {
    title: '1. Anbetung & Dank (10 Min.)',
    verse: 'Suchet zuerst das Reich Gottes und seine Gerechtigkeit (frei nach Matthäus 6,33)',
    points: [
      'Danke Gott für seine Treue und Gnade über Österreich.',
      'Richte deinen Fokus auf Gottes Größe, bevor du Anliegen vor ihn bringst.'
    ]
  },
  {
    title: '2. Buße & Demut (10 Min.)',
    verse: 'Wenn mein Volk sich demütigt und betet, will ich ihr Land heilen (frei nach 2. Chronik 7,14)',
    points: [
      'Bitte um Vergebung für Gleichgültigkeit, Stolz und Spaltung.',
      'Bete um ein offenes und weiches Herz in der Gesellschaft.'
    ]
  },
  {
    title: '3. Fürbitte für Erweckung in Österreich (25 Min.)',
    verse: 'Bittet den Herrn der Ernte, dass er Arbeiter in seine Ernte aussende (frei nach Matthäus 9,38)',
    points: [
      'Bete für eine tiefe Sehnsucht nach Gott unter den Menschen in Österreich.',
      'Bete für Mut und Vollmacht, das Evangelium im Alltag zu teilen.',
      'Bete für Familien, Ehen, Kinder und die junge Generation.'
    ]
  },
  {
    title: '4. Proklamation & Segen (15 Min.)',
    verse: 'Der Herr segne dich und behüte dich und lasse sein Angesicht über dir leuchten (frei nach 4. Mose 6,24-26)',
    points: [
      'Sprich Frieden, Wahrheit und geistliches Leben über dein Bundesland aus.',
      'Segne die Beter, die in der nächsten Stunde übernehmen.'
    ]
  }
];

export function App() {
  const [activeTab, setActiveTab] = useState('vision');
  const [legalModal, setLegalModal] = useState(null); // 'imprint' | 'privacy' | null
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  const weekDays = useMemo(() => getCurrentWeekDates(), []);
  const currentHour = new Date().getHours();
  const todayObj = weekDays.find((d) => d.isToday) || weekDays[0];

  // Auth user state from Supabase
  const [authUser, setAuthUser] = useState(null);

  // Live data states from Supabase
  const [slots, setSlots] = useState({});
  const [requests, setRequests] = useState([]);
  const [userTimerSessions, setUserTimerSessions] = useState(0);

  // Chain UI states
  const [selectedDayIso, setSelectedDayIso] = useState(todayObj.iso);
  const [chainViewMode, setChainViewMode] = useState('day');
  const [onlyOpenSlots, setOnlyOpenSlots] = useState(false);
  const [guestModalSlot, setGuestModalSlot] = useState(null);
  const [guestName, setGuestName] = useState('');
  const [guestCity, setGuestCity] = useState('Wien');
  const [submittingSlot, setSubmittingSlot] = useState(false);

  // Requests UI states
  const [requestFilter, setRequestFilter] = useState('Alle');
  const [newReqTitle, setNewReqTitle] = useState('');
  const [newReqCategory, setNewReqCategory] = useState('Erweckung & Land');
  const [newReqDesc, setNewReqDesc] = useState('');
  const [newReqAnon, setNewReqAnon] = useState(false);
  const [submittingReq, setSubmittingReq] = useState(false);

  // Donations UI states
  const [donationType, setDonationType] = useState('monthly');
  const [donationAmount, setDonationAmount] = useState(25);
  const [customAmount, setCustomAmount] = useState('');
  const [donationSubmitted, setDonationSubmitted] = useState(false);

  // Auth form states
  const [authMode, setAuthMode] = useState('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authCity, setAuthCity] = useState('Wien');
  const [authLoading, setAuthLoading] = useState(false);
  const [authNotice, setAuthNotice] = useState(null);

  // Timer states (60 min = 3600 sec)
  const [secondsLeft, setSecondsLeft] = useState(3600);
  const [timerRunning, setTimerRunning] = useState(false);

  const showToast = useCallback((type, text) => {
    setFeedbackMsg({ type, text });
    setTimeout(() => setFeedbackMsg(null), 5000);
  }, []);

  const isSlotPast = useCallback(
    (dayIso, hour) => {
      const dayObj = weekDays.find((d) => d.iso === dayIso);
      if (!dayObj || !dayObj.date) return false;
      const slotEnd = new Date(dayObj.date);
      slotEnd.setHours(hour, 59, 59, 999);
      return slotEnd < new Date();
    },
    [weekDays]
  );

  // Load all data from Supabase
  const fetchAllData = useCallback(async () => {
    if (!supabase) {
      setLoadingData(false);
      return;
    }

    try {
      const firstDayIso = weekDays[0].iso;
      const lastDayIso = weekDays[6].iso;

      const [slotsRes, reqRes] = await Promise.all([
        supabase
          .from('prayer_slots')
          .select('*')
          .gte('day_iso', firstDayIso)
          .lte('day_iso', lastDayIso),
        supabase
          .from('prayer_requests')
          .select('*')
          .order('created_at', { ascending: false })
      ]);

      if (!slotsRes.error && slotsRes.data) {
        const mapped = {};
        slotsRes.data.forEach((row) => {
          mapped[row.slot_key] = {
            id: row.id,
            name: row.user_name,
            city: row.city || 'Österreich',
            userId: row.user_id
          };
        });
        setSlots(mapped);
      }

      if (!reqRes.error && reqRes.data) {
        setRequests(
          reqRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            author: r.author,
            description: r.description,
            supporters: Array.isArray(r.supporters) ? r.supporters : [],
            date: new Date(r.created_at).toLocaleDateString('de-AT', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric'
            })
          }))
        );
      }
    } catch {
      // ignore network error silently
    } finally {
      setLoadingData(false);
    }
  }, [weekDays]);

  const fetchUserSessions = useCallback(async (userId) => {
    if (!supabase || !userId) {
      setUserTimerSessions(0);
      return;
    }
    const { count, error } = await supabase
      .from('prayer_sessions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);
    if (!error && typeof count === 'number') {
      setUserTimerSessions(count);
    }
  }, []);

  // Auth listener & initial load
  useEffect(() => {
    if (!supabase) {
      setLoadingData(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      const u = session?.user ?? null;
      setAuthUser(u);
      if (u) fetchUserSessions(u.id);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setAuthUser(u);
      if (u) {
        fetchUserSessions(u.id);
      } else {
        setUserTimerSessions(0);
      }
    });

    fetchAllData();

    // Realtime updates for slots and requests
    const channel = supabase
      .channel('prayer-revival-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'prayer_slots' },
        () => fetchAllData()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'prayer_requests' },
        () => fetchAllData()
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
      supabase.removeChannel(channel);
    };
  }, [fetchAllData, fetchUserSessions]);

  // Derived user profile info
  const userProfile = useMemo(() => {
    if (!authUser) return null;
    const meta = authUser.user_metadata || {};
    const fallbackName = authUser.email ? authUser.email.split('@')[0] : 'Beter';
    return {
      id: authUser.id,
      email: authUser.email,
      name: meta.full_name || meta.name || fallbackName,
      city: meta.city || 'Österreich'
    };
  }, [authUser]);

  // Timer effect
  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (supabase && userProfile) {
            supabase
              .from('prayer_sessions')
              .insert({ user_id: userProfile.id })
              .then(() => {
                fetchUserSessions(userProfile.id);
                showToast('success', 'Gebetsstunde abgeschlossen und deinem Profil gutgeschrieben!');
              });
          }
          return 3600;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, userProfile, fetchUserSessions, showToast]);

  // Metrics
  const totalWeekSlots = 168;
  const coveredSlotsCount = useMemo(() => {
    return weekDays.reduce((acc, day) => {
      const countForDay = HOURS.filter((h) => Boolean(slots[`${day.iso}_${h}`])).length;
      return acc + countForDay;
    }, 0);
  }, [weekDays, slots]);

  const coveragePercent = Math.round((coveredSlotsCount / totalWeekSlots) * 100);
  const currentActivePrayer = slots[`${todayObj.iso}_${currentHour}`];

  const userSlotsList = useMemo(() => {
    if (!userProfile) return [];
    return Object.entries(slots)
      .filter(([, val]) => val.userId === userProfile.id)
      .map(([key, val]) => {
        const [iso, h] = key.split('_');
        const dayObj = weekDays.find((d) => d.iso === iso);
        return {
          key,
          iso,
          hour: Number(h),
          dayName: dayObj ? dayObj.name : iso,
          formattedDate: dayObj ? dayObj.formatted : iso,
          city: val.city
        };
      })
      .sort((a, b) => (a.iso === b.iso ? a.hour - b.hour : a.iso.localeCompare(b.iso)));
  }, [slots, userProfile, weekDays]);

  const userSupportedRequests = useMemo(() => {
    if (!userProfile) return [];
    return requests.filter((r) => r.supporters.some((s) => s.uid === userProfile.id));
  }, [requests, userProfile]);

  const totalUserHours = userSlotsList.length + userTimerSessions;

  // Handlers
  const handleToggleSlot = async (dayIso, hour) => {
    if (!supabase) {
      showToast('error', 'Datenbankverbindung fehlt noch.');
      return;
    }

    const key = `${dayIso}_${hour}`;
    const existing = slots[key];

    if (existing) {
      if (userProfile && existing.userId === userProfile.id) {
        const { error } = await supabase
          .from('prayer_slots')
          .delete()
          .eq('slot_key', key)
          .eq('user_id', userProfile.id);

        if (error) {
          showToast('error', `Konnte Eintrag nicht entfernen: ${error.message}`);
        } else {
          await fetchAllData();
          showToast('success', 'Gebetsstunde wieder freigegeben.');
        }
      }
      return;
    }

    if (isSlotPast(dayIso, hour)) {
      showToast('error', 'Diese Gebetsstunde liegt bereits in der Vergangenheit.');
      return;
    }

    if (userProfile) {
      setSubmittingSlot(true);
      const { error } = await supabase.from('prayer_slots').insert({
        slot_key: key,
        day_iso: dayIso,
        hour,
        user_id: userProfile.id,
        user_name: userProfile.name,
        city: userProfile.city
      });
      setSubmittingSlot(false);

      if (error) {
        showToast('error', `Eintrag fehlgeschlagen: ${error.message}`);
        await fetchAllData();
      } else {
        await fetchAllData();
        showToast('success', 'Danke! Deine Gebetsstunde ist eingetragen.');
      }
    } else {
      setGuestModalSlot({ dayIso, hour });
    }
  };

  const handleConfirmGuestSlot = async (e) => {
    e.preventDefault();
    if (!supabase || !guestModalSlot || !guestName.trim()) return;

    if (isSlotPast(guestModalSlot.dayIso, guestModalSlot.hour)) {
      showToast('error', 'Diese Gebetsstunde liegt bereits in der Vergangenheit.');
      setGuestModalSlot(null);
      return;
    }

    setSubmittingSlot(true);
    const key = `${guestModalSlot.dayIso}_${guestModalSlot.hour}`;

    const { error } = await supabase.from('prayer_slots').insert({
      slot_key: key,
      day_iso: guestModalSlot.dayIso,
      hour: guestModalSlot.hour,
      user_id: null,
      user_name: guestName.trim(),
      city: guestCity.trim() || 'Österreich'
    });
    setSubmittingSlot(false);

    if (error) {
      showToast('error', `Eintrag fehlgeschlagen: ${error.message}`);
    } else {
      showToast('success', 'Danke! Deine Gebetsstunde wurde eingetragen.');
    }
    setGuestModalSlot(null);
    setGuestName('');
    await fetchAllData();
  };

  const handleAddRequest = async (e) => {
    e.preventDefault();
    if (!supabase || !newReqTitle.trim() || !newReqDesc.trim()) return;
    setSubmittingReq(true);

    const authorLabel = newReqAnon
      ? 'Anonym'
      : userProfile
      ? `${userProfile.name} (${userProfile.city})`
      : 'Gast-Beter';

    const initialSupporters = userProfile
      ? [{ uid: userProfile.id, name: userProfile.name }]
      : [];

    const { error } = await supabase.from('prayer_requests').insert({
      title: newReqTitle.trim(),
      category: newReqCategory,
      author: authorLabel,
      description: newReqDesc.trim(),
      supporters: initialSupporters
    });
    setSubmittingReq(false);

    if (error) {
      showToast('error', 'Gebetsanliegen konnte nicht gespeichert werden.');
    } else {
      setNewReqTitle('');
      setNewReqDesc('');
      setNewReqAnon(false);
      await fetchAllData();
      showToast('success', 'Dein Gebetsanliegen ist jetzt für alle sichtbar!');
    }
  };

  const handleTogglePrayForRequest = async (reqItem) => {
    if (!userProfile) {
      setActiveTab('profile');
      showToast('error', 'Bitte logge dich kurz ein, um verbindlich mitzubeten.');
      return;
    }
    if (!supabase) return;

    const already = reqItem.supporters.some((s) => s.uid === userProfile.id);
    const updatedSupporters = already
      ? reqItem.supporters.filter((s) => s.uid !== userProfile.id)
      : [...reqItem.supporters, { uid: userProfile.id, name: userProfile.name }];

    const { error } = await supabase
      .from('prayer_requests')
      .update({ supporters: updatedSupporters })
      .eq('id', reqItem.id);

    if (!error) {
      await fetchAllData();
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!supabase || !authEmail.trim() || !authPassword.trim()) return;
    setAuthLoading(true);
    setAuthNotice(null);

    if (authMode === 'register') {
      const { data, error } = await supabase.auth.signUp({
        email: authEmail.trim(),
        password: authPassword,
        options: {
          data: {
            full_name: authName.trim() || authEmail.split('@')[0],
            city: authCity.trim() || 'Wien'
          }
        }
      });
      setAuthLoading(false);

      if (error) {
        setAuthNotice({ type: 'error', text: error.message });
      } else if (data.user && !data.session) {
        setAuthNotice({
          type: 'success',
          text: 'Registrierung erfolgreich! Bitte bestätige kurz den Link in deiner E-Mail.'
        });
      } else {
        showToast('success', 'Willkommen bei Prayer Revival!');
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: authEmail.trim(),
        password: authPassword
      });
      setAuthLoading(false);

      if (error) {
        setAuthNotice({
          type: 'error',
          text: 'Login fehlgeschlagen. Bitte prüfe E-Mail und Passwort.'
        });
      } else {
        showToast('success', 'Erfolgreich eingeloggt!');
      }
    }
  };

  const handleGoogleLogin = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin
      }
    });
    if (error) {
      setAuthNotice({
        type: 'error',
        text: 'Google Login ist in Supabase noch nicht aktiviert.'
      });
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    showToast('success', 'Du wurdest abgemeldet.');
  };

  const formatTimer = (totalSec) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const navItems = [
    { id: 'vision', label: 'Start & Vision', icon: Flame },
    { id: 'chain', label: '24/7 Gebetskette', icon: Calendar },
    { id: 'requests', label: 'Gebetsanliegen', icon: Heart },
    { id: 'profile', label: userProfile ? 'Mein Profil' : 'Member Login', icon: User }
  ];

  const selectedDayObj = weekDays.find((d) => d.iso === selectedDayIso) || weekDays[0];

  const filteredRequests =
    requestFilter === 'Alle'
      ? requests
      : requests.filter((r) => r.category === requestFilter);

  return (
    <div className="min-h-screen bg-stone-100 text-zinc-900 flex flex-col font-sans selection:bg-red-800 selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => setActiveTab('vision')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-950 flex items-center justify-center shadow-md shadow-red-900/20 group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-zinc-900 block leading-none">
                Prayer Revival
              </span>
              <span className="text-xs text-red-800 font-semibold">
                24/7 Gebet für Österreich
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-red-800 text-white shadow-sm shadow-red-900/25'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-zinc-700 hover:bg-zinc-100"
            aria-label="Menü öffnen"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-zinc-200 px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    isActive
                      ? 'bg-red-800 text-white'
                      : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Toast Notification */}
      {feedbackMsg && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm">
          <div
            className={`px-4 py-3 rounded-xl shadow-xl border text-sm font-medium flex items-center gap-2.5 ${
              feedbackMsg.type === 'error'
                ? 'bg-red-950 border-red-800 text-red-50'
                : 'bg-zinc-900 border-red-700 text-white'
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{feedbackMsg.text}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: VISION & START */}
        {activeTab === 'vision' && (
          <div className="space-y-10">
            <section className="relative overflow-hidden rounded-3xl bg-white border border-zinc-200 shadow-sm p-8 sm:p-12">
              <div className="max-w-3xl space-y-6 relative z-10">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    Gebetsbewegung für Österreich
                  </div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-900">
                    <CrossEqualsHeart className="h-6 w-auto" />
                  </div>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight leading-tight">
                  Ein ununterbrochenes Feuer des Gebets über{' '}
                  <span className="text-red-800">Österreich</span>.
                </h1>

                <p className="text-lg text-zinc-600 leading-relaxed">
                  <strong className="text-zinc-900">Prayer Revival</strong> ist aus einer klaren
                  Vision von Gott entstanden: Dass wir als Nachfolger Jesu zusammenstehen, 24
                  Stunden am Tag und 7 Tage die Woche für eine geistliche Erweckung in Österreich
                  beten und eine lebendige Community aufbauen, die dafür brennt, Gottes Wort und
                  das Evangelium mutig zu verkünden.
                </p>

                <blockquote className="border-l-4 border-red-800 bg-zinc-50 rounded-r-xl pl-5 pr-4 py-3 text-zinc-700 italic text-sm sm:text-base">
                  „Wenn mein Volk, über dem mein Name ausgerufen ist, sich demütigt, betet, mein
                  Angesicht sucht und umkehrt von seinen bösen Wegen, dann will ich vom Himmel her
                  hören und ihr Land heilen.“ — 2. Chronik 7,14 (sinngemäß)
                </blockquote>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => setActiveTab('chain')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-red-800 hover:bg-red-900 text-white font-bold transition shadow-md shadow-red-900/20"
                  >
                    Jetzt Gebetsstunde eintragen
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('requests')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-semibold border border-zinc-300 transition"
                  >
                    Gebetsanliegen ansehen
                  </button>
                </div>
              </div>
            </section>

            {/* Live Week Progress & Current Prayer */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 rounded-2xl bg-white border border-zinc-200 shadow-sm p-6 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-zinc-900">
                      Live-Wochenabdeckung (168 Stunden)
                    </h2>
                    <p className="text-sm text-zinc-500">
                      {weekDays[0].formatted} – {weekDays[6].formatted}
                    </p>
                  </div>
                  <span className="text-2xl font-extrabold text-red-800">
                    {loadingData
                      ? '...'
                      : `${coveredSlotsCount} / ${totalWeekSlots} Std. (${coveragePercent}%)`}
                  </span>
                </div>

                <div className="w-full h-4 bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-900 via-red-700 to-red-600 transition-all duration-500"
                    style={{ width: `${Math.max(coveragePercent, 3)}%` }}
                  />
                </div>

                <p className="text-sm text-zinc-600">
                  Alle Einträge werden live für ganz Österreich synchronisiert. Wähle eine noch
                  freie Stunde in der Gebetskette und schließe eine Lücke!
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-red-200 shadow-sm p-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-red-800 text-xs font-bold uppercase tracking-wider">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                    Gerade jetzt ({String(currentHour).padStart(2, '0')}:00 –{' '}
                    {String((currentHour + 1) % 24).padStart(2, '0')}:00 Uhr)
                  </div>
                  <h3 className="text-xl font
