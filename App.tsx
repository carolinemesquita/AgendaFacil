import { FormEvent, useEffect, useRef, useState } from "react";

type IconName =
  | "calendar"
  | "clock"
  | "grid"
  | "people"
  | "settings"
  | "plus"
  | "chevronLeft"
  | "chevronRight"
  | "search"
  | "bell"
  | "more"
  | "close"
  | "check";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    calendar: (
      <>
        <path d="M6 2v4M18 2v4M3 9h18" />
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="m8 15 2 2 5-5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    people: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63 1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.64a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9 1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </>
    ),
    close: <path d="M18 6 6 18M6 6l12 12" />,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Dados e datas                                                       */
/* ------------------------------------------------------------------ */

type Color = "sage" | "peach" | "blue" | "violet";

type Appointment = {
  id: string;
  date: string; // AAAA-MM-DD (data local)
  time: string; // HH:MM
  end: string; // HH:MM
  name: string;
  service: string;
  duration: number; // minutos
  color: Color;
  notes?: string;
};

const services = [
  { name: "Aula de conversação", duration: 45 },
  { name: "Inglês para negócios", duration: 60 },
  { name: "Revisão para prova", duration: 45 },
  { name: "Gramática essencial", duration: 60 },
];
const colors: Color[] = ["sage", "peach", "blue", "violet"];
const weekdayShort = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const weekdayLong = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];
const months = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];
// Meta de horas de aula por semana usada na barra "Carga horária semanal".
const WEEKLY_HOURS_GOAL = 25;
// As aulas ficam salvas no navegador (localStorage). Para salvar num banco de
// verdade, é aqui que entraria o Supabase.
const STORAGE_KEY = "agendafacil:aulas";

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function fromKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addDays(date: Date, days: number) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  result.setDate(result.getDate() + days);
  return result;
}
// Semana começando na segunda-feira, como no protótipo.
function startOfWeek(date: Date) {
  return addDays(date, -((date.getDay() + 6) % 7));
}
const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};
const fromMinutes = (total: number) => `${pad(Math.floor(total / 60) % 24)}:${pad(total % 60)}`;
function startsAt(a: Appointment) {
  const d = fromKey(a.date);
  d.setMinutes(toMinutes(a.time));
  return d;
}
function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const longDate = (d: Date) => `${weekdayLong[d.getDay()]}, ${d.getDate()} de ${months[d.getMonth()]}`;
const shortDate = (d: Date) => `${d.getDate()} ${months[d.getMonth()].slice(0, 3)}`;
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const sortAppointments = (list: Appointment[]) =>
  [...list].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function greeting(now: Date) {
  const h = now.getHours();
  return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
}

// Lembrete automático: X minutos antes de cada aula (com o site aberto).
const REMINDER_LEAD_MIN = 15;
// Ao marcar uma aula que começa dentro deste prazo, o lembrete aparece na hora
// (é o que mostra a notificação na demonstração).
const INSTANT_REMINDER_MIN = 60;

// Aulas de exemplo para a demonstração, sempre a partir de agora: a primeira
// começa daqui a ~1h30, para não roubar o lembrete da aula marcada ao vivo.
function sampleAppointments(): Appointment[] {
  const now = new Date();
  let day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let start = Math.ceil((now.getHours() * 60 + now.getMinutes() + 90) / 5) * 5;
  if (start < 8 * 60) start = 9 * 60;
  if (start > 17 * 60) {
    day = addDays(day, 1);
    start = 9 * 60;
  }
  const examples = [
    ["Lucas Ferreira", "Aula de conversação"],
    ["Beatriz Lima", "Inglês para negócios"],
    ["Rafael Mendes", "Revisão para prova"],
    ["Sofia Carvalho", "Gramática essencial"],
  ];
  return examples.map(([name, service], i) => {
    const duration = services.find((s) => s.name === service)!.duration;
    const time = fromMinutes(start + i * 90);
    return {
      id: `exemplo-${i}`,
      date: toKey(day),
      time,
      end: fromMinutes(toMinutes(time) + duration),
      name,
      service,
      duration,
      color: colors[i % colors.length],
    };
  });
}

function loadAppointments(): Appointment[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (Array.isArray(saved)) {
      const list = saved as Appointment[];
      // Se só sobraram exemplos antigos (já passados), gera exemplos novos.
      const onlyOldExamples =
        list.length > 0 &&
        list.every((a) => a.id.startsWith("exemplo-")) &&
        list.every((a) => startsAt(a).getTime() < Date.now());
      if (!onlyOldExamples) return list;
    }
  } catch {
    // Sem acesso ao armazenamento: segue com os exemplos.
  }
  return sampleAppointments();
}

function relativeLabel(a: Appointment, now: Date) {
  const min = Math.round((startsAt(a).getTime() - now.getTime()) / 60000);
  if (min <= 0) return "agora";
  if (min < 60) return `em ${min} min`;
  if (a.date === toKey(now)) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return m ? `em ${h}h${pad(m)}` : `em ${h}h`;
  }
  if (a.date === toKey(addDays(now, 1))) return "amanhã";
  return shortDate(fromKey(a.date));
}

function reminderText(next: Appointment | undefined, now: Date) {
  if (!next) {
    return {
      title: "Nenhuma aula próxima",
      body: "Use “Nova aula” para marcar a próxima aula.",
    };
  }
  const min = Math.round((startsAt(next).getTime() - now.getTime()) / 60000);
  const title =
    min <= 0
      ? "Sua aula está começando"
      : min < 60
        ? `Aula em ${plural(min, "minuto", "minutos")}`
        : `Próxima aula ${relativeLabel(next, now)}`;
  return { title, body: `${next.name} · ${next.service} às ${next.time}` };
}

// Notificação do sistema (celular/computador). Só funciona em https ou localhost
// e depois que a pessoa permite notificações para o site.
async function sendSystemNotification(text: { title: string; body: string }, askPermission: boolean) {
  if (!("Notification" in window)) return;
  try {
    let permission = Notification.permission;
    if (permission === "default" && askPermission) {
      permission = await Notification.requestPermission();
    }
    if (permission === "granted") {
      new Notification(`AgendaFácil · ${text.title}`, {
        body: text.body,
        icon: "/favicon.png",
        tag: "agendafacil-lembrete",
      });
    }
  } catch {
    // Alguns navegadores (ex.: Android) não permitem criar notificações assim.
  }
}

function ReminderToast({
  text,
  onClose,
  onOpen,
}: {
  text: { title: string; body: string };
  onClose: () => void;
  onOpen: () => void;
}) {
  return (
    <div className="reminder-toast" role="status" aria-live="polite">
      <div className="reminder-head">
        <span className="brand-mark reminder-icon">
          <span />
        </span>
        <strong>AgendaFácil</strong>
        <small>agora</small>
        <button className="reminder-close" onClick={onClose} aria-label="Dispensar lembrete">
          <Icon name="close" size={15} />
        </button>
      </div>
      <div className="reminder-body">
        <span className="reminder-bell">
          <Icon name="bell" size={17} />
        </span>
        <div>
          <h3>{text.title}</h3>
          <p>{text.body}</p>
        </div>
      </div>
      <div className="reminder-actions">
        <button onClick={onClose}>Dispensar</button>
        <button className="primary" onClick={onOpen}>
          Ver aula
        </button>
      </div>
      <i className="reminder-timer" />
    </div>
  );
}

type FormState = { name: string; service: string; date: string; time: string; notes: string };

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const todayKey = toKey(now);

  const [appointments, setAppointments] = useState<Appointment[]>(loadAppointments);
  const [selectedKey, setSelectedKey] = useState(() => {
    // Abre no dia da próxima aula (normalmente hoje).
    const next = sortAppointments(loadAppointments()).find((a) => startsAt(a) > new Date());
    return next?.date ?? toKey(new Date());
  });
  const [showModal, setShowModal] = useState(false);
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({ name: "", service: "", date: "", time: "10:00", notes: "" });
  const [formError, setFormError] = useState("");
  const [showReminder, setShowReminder] = useState(false);
  const [reminderFor, setReminderFor] = useState<string | null>(null);
  const [unread, setUnread] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);
  // Aulas que já tiveram lembrete, para não repetir.
  const notified = useRef(new Set<string>());

  // Atualiza o relógio a cada 30 s ("em 24 min", saudação etc.).
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  // Salva as aulas no navegador sempre que a lista muda.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Navegador sem armazenamento (ex.: janela anônima restrita).
    }
  }, [appointments]);

  const sorted = sortAppointments(appointments);
  const selectedDate = fromKey(selectedKey);
  const weekStart = startOfWeek(selectedDate);
  const week = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const weekKeys = week.map(toKey);
  const daysWithClasses = new Set(appointments.map((a) => a.date));

  const todayCount = appointments.filter((a) => a.date === todayKey).length;
  const dayAppointments = sorted.filter((a) => a.date === selectedKey);
  const visibleAppointments = dayAppointments.filter((a) =>
    `${a.name} ${a.service}`.toLowerCase().includes(search.toLowerCase()),
  );
  const next = sorted.find((a) => startsAt(a) > now);

  // Resumo da semana mostrada na faixa de dias.
  const weekAppointments = appointments.filter((a) => weekKeys.includes(a.date));
  const prevWeekKeys = week.map((d) => toKey(addDays(d, -7)));
  const prevWeekCount = appointments.filter((a) => prevWeekKeys.includes(a.date)).length;
  const weekHours = weekAppointments.reduce((sum, a) => sum + a.duration, 0) / 60;
  const weekLoad = Math.min(100, Math.round((weekHours / WEEKLY_HOURS_GOAL) * 100));
  const weekEnd = week[6];
  const weekRange = `${shortDate(weekStart)} – ${shortDate(weekEnd)}`;

  let trend: React.ReactNode;
  if (prevWeekCount === 0) {
    trend = weekAppointments.length ? "Nenhuma aula na semana anterior" : "Nenhuma aula marcada nesta semana";
  } else {
    const change = Math.round(((weekAppointments.length - prevWeekCount) / prevWeekCount) * 100);
    trend = (
      <>
        <span>
          {change >= 0 ? "↑" : "↓"} {Math.abs(change)}%
        </span>{" "}
        desde a semana passada
      </>
    );
  }

  const reminderAppointment = appointments.find((a) => a.id === reminderFor);
  const reminder = reminderText(reminderAppointment, now);

  function showReminderFor(appointment: Appointment | undefined, askPermission: boolean) {
    if (appointment) notified.current.add(appointment.id);
    setReminderFor(appointment?.id ?? null);
    setShowReminder(false);
    window.clearTimeout(hideTimer.current);
    // Pequeno atraso para a animação de entrada tocar de novo.
    window.setTimeout(() => setShowReminder(true), 60);
    hideTimer.current = window.setTimeout(() => setShowReminder(false), 12000);
    setUnread(true);
    if (appointment) void sendSystemNotification(reminderText(appointment, new Date()), askPermission);
  }

  function closeReminder() {
    window.clearTimeout(hideTimer.current);
    setShowReminder(false);
    setUnread(false);
  }

  // Confere a agenda a cada atualização do relógio: aula começando em até
  // REMINDER_LEAD_MIN minutos e ainda sem lembrete → mostra o lembrete.
  const showReminderRef = useRef(showReminderFor);
  showReminderRef.current = showReminderFor;
  useEffect(() => {
    if (showModal) return;
    const due = sortAppointments(appointments).find((a) => {
      const min = (startsAt(a).getTime() - now.getTime()) / 60000;
      return min > 0 && min <= REMINDER_LEAD_MIN && !notified.current.has(a.id);
    });
    if (due) showReminderRef.current(due, false);
  }, [now, appointments, showModal]);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  function goToDate(key: string) {
    setSelectedKey(key);
    setMenuFor(null);
  }

  function openModal() {
    setForm({ name: "", service: "", date: selectedKey < todayKey ? todayKey : selectedKey, time: "10:00", notes: "" });
    setFormError("");
    setConfirmed(null);
    setShowModal(true);
  }

  function submitAppointment(event: FormEvent) {
    event.preventDefault();
    const name = form.name.trim().replace(/\s+/g, " ");
    const service = services.find((s) => s.name === form.service);
    if (!name || !service || !form.date || !form.time) {
      setFormError("Preencha o nome do aluno, o tipo de aula, a data e o horário.");
      return;
    }
    const start = toMinutes(form.time);
    const end = start + service.duration;
    if (end > 24 * 60) {
      setFormError("A aula precisa terminar até meia-noite.");
      return;
    }
    // Evita horários em conflito (o problema principal da professora).
    const conflict = sorted.find(
      (a) => a.date === form.date && start < toMinutes(a.end) && toMinutes(a.time) < end,
    );
    if (conflict) {
      setFormError(
        `Conflito de horário: já existe aula com ${conflict.name} das ${conflict.time} às ${conflict.end}.`,
      );
      return;
    }

    const appointment: Appointment = {
      id: newId(),
      date: form.date,
      time: form.time,
      end: fromMinutes(end),
      name,
      service: service.name,
      duration: service.duration,
      color: colors[appointments.length % colors.length],
      notes: form.notes.trim() || undefined,
    };
    // Pede permissão de notificação aqui, porque o navegador só deixa pedir
    // logo depois de um clique.
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }

    setAppointments((list) => [...list, appointment]);
    setSearch("");
    goToDate(form.date);
    setConfirmed(name);
    window.setTimeout(() => {
      setConfirmed(null);
      setShowModal(false);
      // Aula começando em breve → lembrete na hora.
      const minutesAway = (startsAt(appointment).getTime() - Date.now()) / 60000;
      if (minutesAway > 0 && minutesAway <= INSTANT_REMINDER_MIN) {
        showReminderFor(appointment, false);
      }
    }, 1500);
  }

  function removeAppointment(id: string) {
    setAppointments((list) => list.filter((a) => a.id !== id));
    setMenuFor(null);
  }

  const isToday = selectedKey === todayKey;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <span />
          </span>
          <span>AgendaFácil</span>
        </div>

        <nav className="main-nav" aria-label="Navegação principal">
          <button className="nav-item">
            <Icon name="grid" />
            <span>Visão geral</span>
          </button>
          <button className="nav-item active">
            <Icon name="calendar" />
            <span>Agenda</span>
            <span className="nav-indicator" />
          </button>
          <button className="nav-item">
            <Icon name="people" />
            <span>Alunos</span>
          </button>
          <button className="nav-item">
            <Icon name="clock" />
            <span>Tipos de aula</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Icon name="settings" />
            <span>Configurações</span>
          </button>
          <div className="profile-card">
            <div className="avatar avatar-photo">JC</div>
            <div>
              <strong>Juliana Cargnelutti</strong>
              <small>Professora de inglês</small>
            </div>
            <Icon name="more" size={18} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-logo brand-mark" aria-label="Abrir menu">
            <span />
          </button>
          <div className="search-wrap">
            <Icon name="search" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar aulas ou alunos..."
              aria-label="Buscar aulas ou alunos"
            />
            <kbd>⌘ K</kbd>
          </div>
          <button
            className="icon-button notification"
            aria-label="Demonstração de lembrete"
            title="Demonstração de lembrete"
            onClick={() => showReminderFor(next, true)}
          >
            <Icon name="bell" size={19} />
            {unread && <i />}
          </button>
          <button className="new-button" onClick={openModal}>
            <Icon name="plus" size={18} />
            Nova aula
          </button>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">MINHAS AULAS</p>
              <h1>{greeting(now)}, Juliana</h1>
              <p className="subtitle">
                {todayCount
                  ? `Você tem ${plural(todayCount, "aula marcada", "aulas marcadas")} para hoje.`
                  : "Você não tem aulas marcadas para hoje."}
              </p>
            </div>
            <div className="date-controls">
              <button className="today-button" onClick={() => goToDate(todayKey)}>
                Hoje
              </button>
              <button
                className="icon-button"
                aria-label="Semana anterior"
                onClick={() => goToDate(toKey(addDays(selectedDate, -7)))}
              >
                <Icon name="chevronLeft" size={18} />
              </button>
              <button
                className="icon-button"
                aria-label="Próxima semana"
                onClick={() => goToDate(toKey(addDays(selectedDate, 7)))}
              >
                <Icon name="chevronRight" size={18} />
              </button>
              <strong>
                {capitalize(months[selectedDate.getMonth()])} de {selectedDate.getFullYear()}
              </strong>
            </div>
          </div>

          <div className="week-strip">
            {week.map((day) => {
              const key = toKey(day);
              return (
                <button
                  key={key}
                  className={`day ${selectedKey === key ? "selected" : ""} ${key === todayKey ? "today" : ""}`}
                  onClick={() => goToDate(key)}
                  aria-label={`${longDate(day)}${key === todayKey ? " (hoje)" : ""}`}
                >
                  <span>{weekdayShort[day.getDay()]}</span>
                  <strong>{day.getDate()}</strong>
                  {daysWithClasses.has(key) && <i />}
                </button>
              );
            })}
          </div>

          <div className="dashboard-grid">
            <section className="schedule-card">
              <div className="section-title">
                <div>
                  <h2>
                    {isToday
                      ? "Aulas de hoje"
                      : `Aulas de ${selectedDate.getDate()} de ${months[selectedDate.getMonth()]}`}
                  </h2>
                  <p>{longDate(selectedDate)}</p>
                </div>
                <button className="filter-button" onClick={openModal}>
                  Marcar aula <Icon name="chevronRight" size={15} />
                </button>
              </div>

              <div className="appointment-list">
                {dayAppointments.length === 0 ? (
                  <div className="empty-state">
                    <span>
                      <Icon name="calendar" size={24} />
                    </span>
                    <h3>Seu dia está livre</h3>
                    <p>Nenhuma aula foi marcada para esta data.</p>
                    <button onClick={openModal}>Marcar aula</button>
                  </div>
                ) : visibleAppointments.length === 0 ? (
                  <div className="empty-state">
                    <h3>Nenhuma aula encontrada</h3>
                    <p>Tente buscar outro aluno ou tipo de aula.</p>
                  </div>
                ) : (
                  visibleAppointments.map((appointment, index) => (
                    <article className="appointment" key={appointment.id}>
                      <div className="time">
                        <strong>{appointment.time}</strong>
                        <span>{appointment.end}</span>
                      </div>
                      <div className="timeline">
                        <span className={`dot ${appointment.color}`} />
                        {index < visibleAppointments.length - 1 && <i />}
                      </div>
                      <div className={`appointment-body ${appointment.color}`}>
                        <div className={`avatar ${appointment.color}`}>{initials(appointment.name)}</div>
                        <div className="appointment-info">
                          <h3>{appointment.name}</h3>
                          <p>
                            {appointment.service} · {appointment.duration} min
                            {appointment.notes ? ` · ${appointment.notes}` : ""}
                          </p>
                        </div>
                        <span className="status">
                          {startsAt(appointment) < now ? "Concluída" : "Confirmada"}
                        </span>
                        <button
                          className="more-button"
                          aria-label={`Opções para ${appointment.name}`}
                          aria-expanded={menuFor === appointment.id}
                          onClick={() => setMenuFor(menuFor === appointment.id ? null : appointment.id)}
                        >
                          <Icon name="more" size={19} />
                        </button>
                        {menuFor === appointment.id && (
                          <div className="row-menu">
                            <button onClick={() => removeAppointment(appointment.id)}>
                              <Icon name="close" size={14} />
                              Remover aula
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>

            <aside className="insights">
              <section className="next-card">
                <div className="next-label">
                  <span>
                    <Icon name="clock" size={15} />A SEGUIR
                  </span>
                  {next && <small>{relativeLabel(next, now)}</small>}
                </div>
                {next ? (
                  <>
                    <div className="next-time">
                      <strong>{next.time}</strong>
                      <span>— {next.end}</span>
                    </div>
                    <h3>{next.service}</h3>
                    <div className="client-row">
                      <div className={`avatar ${next.color}`}>{initials(next.name)}</div>
                      <div>
                        <strong>{next.name}</strong>
                        <small>
                          {next.date === todayKey ? "Hoje" : capitalize(longDate(fromKey(next.date)))}
                        </small>
                      </div>
                    </div>
                    <button className="view-button" onClick={() => goToDate(next.date)}>
                      Ver detalhes da aula <Icon name="chevronRight" size={17} />
                    </button>
                  </>
                ) : (
                  <>
                    <h3 className="next-empty">Nenhuma aula marcada daqui pra frente.</h3>
                    <button className="view-button" onClick={openModal}>
                      Marcar aula <Icon name="chevronRight" size={17} />
                    </button>
                  </>
                )}
              </section>

              <section className="stats-card">
                <div className="section-title compact">
                  <div>
                    <h2>{weekKeys.includes(todayKey) ? "Esta semana" : "Semana selecionada"}</h2>
                    <p>{weekRange}</p>
                  </div>
                  <button className="more-button" aria-label="Mais opções">
                    <Icon name="more" size={19} />
                  </button>
                </div>
                <div className="stat-row">
                  <div>
                    <span>Aulas</span>
                    <strong>{weekAppointments.length}</strong>
                  </div>
                  <div>
                    <span>Horas de aula</span>
                    <strong>{weekHours.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}</strong>
                  </div>
                </div>
                <div className="capacity-label">
                  <span>Carga horária semanal</span>
                  <strong>{weekLoad}%</strong>
                </div>
                <div className="progress">
                  <i style={{ width: `${weekLoad}%` }} />
                </div>
                <p className="trend">{trend}</p>
              </section>
            </aside>
          </div>
        </section>
      </main>

      {showReminder && (
        <ReminderToast
          text={reminder}
          onClose={closeReminder}
          onOpen={() => {
            closeReminder();
            setSearch("");
            if (reminderAppointment) goToDate(reminderAppointment.date);
            else openModal();
          }}
        />
      )}

      {showModal && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            {confirmed ? (
              <div className="success-state">
                <span>
                  <Icon name="check" size={28} />
                </span>
                <h2>Aula marcada</h2>
                <p>A aula com {confirmed} foi adicionada à sua agenda.</p>
              </div>
            ) : (
              <>
                <div className="modal-head">
                  <div>
                    <p className="eyebrow">NOVA AULA</p>
                    <h2 id="modal-title">Marcar uma aula</h2>
                  </div>
                  <button className="icon-button" onClick={() => setShowModal(false)} aria-label="Fechar">
                    <Icon name="close" size={19} />
                  </button>
                </div>
                <form onSubmit={submitAppointment}>
                  <label>
                    Nome do aluno
                    <input
                      required
                      autoFocus
                      placeholder="Digite o nome do aluno"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Tipo de aula
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                    >
                      <option value="" disabled>
                        Escolha o tipo de aula
                      </option>
                      {services.map((s) => (
                        <option key={s.name} value={s.name}>
                          {s.name} ({s.duration} min)
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="form-grid">
                    <label>
                      Data
                      <input
                        required
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                      />
                    </label>
                    <label>
                      Horário de início
                      <input
                        required
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                      />
                    </label>
                  </div>
                  <label>
                    Observações
                    <textarea
                      placeholder="Tema da aula, nível e materiais necessários..."
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    />
                  </label>
                  {formError && (
                    <p className="form-error" role="alert">
                      {formError}
                    </p>
                  )}
                  <div className="modal-actions">
                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => setShowModal(false)}
                    >
                      Cancelar
                    </button>
                    <button type="submit" className="submit-button">
                      Marcar aula
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
