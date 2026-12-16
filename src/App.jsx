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

  const showToast = (type, text) => {
    setFeedbackMsg({ type, text });
    setTimeout(() => setFeedbackMsg(null), 5000);
  };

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
  }, [timerRunning, userProfile, fetchUserSessions]);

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
    return requests.filter((r) =>
      r.supporters.some((s) => s.uid === userProfile.id || s.name === userProfile.name)
    );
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
          showToast('error', 'Konnte Eintrag nicht entfernen.');
        } else {
          await fetchAllData();
          showToast('success', 'Gebetsstunde wieder freigegeben.');
        }
      }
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
        showToast('error', 'Diese Stunde wurde gerade eben schon besetzt.');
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
      showToast('error', 'Diese Stunde ist leider schon vergeben.');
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
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => setActiveTab('vision')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Flame className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-white block leading-none">
                Prayer Revival
              </span>
              <span className="text-xs text-amber-400/90 font-medium">
                24/7 Gebet für Österreich
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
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
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
            aria-label="Menü öffnen"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 space-y-1">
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
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800'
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
                ? 'bg-rose-950 border-rose-500/50 text-rose-200'
                : 'bg-emerald-950 border-emerald-500/50 text-emerald-200'
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{feedbackMsg.text}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: VISION & START */}
        {activeTab === 'vision' && (
          <div className="space-y-10">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/40 border border-amber-500/20 p-8 sm:p-12">
              <div className="max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Gebetsbewegung für Österreich
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Ein ununterbrochenes Feuer des Gebets über{' '}
                  <span className="text-amber-400">Österreich</span>.
                </h1>

                <p className="text-lg text-slate-300 leading-relaxed">
                  <strong>Prayer Revival</strong> ist aus einer klaren Vision von Gott entstanden:
                  Dass wir als Nachfolger Jesu zusammenstehen, 24 Stunden am Tag und 7 Tage die
                  Woche für eine geistliche Erweckung in Österreich beten und eine lebendige
                  Community aufbauen, die dafür brennt, Gottes Wort und das Evangelium mutig zu
                  verkünden.
                </p>

                <blockquote className="border-l-4 border-amber-400 pl-4 py-1 text-amber-200/90 italic text-sm sm:text-base">
                  „Wenn mein Volk, über dem mein Name ausgerufen ist, sich demütigt, betet, mein
                  Angesicht sucht und umkehrt von seinen bösen Wegen, dann will ich vom Himmel her
                  hören und ihr Land heilen.“ — 2. Chronik 7,14 (sinngemäß)
                </blockquote>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => setActiveTab('chain')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition shadow-lg shadow-amber-500/20"
                  >
                    Jetzt Gebetsstunde eintragen
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('requests')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 transition"
                  >
                    Gebetsanliegen ansehen
                  </button>
                </div>
              </div>
            </section>

            {/* Live Week Progress & Current Prayer */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      Live-Wochenabdeckung (168 Stunden)
                    </h2>
                    <p className="text-sm text-slate-400">
                      {weekDays[0].formatted} – {weekDays[6].formatted}
                    </p>
                  </div>
                  <span className="text-2xl font-extrabold text-amber-400">
                    {loadingData ? '...' : `${coveredSlotsCount} / ${totalWeekSlots} Std. (${coveragePercent}%)`}
                  </span>
                </div>

                <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
                    style={{ width: `${Math.max(coveragePercent, 3)}%` }}
                  />
                </div>

                <p className="text-sm text-slate-300">
                  Alle Einträge werden live für ganz Österreich synchronisiert. Wähle eine noch
                  freie Stunde in der Gebetskette und schließe eine Lücke!
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-amber-500/15 to-slate-900 border border-amber-500/30 p-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    Gerade jetzt ({String(currentHour).padStart(2, '0')}:00 –{' '}
                    {String((currentHour + 1) % 24).padStart(2, '0')}:00 Uhr)
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {currentActivePrayer
                      ? `${currentActivePrayer.name} (${currentActivePrayer.city})`
                      : 'Diese Stunde ist noch frei!'}
                  </h3>
                  <p className="text-sm text-slate-300">
                    {currentActivePrayer
                      ? 'Steht aktuell im Gebet für Erweckung in Österreich.'
                      : 'Übernimm jetzt diese Stunde im Gebet.'}
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('chain')}
                  className="mt-4 w-full py-2.5 px-4 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold text-sm border border-amber-500/30 transition"
                >
                  Zur 24/7 Gebetskette →
                </button>
              </div>
            </section>

            {/* 3 Pillars of the Vision */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Unsere Vision für Österreich</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">1. 24/7 Gebetsaltar</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Wie ein ununterbrochenes Feuer auf dem Altar wollen wir sicherstellen, dass zu
                    jeder Tages- und Nachtzeit jemand in Österreich vor Gott steht und für unser
                    Land eintritt.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">2. Brennende Community</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Wir verbinden Christen aus allen Bundesländern und Gemeinden, die Hunger nach
                    mehr von Gott haben, einander ermutigen und gemeinsam Gebetsanliegen tragen.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">3. Evangelium verkünden</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Gebet führt zur Tat: Wir rüsten einander aus, Gottes Wort freimütig in unseren
                    Städten, Schulen, Arbeitsplätzen und Familien weiterzugeben und Gottes Wirken
                    zu sehen.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: 24/7 PRAYER CHAIN */}
        {activeTab === 'chain' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">
                  24/7 Gebetskette – Aktuelle Woche
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Wähle deinen Tag und eine Stunde aus, um dich für das Gebet einzutragen (
                  {coveredSlotsCount} von 168 Stunden besetzt).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setOnlyOpenSlots(!onlyOpenSlots)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium border transition ${
                    onlyOpenSlots
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  Nur offene Stunden
                </button>

                <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800">
                  <button
                    onClick={() => setChainViewMode('day')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      chainViewMode === 'day'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Tagesansicht
                  </button>
                  <button
                    onClick={() => setChainViewMode('matrix')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      chainViewMode === 'matrix'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    7-Tage-Matrix
                  </button>
                </div>
              </div>
            </div>

            {loadingData ? (
              <div className="py-16 flex flex-col items-center justify-center text-slate-400 gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
                <p className="text-sm">Lade aktuelle Gebetskette...</p>
              </div>
            ) : (
              <>
                {/* DAY VIEW */}
                {chainViewMode === 'day' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
                      {weekDays.map((day) => {
                        const dayCount = HOURS.filter((h) =>
                          Boolean(slots[`${day.iso}_${h}`])
                        ).length;
                        const isSelected = day.iso === selectedDayIso;
                        return (
                          <button
                            key={day.iso}
                            onClick={() => setSelectedDayIso(day.iso)}
                            className={`p-3 rounded-xl border text-left transition ${
                              isSelected
                                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                                : 'bg-slate-900 text-slate-200 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-sm">{day.name}</span>
                              {day.isToday && (
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                                    isSelected
                                      ? 'bg-slate-950 text-amber-400'
                                      : 'bg-amber-500/20 text-amber-300'
                                  }`}
                                >
                                  Heute
                                </span>
                              )}
                            </div>
                            <div
                              className={`text-xs mt-1 ${
                                isSelected ? 'text-slate-900 font-medium' : 'text-slate-400'
                              }`}
                            >
                              {day.formatted}
                            </div>
                            <div
                              className={`text-xs mt-2 font-semibold ${
                                isSelected ? 'text-slate-950' : 'text-amber-400'
                              }`}
                            >
                              {dayCount}/24 Std.
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
{HOURS.filter((h) => {
            const slotEnd = new Date(selectedDayObj.date);
            slotEnd.setHours(h, 59, 59, 999);
            if (slotEnd < new Date()) return false;
            return onlyOpenSlots ? !slots[`${selectedDayObj.iso}_${h}`] : true;
          }).map((hour) => {
                        const key = `${selectedDayObj.iso}_${hour}`;
                        const entry = slots[key];
                        const isMine =
                          userProfile && entry && entry.userId === userProfile.id;
                        const timeLabel = `${String(hour).padStart(2, '0')}:00 – ${String(
                          (hour + 1) % 24
                        ).padStart(2, '0')}:00`;

                        return (
                          <div
                            key={hour}
                            className={`rounded-xl p-4 border flex flex-col justify-between transition ${
                              isMine
                                ? 'bg-amber-500/15 border-amber-400'
                                : entry
                                ? 'bg-slate-900/90 border-emerald-500/30'
                                : 'bg-slate-900/40 border-slate-800 hover:border-amber-500/40'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-sm font-bold text-white">
                                  {timeLabel}
                                </span>
                                {entry ? (
                                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Besetzt
                                  </span>
                                ) : (
                                  <span className="text-xs font-medium text-amber-400">Frei</span>
                                )}
                              </div>

                              <div className="mt-3 min-h-[40px]">
                                {entry ? (
                                  <div>
                                    <p className="text-sm font-semibold text-white">{entry.name}</p>
                                    <p className="text-xs text-slate-400">{entry.city}</p>
                                  </div>
                                ) : (
                                  <p className="text-xs text-slate-400">
                                    Noch kein Beter eingetragen.
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="mt-4">
                              {!entry ? (
                                <button
                                  disabled={submittingSlot}
                                  onClick={() => handleToggleSlot(selectedDayObj.iso, hour)}
                                  className="w-full py-2 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs transition"
                                >
                                  + Ich bete in dieser Stunde
                                </button>
                              ) : isMine ? (
                                <button
                                  onClick={() => handleToggleSlot(selectedDayObj.iso, hour)}
                                  className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-rose-950/70 text-rose-300 border border-rose-500/30 font-semibold text-xs transition"
                                >
                                  Austragen
                                </button>
                              ) : (
                                <div className="w-full py-2 px-3 rounded-lg bg-slate-800/60 text-slate-400 text-center text-xs">
                                  Gebet abgedeckt
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 7-DAY MATRIX VIEW */}
                {chainViewMode === 'matrix' && (
                  <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
                    <table className="w-full text-left border-collapse min-w-[820px]">
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-950/60">
                          <th className="p-3 text-xs font-bold text-slate-400 uppercase w-24">
                            Uhrzeit
                          </th>
                          {weekDays.map((day) => (
                            <th key={day.iso} className="p-3 text-xs font-bold text-white">
                              <div>{day.name}</div>
                              <div className="text-[11px] font-normal text-slate-400">
                                {day.formatted}
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {HOURS.map((hour) => (
                          <tr key={hour} className="hover:bg-slate-800/30">
                            <td className="p-2.5 font-mono text-xs text-slate-300 font-semibold">
                              {String(hour).padStart(2, '0')}:00
                            </td>
                            {weekDays.map((day) => {
                              const key = `${day.iso}_${hour}`;
                              const entry = slots[key];
                              const isMine =
                                userProfile && entry && entry.userId === userProfile.id;

                              if (onlyOpenSlots && entry) {
                                return (
                                  <td key={day.iso} className="p-1.5">
                                    <div className="h-9 rounded-lg bg-slate-950/40" />
                                  </td>
                                );
                              }

                              return (
                                <td key={day.iso} className="p-1.5">
                                  {entry ? (
                                    <button
                                      onClick={() => isMine && handleToggleSlot(day.iso, hour)}
                                      title={
                                        isMine
                                          ? 'Klicken zum Austragen'
                                          : `${entry.name} (${entry.city})`
                                      }
                                      className={`w-full h-9 px-2 rounded-lg text-xs font-medium truncate text-left transition ${
                                        isMine
                                          ? 'bg-amber-500 text-slate-950 font-bold'
                                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                                      }`}
                                    >
                                      {entry.name}
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => handleToggleSlot(day.iso, hour)}
                                      className="w-full h-9 px-2 rounded-lg border border-dashed border-slate-700 hover:border-amber-400 hover:bg-amber-500/10 text-slate-500 hover:text-amber-300 text-xs transition"
                                    >
                                      + Frei
                                    </button>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 3: PRAYER REQUESTS */}
        {activeTab === 'requests' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <form
                onSubmit={handleAddRequest}
                className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 sticky top-24"
              >
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <Plus className="w-5 h-5" />
                  <h2>Gebetsanliegen teilen</h2>
                </div>
                <p className="text-xs text-slate-400">
                  Teile dein Anliegen mit der Community in Österreich, damit andere verbindlich
                  mitbeten.
                </p>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Titel</label>
                  <input
                    type="text"
                    required
                    value={newReqTitle}
                    onChange={(e) => setNewReqTitle(e.target.value)}
                    placeholder="z.B. Heilung & Hoffnung für meine Stadt"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Kategorie
                  </label>
                  <select
                    value={newReqCategory}
                    onChange={(e) => setNewReqCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Erweckung & Land">Erweckung & Land</option>
                    <option value="Gemeinde & Einheit">Gemeinde & Einheit</option>
                    <option value="Junge Generation">Junge Generation</option>
                    <option value="Heilung & Familie">Heilung & Familie</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Beschreibung
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newReqDesc}
                    onChange={(e) => setNewReqDesc(e.target.value)}
                    placeholder="Wofür dürfen wir konkret beten?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newReqAnon}
                    onChange={(e) => setNewReqAnon(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-950 text-amber-500"
                  />
                  Anonym veröffentlichen
                </label>

                <button
                  type="submit"
                  disabled={submittingReq}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-sm transition"
                >
                  {submittingReq ? 'Wird gespeichert...' : 'Gebetsanliegen veröffentlichen'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-bold text-white">Aktuelle Gebetsanliegen</h1>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Alle',
                    'Erweckung & Land',
                    'Gemeinde & Einheit',
                    'Junge Generation',
                    'Heilung & Familie'
                  ].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setRequestFilter(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        requestFilter === cat
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredRequests.length === 0 ? (
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center text-slate-400 text-sm">
                  Noch keine Gebetsanliegen in dieser Kategorie. Teile gerne das erste Anliegen!
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredRequests.map((req) => {
                    const isSupporting =
                      userProfile && req.supporters.some((s) => s.uid === userProfile.id);
                    return (
                      <div
                        key={req.id}
                        className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-semibold">
                            {req.category}
                          </span>
                          <span className="text-xs text-slate-400">
                            Von {req.author} · {req.date}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-white">{req.title}</h3>
                          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                            {req.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                          <div className="text-xs text-slate-400">
                            <span className="text-amber-400 font-bold">
                              {req.supporters.length}
                            </span>{' '}
                            Beter stehen mit ein
                            {req.supporters.length > 0 && (
                              <span className="text-slate-500">
                                {' '}
                                ({req.supporters
                                  .slice(0, 3)
                                  .map((s) => s.name)
                                  .join(', ')}
                                {req.supporters.length > 3 ? ' ...' : ''})
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => handleTogglePrayForRequest(req)}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                              isSupporting
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                            }`}
                          >
                            <Heart className="w-3.5 h-3.5" />
                            {isSupporting
                              ? 'Du betest mit ✓'
                              : userProfile
                              ? 'Ich bete mit'
                              : 'Einloggen & mitbeten'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: DONATIONS */}
        {activeTab === 'donate' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-semibold">
                <HandHeart className="w-4 h-4" />
                Reichweite für das Evangelium
              </span>
              <h1 className="text-3xl font-extrabold text-white">
                Unterstütze Prayer Revival in Österreich
              </h1>
              <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
                Deine Spende hilft uns, noch mehr Christen in ganz Österreich zu erreichen,
                christliche Online-Kampagnen zu schalten und Gebetsmaterialien kostenlos
                bereitzustellen.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-white">Aktuelles Monatsziel: Österreichweite Reichweite</span>
                <span className="text-amber-400">680 € / 1.000 €</span>
              </div>
              <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-[68%]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-xs text-slate-300">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <strong className="text-amber-400 block text-sm mb-1">60 % Werbung</strong>
                  Social-Media- & Suchmaschinen-Kampagnen in allen 9 Bundesländern.
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <strong className="text-amber-400 block text-sm mb-1">25 % Plattform</strong>
                  Hosting, Datenbank, Gebetserinnerungen & Weiterentwicklung der Webseite.
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <strong className="text-amber-400 block text-sm mb-1">15 % Ressourcen</strong>
                  Kostenlose Gebetsleitfäden & Evangelisations-Material für Gemeinden.
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-900 border border-amber-500/20 p-6 sm:p-8 space-y-6">
              <div className="flex justify-center">
                <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                  <button
                    onClick={() => setDonationType('monthly')}
                    className={`px-5 py-2 rounded-lg text-sm font-bold transition ${
                      donationType === 'monthly'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Monatlicher Partner
                  </button>
                  <button
                    onClick={() => setDonationType('once')}
                    className={`px-5 py-2 rounded-lg text-sm font-bold transition ${
                      donationType === 'once'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Einmalige Spende
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[10, 25, 50, 100].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => {
                      setDonationAmount(amt);
                      setCustomAmount('');
                      setDonationSubmitted(false);
                    }}
                    className={`py-4 rounded-xl border font-extrabold text-lg transition ${
                      donationAmount === amt && !customAmount
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-950 text-white border-slate-800 hover:border-amber-500/50'
                    }`}
                  >
                    {amt} €
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Oder eigener Betrag (€)
                </label>
                <input
                  type="number"
                  min="1"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setDonationSubmitted(false);
                  }}
                  placeholder="z.B. 35"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {donationSubmitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm text-center space-y-1">
                  <p className="font-bold">
                    Vielen Dank für deine Unterstützung über{' '}
                    {customAmount ? `${customAmount} €` : `${donationAmount} €`} (
                    {donationType === 'monthly' ? 'monatlich' : 'einmalig'})!
                  </p>
                  <p className="text-xs text-emerald-200/80">
                    Hinweis: Hier wird im nächsten Schritt dein Stripe- oder PayPal-Link hinterlegt.
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => setDonationSubmitted(true)}
                  className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base transition shadow-lg shadow-amber-500/20"
                >
                  Jetzt {customAmount ? `${customAmount} €` : `${donationAmount} €`}{' '}
                  {donationType === 'monthly' ? 'monatlich ' : ''}spenden
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: MEMBER LOGIN & PROFILE */}
        {activeTab === 'profile' && (
          <div className="max-w-5xl mx-auto">
            {!userProfile ? (
              <div className="max-w-md mx-auto rounded-2xl bg-slate-900 border border-slate-800 p-8 space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center mx-auto">
                    <LogIn className="w-6 h-6" />
                  </div>
                  <h1 className="text-2xl font-bold text-white">
                    {authMode === 'login' ? 'Member Login' : 'Konto erstellen'}
                  </h1>
                  <p className="text-xs text-slate-400">
                    Verfolge deine Gebetsstunden, verwalte deine Gebetszeiten und stehe für
                    Anliegen ein.
                  </p>
                </div>

                {/* Google Quick Login */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm flex items-center justify-center gap-3 transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  Mit Google fortfahren
                </button>

                <div className="relative flex items-center justify-center">
                  <div className="border-t border-slate-800 w-full" />
                  <span className="bg-slate-900 px-3 text-xs text-slate-500">oder per E-Mail</span>
                  <div className="border-t border-slate-800 w-full" />
                </div>

                {authNotice && (
                  <div
                    className={`p-3 rounded-xl text-xs border ${
                      authNotice.type === 'error'
                        ? 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                        : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                    }`}
                  >
                    {authNotice.text}
                  </div>
                )}

                <form onSubmit={handleEmailAuth} className="space-y-4">
                  {authMode === 'register' && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          placeholder="Dein Name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Stadt / Bundesland
                        </label>
                        <input
                          type="text"
                          value={authCity}
                          onChange={(e) => setAuthCity(e.target.value)}
                          placeholder="z.B. Wien, Graz, Linz..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      E-Mail-Adresse
                    </label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="name@beispiel.at"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Passwort
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="Mindestens 6 Zeichen"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-sm transition"
                  >
                    {authLoading
                      ? 'Bitte warten...'
                      : authMode === 'login'
                      ? 'Anmelden'
                      : 'Registrieren'}
                  </button>
                </form>

                <div className="pt-2 border-t border-slate-800">
                  <p className="text-center text-xs text-slate-400">
                    {authMode === 'login' ? 'Noch kein Konto?' : 'Bereits registriert?'}{' '}
                    <button
                      onClick={() => {
                        setAuthMode(authMode === 'login' ? 'register' : 'login');
                        setAuthNotice(null);
                      }}
                      className="text-amber-400 font-semibold hover:underline"
                    >
                      {authMode === 'login' ? 'Jetzt registrieren' : 'Zum Login'}
                    </button>
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Profile Header */}
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-xl flex items-center justify-center">
                      {userProfile.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-white">{userProfile.name}</h1>
                      <p className="text-xs text-slate-400">
                        {userProfile.city} · {userProfile.email}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    Abmelden
                  </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                      <Clock className="w-4 h-4" />
                      Gebetsstunden gesamt
                    </div>
                    <p className="text-3xl font-extrabold text-white mt-2">{totalUserHours}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {userSlotsList.length} in der Gebetskette · {userTimerSessions} via Timer
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase">
                      <Heart className="w-4 h-4" />
                      Mitgetragene Anliegen
                    </div>
                    <p className="text-3xl font-extrabold text-white mt-2">
                      {userSupportedRequests.length}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Aktive Fürbitte-Zusagen</p>
                  </div>

                  <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
                    <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase">
                      <Award className="w-4 h-4" />
                      Gebets-Status
                    </div>
                    <p className="text-xl font-extrabold text-white mt-2">
                      {totalUserHours >= 5 ? 'Treuer Wächter' : 'Aktiver Beter'}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Für Erweckung in Österreich</p>
                  </div>
                </div>

                {/* Personal Slots & Supported Requests */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-bold text-white">Meine eingetragenen Gebetsstunden</h2>
                      <button
                        onClick={() => setActiveTab('chain')}
                        className="text-xs text-amber-400 font-semibold hover:underline"
                      >
                        + Weitere Stunde wählen
                      </button>
                    </div>

                    {userSlotsList.length === 0 ? (
                      <p className="text-sm text-slate-400">
                        Du hast diese Woche noch keine Gebetsstunde eingetragen.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {userSlotsList.map((s) => (
                          <div
                            key={s.key}
                            className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-sm"
                          >
                            <div>
                              <span className="font-bold text-white">
                                {s.dayName}, {s.formattedDate}
                              </span>
                              <span className="text-amber-400 font-mono ml-2">
                                {String(s.hour).padStart(2, '0')}:00 –{' '}
                                {String((s.hour + 1) % 24).padStart(2, '0')}:00
                              </span>
                            </div>
                            <button
                              onClick={() => handleToggleSlot(s.iso, s.hour)}
                              className="text-xs text-rose-400 hover:underline"
                            >
                              Entfernen
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-bold text-white">Anliegen, für die ich bete</h2>
                      <button
                        onClick={() => setActiveTab('requests')}
                        className="text-xs text-amber-400 font-semibold hover:underline"
                      >
                        Alle ansehen
                      </button>
                    </div>

                    {userSupportedRequests.length === 0 ? (
                      <p className="text-sm text-slate-400">
                        Du hast dich noch bei keinem Gebetsanliegen eingetragen.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {userSupportedRequests.map((r) => (
                          <div
                            key={r.id}
                            className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"
                          >
                            <div className="text-xs text-amber-400 font-semibold">
                              {r.category}
                            </div>
                            <div className="text-sm font-bold text-white">{r.title}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 60-Minute Prayer Focus Timer & Guide */}
                <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-amber-950/20 border border-amber-500/30 p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                        <BookOpen className="w-4 h-4" />
                        Gebets-Fokus-Timer & Leitfaden (60 Minuten)
                      </div>
                      <h2 className="text-xl font-bold text-white mt-1">
                        Deine Gebetsstunde gestalten
                      </h2>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-3xl font-extrabold text-amber-400 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
                        {formatTimer(secondsLeft)}
                      </span>
                      <button
                        onClick={() => setTimerRunning(!timerRunning)}
                        className="p-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 transition"
                        title={timerRunning ? 'Pause' : 'Start'}
                      >
                        {timerRunning ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5" />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setTimerRunning(false);
                          setSecondsLeft(3600);
                        }}
                        className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                        title="Zurücksetzen"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PRAYER_GUIDE.map((step) => (
                      <div
                        key={step.title}
                        className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2"
                      >
                        <h3 className="font-bold text-sm text-amber-300">{step.title}</h3>
                        <p className="text-xs italic text-slate-400">{step.verse}</p>
                        <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 pt-1">
                          {step.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Guest Modal for Quick Slot Sign-up */}
      {guestModalSlot && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmGuestSlot}
            className="max-w-md w-full rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Gebetsstunde eintragen</h3>
              <button
                type="button"
                onClick={() => setGuestModalSlot(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-300">
              Datum: <strong>{guestModalSlot.dayIso}</strong> · Uhrzeit:{' '}
              <strong>
                {String(guestModalSlot.hour).padStart(2, '0')}:00 –{' '}
                {String((guestModalSlot.hour + 1) % 24).padStart(2, '0')}:00 Uhr
              </strong>
            </p>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Dein Name (oder Vorname + Initial)
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="z.B. Andreas S."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Stadt / Bundesland
              </label>
              <input
                type="text"
                value={guestCity}
                onChange={(e) => setGuestCity(e.target.value)}
                placeholder="z.B. Wien"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setGuestModalSlot(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                disabled={submittingSlot}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold"
              >
                {submittingSlot ? 'Speichert...' : 'Verbindlich eintragen'}
              </button>
            </div>
          </form>
        </div>
      )}

{/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Prayer Revival Österreich · Gemeinsam im Gebet für Erweckung</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('imprint')}
              className="hover:text-amber-400 transition-colors underline underline-offset-4"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-amber-400 transition-colors underline underline-offset-4"
            >
              Datenschutzerklärung
            </button>
            <span>prayer-revival.at</span>
          </div>
        </div>
      </footer>

      {/* Rechtliches Modal: Impressum & Datenschutz */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 p-6 sm:p-8 text-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-400">
                {legalModal === 'imprint'
                  ? 'Impressum & Offenlegung'
                  : 'Datenschutzerklärung (DSGVO)'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
              >
                Schließen ✕
              </button>
            </div>

            {legalModal === 'imprint' ? (
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    Medieninhaber, Herausgeber &amp; Verantwortlicher
                  </h3>
                  <p>
                    Andreas Toaca
                    <br />
                    Hauptstraße 5, Tür 4
                    <br />
                    2391 Kaltenleutgeben
                    <br />
                    Österreich
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-1">Kontakt</h3>
                  <p>
                    E-Mail:{' '}
                    <a
                      href="mailto:andreastoaca@gmail.com"
                      className="text-amber-400 hover:underline"
                    >
                      andreastoaca@gmail.com
                    </a>
                    <br />
                    Webseite: https://prayer-revival.at
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-1">
                    Grundlegende Richtung (Blattlinie gemäß § 25 Abs. 4 MedienG)
                  </h3>
                  <p>
                    Prayer Revival Austria ist eine unabhängige, überkonfessionelle
                    christliche Gebetsinitiative. Die Webseite dient der Information,
                    Vernetzung und Organisation einer kontinuierlichen 24/7-Gebetskette
                    für Österreich sowie dem Teilen von Gebetsanliegen.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-1">Haftung für Inhalte</h3>
                  <p>
                    Die Inhalte dieser Webseite wurden mit größter Sorgfalt erstellt.
                    Für die Richtigkeit, Vollständigkeit und Aktualität der von Nutzern
                    eingereichten Gebetsanliegen und Beiträge wird keine Gewähr
                    übernommen.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    1. Verantwortlicher für die Datenverarbeitung
                  </h3>
                  <p>
                    Andreas Toaca, Hauptstraße 5, Tür 4, 2391 Kaltenleutgeben,
                    Österreich
                    <br />
                    E-Mail: andreastoaca@gmail.com
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-1">
                    2. Welche Daten wir verarbeiten
                  </h3>
                  <p>
                    Beim Besuch der Webseite werden technisch notwendige Verbindungsdaten
                    (IP-Adresse, Zeitstempel, Browsertyp) zur Auslieferung der Seite
                    verarbeitet (Art. 6 Abs. 1 lit. f DSGVO). Wenn Sie ein Benutzerkonto
                    anlegen, Gebetszeiten eintragen oder Gebetsanliegen veröffentlichen,
                    verarbeiten wir Ihre E-Mail-Adresse, Ihren gewählten Namen sowie
                    Ihre eingegebenen Inhalte zur Bereitstellung der Plattformfunktionen
                    (Art. 6 Abs. 1 lit. b und lit. a DSGVO).
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-1">
                    3. Eingesetzte Dienstleister (Auftragsverarbeiter)
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong>Vercel Inc.</strong> (USA) – Hosting und Bereitstellung
                      der Webseite.
                    </li>
                    <li>
                      <strong>Supabase Inc.</strong> – Datenbank und
                      Benutzerauthentifizierung.
                    </li>
                    <li>
                      <strong>Google Ireland Limited</strong> – Optionaler Login über
                      Google OAuth (nur wenn Sie aktiv „Mit Google fortfahren“ wählen).
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-1">
                    4. Speicherdauer &amp; Ihre Rechte
                  </h3>
                  <p>
                    Ihre Kontodaten und eingetragenen Gebetszeiten bleiben gespeichert,
                    solange Ihr Benutzerkonto besteht. Sie können Ihr Konto und Ihre
                    Daten jederzeit in Ihrem Profil löschen oder per E-Mail an
                    andreastoaca@gmail.com Auskunft, Berichtigung oder Löschung Ihrer
                    personenbezogenen Daten verlangen. Zudem steht Ihnen ein
                    Beschwerderecht bei der Österreichischen Datenschutzbehörde
                    (dsb.gv.at) zu.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-800 flex gap-3">
              <button
                type="button"
                onClick={() => setLegalModal('imprint')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  legalModal === 'imprint'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Impressum
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  legalModal === 'privacy'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Datenschutz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
