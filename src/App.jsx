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
  AlertCircle,
  Compass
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
      <path
        d="M18 5V31M9 13H27"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M46 14.5H62M46 21.5H62"
        stroke="#64748B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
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

function MeadowSideBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Feines geometrisches Hintergrund-Raster */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.65), rgba(226,232,240,0.45))',
          backgroundSize: '28px 28px, 100% 100%'
        }}
      />

      {/* Linke Wiesen- & Hügel-Komposition in Grau mit blutroten Knospen-Akzenten */}
      <svg
        viewBox="0 0 420 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block fixed left-0 bottom-0 h-[92vh] w-auto opacity-85"
        preserveAspectRatio="xMinYMax meet"
      >
        {/* Sanfte Lichtstrahlen von oben */}
        <path d="M0 0L240 0L90 520L0 420Z" fill="url(#leftLightGrad)" opacity="0.55" />
        <defs>
          <linearGradient id="leftLightGrad" x1="60" y1="0" x2="120" y2="520" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="1" stopColor="#E2E8F0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Hinterer Hügel */}
        <path
          d="M0 540C95 500 185 520 265 565V900H0V540Z"
          fill="#E2E8F0"
        />
        {/* Mittlerer Wiesenbogen */}
        <path
          d="M0 615C110 565 210 605 310 675V900H0V615Z"
          fill="#CBD5E1"
          fillOpacity="0.75"
        />
        {/* Vorderer Wiesenrand */}
        <path
          d="M0 710C95 675 185 715 255 775V900H0V710Z"
          fill="#94A3B8"
          fillOpacity="0.28"
        />

        {/* Feine Grashalme & Halme mit Knospen */}
        <path
          d="M42 735C36 675 24 625 14 580M64 745C66 670 76 610 92 555M88 755C98 695 118 650 142 612M118 770C132 720 152 685 176 658M28 765C20 715 10 675 0 645"
          stroke="#64748B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        {/* Blutrote Knospe auf grauem Stängel */}
        <path
          d="M92 555C84 510 74 475 62 442"
          stroke="#475569"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="60"
          cy="432"
          rx="9"
          ry="15"
          transform="rotate(-18 60 432)"
          fill="#B91C1C"
        />
        <path
          d="M52 442C55 433 63 431 68 438"
          stroke="#475569"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Zweite kleine blutrote Knospe */}
        <path
          d="M142 612C148 578 158 552 170 528"
          stroke="#64748B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="172"
          cy="520"
          rx="7"
          ry="12"
          transform="rotate(14 172 520)"
          fill="#991B1B"
        />
      </svg>

      {/* Rechte Wiesen- & Hügel-Komposition spiegelbildlich */}
      <svg
        viewBox="0 0 420 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block fixed right-0 bottom-0 h-[92vh] w-auto opacity-85"
        preserveAspectRatio="xMaxYMax meet"
      >
        <path d="M420 0L180 0L330 520L420 420Z" fill="url(#rightLightGrad)" opacity="0.55" />
        <defs>
          <linearGradient id="rightLightGrad" x1="360" y1="0" x2="300" y2="520" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="1" stopColor="#E2E8F0" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M420 550C325 510 235 530 155 575V900H420V550Z"
          fill="#E2E8F0"
        />
        <path
          d="M420 625C310 575 210 615 110 685V900H420V625Z"
          fill="#CBD5E1"
          fillOpacity="0.75"
        />
        <path
          d="M420 715C325 680 235 720 165 780V900H420V715Z"
          fill="#94A3B8"
          fillOpacity="0.28"
        />

        <path
          d="M378 735C384 675 396 625 406 580M356 745C354 670 344 610 328 555M332 755C322 695 302 650 278 612M302 770C288 720 268 685 244 658M392 765C400 715 410 675 420 645"
          stroke="#64748B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        <path
          d="M328 555C336 510 346 475 358 442"
          stroke="#475569"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="360"
          cy="432"
          rx="9"
          ry="15"
          transform="rotate(18 360 432)"
          fill="#B91C1C"
        />
        <path
          d="M368 442C365 433 357 431 352 438"
          stroke="#475569"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M278 612C272 578 262 552 250 528"
          stroke="#64748B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="248"
          cy="520"
          rx="7"
          ry="12"
          transform="rotate(-14 248 520)"
          fill="#991B1B"
        />
      </svg>
    </div>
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
    <div className="relative min-h-screen bg-slate-100 text-zinc-900 flex flex-col font-sans selection:bg-red-800 selection:text-white">
      <MeadowSideBackdrop />

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200/90 shadow-sm">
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
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: VISION & START */}
        {activeTab === 'vision' && (
          <div className="space-y-10">
            <section className="relative overflow-hidden rounded-3xl bg-white/95 backdrop-blur-sm border border-zinc-200/90 shadow-md p-8 sm:p-12">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-950 via-red-700 to-red-900" />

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

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-4">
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

                  <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 bg-zinc-100/90 border border-zinc-200 px-3.5 py-2 rounded-xl">
                    <Compass className="w-4 h-4 text-red-800 shrink-0" />
                    <span>Fokus heute: Mut zum Zeugnis &amp; Einheit in allen Bundesländern</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Live Week Progress & Current Prayer */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 rounded-2xl bg-white/95 backdrop-blur-sm border border-zinc-200/90 shadow-sm p-6 flex flex-col justify-between space-y-4">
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

              <div className="rounded-2xl bg-white/95 backdrop-blur-sm border border-red-200 shadow-sm p-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-red-800 text-xs font-bold uppercase tracking-wider">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                    Gerade jetzt ({String(currentHour).padStart(2, '0')}:00 –{' '}
                    {String((currentHour + 1) % 24).padStart(2, '0')}:00 Uhr)
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900">
                    {currentActivePrayer
                      ? `${currentActivePrayer.name} (${currentActivePrayer.city})`
                      : 'Diese Stunde ist noch frei!'}
                  </h3>
                  <p className="text-sm text-zinc-600">
                    {currentActivePrayer
                      ? 'Steht aktuell im Gebet für Erweckung in Österreich.'
                      : 'Übernimm jetzt diese Stunde im Gebet.'}
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('chain')}
                  className="mt-4 w-full py-2.5 px-4 rounded-xl bg-red-50 hover:bg-red-100 text-red-800 font-semibold text-sm border border-red-200 transition"
                >
                  Zur 24/7 Gebetskette →
                </button>
              </div>
            </section>

            {/* 3 Pillars of the Vision */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-zinc-900">Unsere Vision für Österreich</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl bg-white/95 backdrop-blur-sm border border-zinc-200/90 shadow-sm p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 text-red-800 flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">1. 24/7 Gebetsaltar</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Wie ein ununterbrochenes Feuer auf dem Altar wollen wir sicherstellen, dass zu
                    jeder Tages- und Nachtzeit jemand in Österreich vor Gott steht und für unser
                    Land eintritt.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/95 backdrop-blur-sm border border-zinc-200/90 shadow-sm p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 text-red-800 flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">2. Brennende Community</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Wir verbinden Christen aus allen Bundesländern und Gemeinden, die Hunger nach
                    mehr von Gott haben, einander ermutigen und gemeinsam Gebetsanliegen tragen.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/95 backdrop-blur-sm border border-zinc-200/90 shadow-sm p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 text-red-800 flex items-center justify-center">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">3. Evangelium verkünden</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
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
                <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                  24/7 Gebetskette – Aktuelle Woche
                </h1>
                <p className="text-zinc-600 text-sm mt-1">
                  Wähle deinen Tag und eine Stunde aus, um dich für das Gebet einzutragen (
                  {coveredSlotsCount} von 168 Stunden besetzt).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setOnlyOpenSlots(!onlyOpenSlots)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium border transition ${
                    onlyOpenSlots
                      ? 'bg-red-50 border-red-700 text-red-900'
                      : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  Nur offene Stunden
                </button>

                <div className="inline-flex rounded-xl bg-zinc-200/80 p-1 border border-zinc-300">
                  <button
                    onClick={() => setChainViewMode('day')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      chainViewMode === 'day'
                        ? 'bg-red-800 text-white shadow-sm'
                        : 'text-zinc-700 hover:text-zinc-950'
                    }`}
                  >
                    Tagesansicht
                  </button>
                  <button
                    onClick={() => setChainViewMode('matrix')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      chainViewMode === 'matrix'
                        ? 'bg-red-800 text-white shadow-sm'
                        : 'text-zinc-700 hover:text-zinc-950'
                    }`}
                  >
                    7-Tage-Matrix
                  </button>
                </div>
              </div>
            </div>

            {loadingData ? (
              <div className="py-16 flex flex-col items-center justify-center text-zinc-500 gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-red-800" />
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
                                ? 'bg-red-800 text-white border-red-900 shadow-md shadow-red-900/20'
                                : 'bg-white/95 text-zinc-800 border-zinc-200 hover:border-red-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-sm">{day.name}</span>
                              {day.isToday && (
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                                    isSelected
                                      ? 'bg-white text-red-900'
                                      : 'bg-red-50 text-red-800 border border-red-200'
                                  }`}
                                >
                                  Heute
                                </span>
                              )}
                            </div>
                            <div
                              className={`text-xs mt-1 ${
                                isSelected ? 'text-red-100' : 'text-zinc-500'
                              }`}
                            >
                              {day.formatted}
                            </div>
                            <div
                              className={`text-xs mt-2 font-semibold ${
                                isSelected ? 'text-white' : 'text-red-800'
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
                        if (isSlotPast(selectedDayObj.iso, h)) return false;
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
                                ? 'bg-red-50 border-red-700 shadow-sm'
                                : entry
                                ? 'bg-white/95 border-zinc-300'
                                : 'bg-white/95 border-zinc-200 hover:border-red-400'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-sm font-bold text-zinc-900">
                                  {timeLabel}
                                </span>
                                {entry ? (
                                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-800">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Besetzt
                                  </span>
                                ) : (
                                  <span className="text-xs font-semibold text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded-full">
                                    Frei
                                  </span>
                                )}
                              </div>

                              <div className="mt-3 min-h-[40px]">
                                {entry ? (
                                  <div>
                                    <p className="text-sm font-semibold text-zinc-900">
                                      {entry.name}
                                    </p>
                                    <p className="text-xs text-zinc-500">{entry.city}</p>
                                  </div>
                                ) : (
                                  <p className="text-xs text-zinc-500">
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
                                  className="w-full py-2 px-3 rounded-lg bg-red-800 hover:bg-red-900 disabled:opacity-50 text-white font-bold text-xs transition"
                                >
                                  + Ich bete in dieser Stunde
                                </button>
                              ) : isMine ? (
                                <button
                                  onClick={() => handleToggleSlot(selectedDayObj.iso, hour)}
                                  className="w-full py-2 px-3 rounded-lg bg-zinc-100 hover:bg-red-50 text-red-800 border border-red-300 font-semibold text-xs transition"
                                >
                                  Austragen
                                </button>
                              ) : (
                                <div className="w-full py-2 px-3 rounded-lg bg-zinc-100 text-zinc-500 text-center text-xs font-medium">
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
                  <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white/95 shadow-sm">
                    <table className="w-full text-left border-collapse min-w-[820px]">
                      <thead>
                        <tr className="border-b border-zinc-200 bg-zinc-50">
                          <th className="p-3 text-xs font-bold text-zinc-500 uppercase w-24">
                            Uhrzeit
                          </th>
                          {weekDays.map((day) => (
                            <th key={day.iso} className="p-3 text-xs font-bold text-zinc-900">
                              <div>{day.name}</div>
                              <div className="text-[11px] font-normal text-zinc-500">
                                {day.formatted}
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200/80">
                        {HOURS.map((hour) => (
                          <tr key={hour} className="hover:bg-zinc-50/80">
                            <td className="p-2.5 font-mono text-xs text-zinc-700 font-semibold">
                              {String(hour).padStart(2, '0')}:00
                            </td>
                            {weekDays.map((day) => {
                              const key = `${day.iso}_${hour}`;
                              const entry = slots[key];
                              const past = isSlotPast(day.iso, hour);
                              const isMine =
                                userProfile && entry && entry.userId === userProfile.id;

                              if (onlyOpenSlots && entry) {
                                return (
                                  <td key={day.iso} className="p-1.5">
                                    <div className="h-9 rounded-lg bg-zinc-100" />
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
                                          ? 'bg-red-800 text-white font-bold'
                                          : 'bg-zinc-100 text-zinc-800 border border-zinc-300 cursor-default'
                                      }`}
                                    >
                                      {entry.name}
                                    </button>
                                  ) : past ? (
                                    <div className="w-full h-9 px-2 rounded-lg bg-zinc-100/70 text-zinc-400 text-xs flex items-center justify-center">
                                      –
                                    </div>
                                  ) : (
                                    <button
                                      onClick={() => handleToggleSlot(day.iso, hour)}
                                      className="w-full h-9 px-2 rounded-lg border border-dashed border-zinc-300 hover:border-red-700 hover:bg-red-50 text-zinc-500 hover:text-red-800 text-xs transition"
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
                className="rounded-2xl bg-white/95 backdrop-blur-sm border border-zinc-200 shadow-sm p-6 space-y-4 sticky top-24"
              >
                <div className="flex items-center gap-2 text-red-800 font-bold">
                  <Plus className="w-5 h-5" />
                  <h2>Gebetsanliegen teilen</h2>
                </div>
                <p className="text-xs text-zinc-600">
                  Teile dein Anliegen mit der Community in Österreich, damit andere verbindlich
                  mitbeten.
                </p>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">Titel</label>
                  <input
                    type="text"
                    required
                    value={newReqTitle}
                    onChange={(e) => setNewReqTitle(e.target.value)}
                    placeholder="z.B. Heilung & Hoffnung für meine Stadt"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900 focus:outline-none focus:border-red-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Kategorie
                  </label>
                  <select
                    value={newReqCategory}
                    onChange={(e) => setNewReqCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900 focus:outline-none focus:border-red-800"
                  >
                    <option value="Erweckung & Land">Erweckung & Land</option>
                    <option value="Gemeinde & Einheit">Gemeinde & Einheit</option>
                    <option value="Junge Generation">Junge Generation</option>
                    <option value="Heilung & Familie">Heilung & Familie</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Beschreibung
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newReqDesc}
                    onChange={(e) => setNewReqDesc(e.target.value)}
                    placeholder="Wofür dürfen wir konkret beten?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900 focus:outline-none focus:border-red-800"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newReqAnon}
                    onChange={(e) => setNewReqAnon(e.target.checked)}
                    className="rounded border-zinc-300 text-red-800 focus:ring-red-800"
                  />
                  Anonym veröffentlichen
                </label>

                <button
                  type="submit"
                  disabled={submittingReq}
                  className="w-full py-3 rounded-xl bg-red-800 hover:bg-red-900 disabled:opacity-50 text-white font-bold text-sm transition shadow-sm"
                >
                  {submittingReq ? 'Wird gespeichert...' : 'Gebetsanliegen veröffentlichen'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-bold text-zinc-900">Aktuelle Gebetsanliegen</h1>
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
                          ? 'bg-red-800 text-white'
                          : 'bg-white/95 text-zinc-700 hover:bg-zinc-100 border border-zinc-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredRequests.length === 0 ? (
                <div className="rounded-2xl bg-white/95 border border-zinc-200 p-8 text-center text-zinc-500 text-sm">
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
                        className="rounded-2xl bg-white/95 backdrop-blur-sm border border-zinc-200 shadow-sm p-6 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-semibold">
                            {req.category}
                          </span>
                          <span className="text-xs text-zinc-500">
                            Von {req.author} · {req.date}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-zinc-900">{req.title}</h3>
                          <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                            {req.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                          <div className="text-xs text-zinc-600">
                            <span className="text-red-800 font-bold">
                              {req.supporters.length}
                            </span>{' '}
                            Beter stehen mit ein
                            {req.supporters.length > 0 && (
                              <span className="text-zinc-500">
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
                                ? 'bg-red-50 text-red-900 border border-red-300'
                                : 'bg-red-800 hover:bg-red-900 text-white'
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

        {/* TAB 4: DONATIONS (currently hidden in nav, kept ready for future setup) */}
        {activeTab === 'donate' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-semibold">
                <HandHeart className="w-4 h-4" />
                Reichweite für das Evangelium
              </span>
              <h1 className="text-3xl font-extrabold text-zinc-900">
                Unterstütze Prayer Revival in Österreich
              </h1>
              <p className="text-zinc-600 max-w-2xl mx-auto text-sm sm:text-base">
                Deine Spende hilft uns, noch mehr Christen in ganz Österreich zu erreichen,
                christliche Online-Kampagnen zu schalten und Gebetsmaterialien kostenlos
                bereitzustellen.
              </p>
            </div>

            <div className="rounded-2xl bg-white/95 border border-zinc-200 p-6 space-y-3 shadow-sm">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-zinc-900">Aktuelles Monatsziel: Österreichweite Reichweite</span>
                <span className="text-red-800">680 € / 1.000 €</span>
              </div>
              <div className="w-full h-3.5 bg-zinc-200 rounded-full overflow-hidden">
                <div className="h-full bg-red-800 w-[68%]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-xs text-zinc-600">
                <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
                  <strong className="text-red-800 block text-sm mb-1">60 % Werbung</strong>
                  Social-Media- & Suchmaschinen-Kampagnen in allen 9 Bundesländern.
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
                  <strong className="text-red-800 block text-sm mb-1">25 % Plattform</strong>
                  Hosting, Datenbank, Gebetserinnerungen & Weiterentwicklung der Webseite.
                </div>
                <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
                  <strong className="text-red-800 block text-sm mb-1">15 % Ressourcen</strong>
                  Kostenlose Gebetsleitfäden & Evangelisations-Material für Gemeinden.
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/95 border border-zinc-200 p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex justify-center">
                <div className="inline-flex rounded-xl bg-zinc-100 p-1 border border-zinc-200">
                  <button
                    onClick={() => setDonationType('monthly')}
                    className={`px-5 py-2 rounded-lg text-sm font-bold transition ${
                      donationType === 'monthly'
                        ? 'bg-red-800 text-white'
                        : 'text-zinc-700 hover:text-zinc-950'
                    }`}
                  >
                    Monatlicher Partner
                  </button>
                  <button
                    onClick={() => setDonationType('once')}
                    className={`px-5 py-2 rounded-lg text-sm font-bold transition ${
                      donationType === 'once'
                        ? 'bg-red-800 text-white'
                        : 'text-zinc-700 hover:text-zinc-950'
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
                        ? 'bg-red-800 text-white border-red-900'
                        : 'bg-zinc-50 text-zinc-900 border-zinc-200 hover:border-red-400'
                    }`}
                  >
                    {amt} €
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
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
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-red-800"
                />
              </div>

              {donationSubmitted ? (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm text-center space-y-1">
                  <p className="font-bold">
                    Vielen Dank für deine Unterstützung über{' '}
                    {customAmount ? `${customAmount} €` : `${donationAmount} €`} (
                    {donationType === 'monthly' ? 'monatlich' : 'einmalig'})!
                  </p>
                  <p className="text-xs text-red-800/80">
                    Hinweis: Hier wird im nächsten Schritt dein Spenden-Link hinterlegt.
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => setDonationSubmitted(true)}
                  className="w-full py-4 rounded-xl bg-red-800 hover:bg-red-900 text-white font-extrabold text-base transition shadow-md"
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
              <div className="max-w-md mx-auto rounded-2xl bg-white/95 backdrop-blur-sm border border-zinc-200 shadow-sm p-8 space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex items-center justify-center mx-auto">
                    <LogIn className="w-6 h-6" />
                  </div>
                  <h1 className="text-2xl font-bold text-zinc-900">
                    {authMode === 'login' ? 'Member Login' : 'Konto erstellen'}
                  </h1>
                  <p className="text-xs text-zinc-600">
                    Verfolge deine Gebetsstunden, verwalte deine Gebetszeiten und stehe für
                    Anliegen ein.
                  </p>
                </div>

                {/* Google Quick Login */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full py-3 px-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-300 font-bold text-sm flex items-center justify-center gap-3 transition"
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
                  <div className="border-t border-zinc-200 w-full" />
                  <span className="bg-white px-3 text-xs text-zinc-400">oder per E-Mail</span>
                  <div className="border-t border-zinc-200 w-full" />
                </div>

                {authNotice && (
                  <div
                    className={`p-3 rounded-xl text-xs border ${
                      authNotice.type === 'error'
                        ? 'bg-red-50 border-red-200 text-red-900'
                        : 'bg-zinc-100 border-zinc-300 text-zinc-900'
                    }`}
                  >
                    {authNotice.text}
                  </div>
                )}

                <form onSubmit={handleEmailAuth} className="space-y-4">
                  {authMode === 'register' && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 mb-1">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          placeholder="Dein Name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 mb-1">
                          Stadt / Bundesland
                        </label>
                        <input
                          type="text"
                          value={authCity}
                          onChange={(e) => setAuthCity(e.target.value)}
                          placeholder="z.B. Wien, Graz, Linz..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      E-Mail-Adresse
                    </label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="name@beispiel.at"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Passwort
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="Mindestens 6 Zeichen"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3 rounded-xl bg-red-800 hover:bg-red-900 disabled:opacity-50 text-white font-bold text-sm transition"
                  >
                    {authLoading
                      ? 'Bitte warten...'
                      : authMode === 'login'
                      ? 'Anmelden'
                      : 'Registrieren'}
                  </button>
                </form>

                <div className="pt-2 border-t border-zinc-200">
                  <p className="text-center text-xs text-zinc-600">
                    {authMode === 'login' ? 'Noch kein Konto?' : 'Bereits registriert?'}{' '}
                    <button
                      onClick={() => {
                        setAuthMode(authMode === 'login' ? 'register' : 'login');
                        setAuthNotice(null);
                      }}
                      className="text-red-800 font-semibold hover:underline"
                    >
                      {authMode === 'login' ? 'Jetzt registrieren' : 'Zum Login'}
                    </button>
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Profile Header */}
                <div className="rounded-2xl bg-white/95 border border-zinc-200 shadow-sm p-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-red-800 text-white font-extrabold text-xl flex items-center justify-center">
                      {userProfile.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-zinc-900">{userProfile.name}</h1>
                      <p className="text-xs text-zinc-500">
                        {userProfile.city} · {userProfile.email}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-300 text-xs font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    Abmelden
                  </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-white/95 border border-zinc-200 shadow-sm p-5">
                    <div className="flex items-center gap-2 text-red-800 text-xs font-bold uppercase">
                      <Clock className="w-4 h-4" />
                      Gebetsstunden gesamt
                    </div>
                    <p className="text-3xl font-extrabold text-zinc-900 mt-2">{totalUserHours}</p>
                    <p className="text-xs text-zinc-500 mt-1">
                      {userSlotsList.length} in der Gebetskette · {userTimerSessions} via Timer
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/95 border border-zinc-200 shadow-sm p-5">
                    <div className="flex items-center gap-2 text-red-800 text-xs font-bold uppercase">
                      <Heart className="w-4 h-4" />
                      Mitgetragene Anliegen
                    </div>
                    <p className="text-3xl font-extrabold text-zinc-900 mt-2">
                      {userSupportedRequests.length}
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">Aktive Fürbitte-Zusagen</p>
                  </div>

                  <div className="rounded-2xl bg-white/95 border border-zinc-200 shadow-sm p-5">
                    <div className="flex items-center gap-2 text-zinc-700 text-xs font-bold uppercase">
                      <Award className="w-4 h-4 text-red-800" />
                      Gebets-Status
                    </div>
                    <p className="text-xl font-extrabold text-zinc-900 mt-2">
                      {totalUserHours >= 5 ? 'Treuer Wächter' : 'Aktiver Beter'}
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">Für Erweckung in Österreich</p>
                  </div>
                </div>

                {/* Personal Slots & Supported Requests */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-white/95 border border-zinc-200 shadow-sm p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-bold text-zinc-900">Meine eingetragenen Gebetsstunden</h2>
                      <button
                        onClick={() => setActiveTab('chain')}
                        className="text-xs text-red-800 font-semibold hover:underline"
                      >
                        + Weitere Stunde wählen
                      </button>
                    </div>

                    {userSlotsList.length === 0 ? (
                      <p className="text-sm text-zinc-500">
                        Du hast diese Woche noch keine Gebetsstunde eingetragen.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {userSlotsList.map((s) => (
                          <div
                            key={s.key}
                            className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-between text-sm"
                          >
                            <div>
                              <span className="font-bold text-zinc-900">
                                {s.dayName}, {s.formattedDate}
                              </span>
                              <span className="text-red-800 font-mono font-semibold ml-2">
                                {String(s.hour).padStart(2, '0')}:00 –{' '}
                                {String((s.hour + 1) % 24).padStart(2, '0')}:00
                              </span>
                            </div>
                            <button
                              onClick={() => handleToggleSlot(s.iso, s.hour)}
                              className="text-xs text-red-800 font-medium hover:underline"
                            >
                              Entfernen
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl bg-white/95 border border-zinc-200 shadow-sm p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-bold text-zinc-900">Anliegen, für die ich bete</h2>
                      <button
                        onClick={() => setActiveTab('requests')}
                        className="text-xs text-red-800 font-semibold hover:underline"
                      >
                        Alle ansehen
                      </button>
                    </div>

                    {userSupportedRequests.length === 0 ? (
                      <p className="text-sm text-zinc-500">
                        Du hast dich noch bei keinem Gebetsanliegen eingetragen.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {userSupportedRequests.map((r) => (
                          <div
                            key={r.id}
                            className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1"
                          >
                            <div className="text-xs text-red-800 font-semibold">
                              {r.category}
                            </div>
                            <div className="text-sm font-bold text-zinc-900">{r.title}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 60-Minute Prayer Focus Timer & Guide */}
                <div className="rounded-2xl bg-white/95 border border-zinc-200 shadow-sm p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-red-800 text-xs font-bold uppercase">
                        <BookOpen className="w-4 h-4" />
                        Gebets-Fokus-Timer & Leitfaden (60 Minuten)
                      </div>
                      <h2 className="text-xl font-bold text-zinc-900 mt-1">
                        Deine Gebetsstunde gestalten
                      </h2>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-3xl font-extrabold text-red-800 bg-zinc-50 px-4 py-2 rounded-xl border border-zinc-300">
                        {formatTimer(secondsLeft)}
                      </span>
                      <button
                        onClick={() => setTimerRunning(!timerRunning)}
                        className="p-3 rounded-xl bg-red-800 hover:bg-red-900 text-white transition"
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
                        className="p-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-300 transition"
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
                        className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2"
                      >
                        <h3 className="font-bold text-sm text-red-900">{step.title}</h3>
                        <p className="text-xs italic text-zinc-500">{step.verse}</p>
                        <ul className="list-disc list-inside text-xs text-zinc-700 space-y-1 pt-1">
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
        <div className="fixed inset-0 z-50 bg-zinc-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmGuestSlot}
            className="max-w-md w-full rounded-2xl bg-white border border-zinc-200 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-zinc-900">Gebetsstunde eintragen</h3>
              <button
                type="button"
                onClick={() => setGuestModalSlot(null)}
                className="text-zinc-500 hover:text-zinc-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-zinc-600">
              Datum: <strong className="text-zinc-900">{guestModalSlot.dayIso}</strong> · Uhrzeit:{' '}
              <strong className="text-zinc-900">
                {String(guestModalSlot.hour).padStart(2, '0')}:00 –{' '}
                {String((guestModalSlot.hour + 1) % 24).padStart(2, '0')}:00 Uhr
              </strong>
            </p>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Dein Name (oder Vorname + Initial)
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="z.B. Andreas S."
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Stadt / Bundesland
              </label>
              <input
                type="text"
                value={guestCity}
                onChange={(e) => setGuestCity(e.target.value)}
                placeholder="z.B. Wien"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-zinc-900"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setGuestModalSlot(null)}
                className="flex-1 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-sm font-semibold"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                disabled={submittingSlot}
                className="flex-1 py-2.5 rounded-xl bg-red-800 hover:bg-red-900 text-white text-sm font-bold"
              >
                {submittingSlot ? 'Speichert...' : 'Verbindlich eintragen'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-200/90 bg-white/95 backdrop-blur-sm py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <ShieldCheck className="w-4 h-4 text-red-800 shrink-0" />
            <span className="font-medium text-zinc-800">
              Prayer Revival Österreich · Gemeinsam im Gebet für Erweckung
            </span>
            <span className="text-zinc-700">
              <CrossEqualsHeart className="h-5 w-auto inline-block align-middle" />
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('imprint')}
              className="hover:text-red-800 transition-colors underline underline-offset-4"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-red-800 transition-colors underline underline-offset-4"
            >
              Datenschutzerklärung
            </button>
            <span className="text-zinc-500">prayer-revival.at</span>
          </div>
        </div>
      </footer>

      {/* Rechtliches Modal: Impressum & Datenschutz */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 backdrop-blur-sm p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8 text-zinc-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4 mb-5">
              <h2 className="text-xl sm:text-2xl font-bold text-red-800">
                {legalModal === 'imprint'
                  ? 'Impressum & Offenlegung'
                  : 'Datenschutzerklärung (DSGVO)'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950 transition-colors"
              >
                Schließen ✕
              </button>
            </div>

            {legalModal === 'imprint' ? (
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700">
                <div>
                  <h3 className="font-semibold text-zinc-900 mb-1">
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
                  <h3 className="font-semibold text-zinc-900 mb-1">Kontakt</h3>
                  <p>
                    E-Mail:{' '}
                    <a
                      href="mailto:andreastoaca@gmail.com"
                      className="text-red-800 font-medium hover:underline"
                    >
                      andreastoaca@gmail.com
                    </a>
                    <br />
                    Webseite: https://prayer-revival.at
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-zinc-900 mb-1">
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
                  <h3 className="font-semibold text-zinc-900 mb-1">Haftung für Inhalte</h3>
                  <p>
                    Die Inhalte dieser Webseite wurden mit größter Sorgfalt erstellt.
                    Für die Richtigkeit, Vollständigkeit und Aktualität der von Nutzern
                    eingereichten Gebetsanliegen und Beiträge wird keine Gewähr
                    übernommen.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700">
                <div>
                  <h3 className="font-semibold text-zinc-900 mb-1">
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
                  <h3 className="font-semibold text-zinc-900 mb-1">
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
                  <h3 className="font-semibold text-zinc-900 mb-1">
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
                  <h3 className="font-semibold text-zinc-900 mb-1">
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

            <div className="mt-6 pt-4 border-t border-zinc-200 flex gap-3">
              <button
                type="button"
                onClick={() => setLegalModal('imprint')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  legalModal === 'imprint'
                    ? 'bg-red-800 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                Impressum
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  legalModal === 'privacy'
                    ? 'bg-red-800 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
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
