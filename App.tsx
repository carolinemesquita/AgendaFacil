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
/* Tipos de dados                                                      */
/* ------------------------------------------------------------------ */

type Color = "sage" | "peach" | "blue" | "violet";
type View = "overview" | "agenda" | "students" | "services" | "profile";

type Appointment = {
  id: string;
  date: string; // AAAA-MM-DD (data local)
  time: string; // HH:MM
  end: string; // HH:MM
  name: string; // nome do aluno
  service: string; // nome do tipo de aula
  duration: number; // minutos
  color: Color;
  notes?: string;
};

type Student = {
  id: string;
  name: string;
  level: string;
  phone: string;
  email: string;
  notes: string;
};

type Service = {
  id: string;
  name: string;
  duration: number; // minutos
  price: number; // reais
  description: string;
};

type Profile = {
  name: string;
  role: string;
  email: string;
  phone: string;
  bio: string;
  reminderLead: number; // minutos antes da aula
};

/* ------------------------------------------------------------------ */
/* Dados iniciais (exemplos da demonstração)                           */
/* ------------------------------------------------------------------ */

const defaultServices: Service[] = [
  {
    id: "tipo-1",
    name: "Aula de conversação",
    duration: 45,
    price: 90,
    description: "Prática de fala e escuta com temas do dia a dia.",
  },
  {
    id: "tipo-2",
    name: "Inglês para negócios",
    duration: 60,
    price: 120,
    description: "Reuniões, e-mails e apresentações em inglês.",
  },
  {
    id: "tipo-3",
    name: "Revisão para prova",
    duration: 45,
    price: 100,
    description: "Revisão focada no conteúdo da próxima prova.",
  },
  {
    id: "tipo-4",
    name: "Gramática essencial",
    duration: 60,
    price: 90,
    description: "Estruturas básicas explicadas passo a passo.",
  },
];

const defaultStudents: Student[] = [
  { id: "aluno-1", name: "Lucas Ferreira", level: "Intermediário", phone: "", email: "", notes: "" },
  { id: "aluno-2", name: "Beatriz Lima", level: "Avançado", phone: "", email: "", notes: "" },
  { id: "aluno-3", name: "Rafael Mendes", level: "Básico", phone: "", email: "", notes: "" },
  { id: "aluno-4", name: "Sofia Carvalho", level: "Intermediário", phone: "", email: "", notes: "" },
];

const defaultProfile: Profile = {
  name: "Juliana Cargnelutti",
  role: "Professora de inglês",
  email: "",
  phone: "",
  bio: "",
  reminderLead: 15,
};

const levels = ["Básico", "Intermediário", "Avançado"];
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
// Ao marcar uma aula que começa dentro deste prazo, o lembrete aparece na hora
// (é o que mostra a notificação na demonstração).
const INSTANT_REMINDER_MIN = 60;

// Tudo fica salvo no navegador (localStorage). Para salvar num banco de
// verdade, é aqui que entraria o Supabase.
const KEYS = {
  appointments: "agendafacil:aulas",
  students: "agendafacil:alunos",
  services: "agendafacil:tipos",
  profile: "agendafacil:perfil",
};

const navItems: { view: View; label: string; icon: IconName }[] = [
  { view: "overview", label: "Visão geral", icon: "grid" },
  { view: "agenda", label: "Agenda", icon: "calendar" },
  { view: "students", label: "Alunos", icon: "people" },
  { view: "services", label: "Tipos de aula", icon: "clock" },
];

/* ------------------------------------------------------------------ */
/* Funções de apoio                                                    */
/* ------------------------------------------------------------------ */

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
const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
const cleanName = (s: string) => s.trim().replace(/\s+/g, " ");
const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function greeting(now: Date) {
  const h = now.getHours();
  return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
}

function loadSaved<T>(key: string, fallback: () => T): T {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    if (saved !== null) return saved as T;
  } catch {
    // Sem acesso ao armazenamento: usa os exemplos.
  }
  return fallback();
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Navegador sem armazenamento (ex.: janela anônima restrita).
  }
}

// Aulas de exemplo, sempre a partir de agora: a primeira começa daqui a ~1h30,
// para não roubar o lembrete da aula marcada ao vivo na apresentação.
function sampleAppointments(): Appointment[] {
  const now = new Date();
  let day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let start = Math.ceil((now.getHours() * 60 + now.getMinutes() + 90) / 5) * 5;
  if (start < 8 * 60) start = 9 * 60;
  if (start > 17 * 60) {
    day = addDays(day, 1);
    start = 9 * 60;
  }
  return defaultStudents.map((student, i) => {
    const service = defaultServices[i % defaultServices.length];
    const time = fromMinutes(start + i * 90);
    return {
      id: `exemplo-${i}`,
      date: toKey(day),
      time,
      end: fromMinutes(toMinutes(time) + service.duration),
      name: student.name,
      service: service.name,
      duration: service.duration,
      color: colors[i % colors.length],
    };
  });
}

function loadAppointments(): Appointment[] {
  const list = loadSaved<Appointment[] | null>(KEYS.appointments, () => null);
  if (Array.isArray(list)) {
    // Se só sobraram exemplos antigos (já passados), gera exemplos novos.
    const onlyOldExamples =
      list.length > 0 &&
      list.every((a) => a.id.startsWith("exemplo-")) &&
      list.every((a) => startsAt(a).getTime() < Date.now());
    if (!onlyOldExamples) return list;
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

function dateLabel(a: Appointment, now: Date) {
  if (a.date === toKey(now)) return "Hoje";
  if (a.date === toKey(addDays(now, 1))) return "Amanhã";
  return capitalize(longDate(fromKey(a.date)));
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

/* ------------------------------------------------------------------ */
/* Componentes pequenos                                                */
/* ------------------------------------------------------------------ */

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

function Modal({
  eyebrow,
  title,
  onClose,
  children,
}: {
  eyebrow: string;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Fechar">
            <Icon name="close" size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

type AppointmentForm = { name: string; service: string; date: string; time: string; notes: string };
type StudentForm = Omit<Student, "id">;
type ServiceForm = { name: string; duration: string; price: string; description: string };

const emptyStudent: StudentForm = { name: "", level: "Básico", phone: "", email: "", notes: "" };
const emptyService: ServiceForm = { name: "", duration: "60", price: "", description: "" };

/* ------------------------------------------------------------------ */
/* Aplicativo                                                          */
/* ------------------------------------------------------------------ */

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const todayKey = toKey(now);

  const [view, setView] = useState<View>("agenda");
  const [menuOpen, setMenuOpen] = useState(false);

  const [appointments, setAppointments] = useState<Appointment[]>(loadAppointments);
  const [students, setStudents] = useState<Student[]>(() => {
    const list = loadSaved<Student[]>(KEYS.students, () => defaultStudents);
    // Alunos que já têm aula marcada (de versões anteriores) entram na lista.
    const missing = Array.from(new Set(loadAppointments().map((a) => a.name))).filter(
      (name) => !list.some((s) => sameName(s.name, name)),
    );
    return [...list, ...missing.map((name, i) => ({ ...emptyStudent, id: `importado-${i}-${newId()}`, name }))];
  });
  const [services, setServices] = useState<Service[]>(() => loadSaved(KEYS.services, () => defaultServices));
  const [profile, setProfile] = useState<Profile>(() => ({
    ...defaultProfile,
    ...loadSaved<Partial<Profile>>(KEYS.profile, () => ({})),
  }));

  const [selectedKey, setSelectedKey] = useState(() => {
    // Abre no dia da próxima aula (normalmente hoje).
    const next = sortAppointments(loadAppointments()).find((a) => startsAt(a) > new Date());
    return next?.date ?? toKey(new Date());
  });
  const [search, setSearch] = useState("");
  const [menuFor, setMenuFor] = useState<string | null>(null);

  // Nova aula
  const [showModal, setShowModal] = useState(false);
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [form, setForm] = useState<AppointmentForm>({ name: "", service: "", date: "", time: "10:00", notes: "" });
  const [formError, setFormError] = useState("");

  // Aluno / tipo de aula (null = fechado; id null = novo)
  const [studentDialog, setStudentDialog] = useState<{ id: string | null } | null>(null);
  const [studentForm, setStudentForm] = useState<StudentForm>(emptyStudent);
  const [studentError, setStudentError] = useState("");
  const [serviceDialog, setServiceDialog] = useState<{ id: string | null } | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceForm>(emptyService);
  const [serviceError, setServiceError] = useState("");

  // Perfil
  const [profileDraft, setProfileDraft] = useState<Profile>(profile);
  const [profileSaved, setProfileSaved] = useState(false);
  const [notifPermission, setNotifPermission] = useState<string>(() =>
    "Notification" in window ? Notification.permission : "unsupported",
  );

  // Lembrete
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

  // Salva tudo no navegador sempre que muda.
  useEffect(() => save(KEYS.appointments, appointments), [appointments]);
  useEffect(() => save(KEYS.students, students), [students]);
  useEffect(() => save(KEYS.services, services), [services]);
  useEffect(() => save(KEYS.profile, profile), [profile]);

  /* ----------------------------- cálculos ----------------------------- */

  const firstName = profile.name.trim().split(/\s+/)[0] || "professora";
  const sorted = sortAppointments(appointments);
  const selectedDate = fromKey(selectedKey);
  const weekStart = startOfWeek(selectedDate);
  const week = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const weekKeys = week.map(toKey);
  const daysWithClasses = new Set(appointments.map((a) => a.date));

  const todayCount = appointments.filter((a) => a.date === todayKey).length;
  const upcoming = sorted.filter((a) => startsAt(a) > now);
  const doneCount = appointments.length - upcoming.length;
  const dayAppointments = sorted.filter((a) => a.date === selectedKey);
  const visibleAppointments = dayAppointments.filter((a) =>
    `${a.name} ${a.service}`.toLowerCase().includes(search.toLowerCase()),
  );
  const next = upcoming[0];

  // Resumo da semana mostrada na faixa de dias.
  const weekAppointments = appointments.filter((a) => weekKeys.includes(a.date));
  const prevWeekKeys = week.map((d) => toKey(addDays(d, -7)));
  const prevWeekCount = appointments.filter((a) => prevWeekKeys.includes(a.date)).length;
  const weekHours = weekAppointments.reduce((sum, a) => sum + a.duration, 0) / 60;
  const weekLoad = Math.min(100, Math.round((weekHours / WEEKLY_HOURS_GOAL) * 100));
  const weekRange = `${shortDate(weekStart)} – ${shortDate(week[6])}`;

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

  const classesOf = (name: string) => sorted.filter((a) => sameName(a.name, name));
  const classesOfService = (name: string) => appointments.filter((a) => a.service === name).length;

  /* ----------------------------- lembrete ----------------------------- */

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
    if (appointment) {
      void sendSystemNotification(reminderText(appointment, new Date()), askPermission).then(() => {
        if ("Notification" in window) setNotifPermission(Notification.permission);
      });
    }
  }

  function closeReminder() {
    window.clearTimeout(hideTimer.current);
    setShowReminder(false);
    setUnread(false);
  }

  // Confere a agenda a cada atualização do relógio: aula começando em até
  // profile.reminderLead minutos e ainda sem lembrete → mostra o lembrete.
  const showReminderRef = useRef(showReminderFor);
  showReminderRef.current = showReminderFor;
  useEffect(() => {
    if (showModal) return;
    const due = sortAppointments(appointments).find((a) => {
      const min = (startsAt(a).getTime() - now.getTime()) / 60000;
      return min > 0 && min <= profile.reminderLead && !notified.current.has(a.id);
    });
    if (due) showReminderRef.current(due, false);
  }, [now, appointments, showModal, profile.reminderLead]);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  /* ---------------------------- navegação ----------------------------- */

  function goTo(target: View) {
    setView(target);
    setMenuOpen(false);
    setMenuFor(null);
    if (target === "profile") {
      setProfileDraft(profile);
      setProfileSaved(false);
    }
    window.scrollTo({ top: 0 });
  }

  function goToDate(key: string) {
    setSelectedKey(key);
    setMenuFor(null);
    setView("agenda");
    setMenuOpen(false);
  }

  /* ------------------------------ aulas ------------------------------- */

  function openModal(prefill?: { name?: string; service?: string }) {
    setForm({
      name: prefill?.name ?? "",
      service: prefill?.service ?? "",
      date: selectedKey < todayKey ? todayKey : selectedKey,
      time: "10:00",
      notes: "",
    });
    setFormError("");
    setConfirmed(null);
    setShowModal(true);
  }

  function submitAppointment(event: FormEvent) {
    event.preventDefault();
    const name = cleanName(form.name);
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
      Notification.requestPermission()
        .then((p) => setNotifPermission(p))
        .catch(() => {});
    }

    // Aluno novo? Já entra na lista de alunos.
    if (!students.some((s) => sameName(s.name, name))) {
      setStudents((list) => [...list, { ...emptyStudent, id: newId(), name }]);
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

  /* ------------------------------ alunos ------------------------------ */

  function openStudent(student?: Student) {
    setStudentForm(student ? { ...student } : emptyStudent);
    setStudentError("");
    setStudentDialog({ id: student?.id ?? null });
  }

  function submitStudent(event: FormEvent) {
    event.preventDefault();
    if (!studentDialog) return;
    const name = cleanName(studentForm.name);
    if (!name) {
      setStudentError("Digite o nome do aluno.");
      return;
    }
    if (students.some((s) => s.id !== studentDialog.id && sameName(s.name, name))) {
      setStudentError("Já existe um aluno com esse nome.");
      return;
    }
    const data = { ...studentForm, name, phone: studentForm.phone.trim(), email: studentForm.email.trim() };
    if (studentDialog.id === null) {
      setStudents((list) => [...list, { ...data, id: newId() }]);
    } else {
      const old = students.find((s) => s.id === studentDialog.id);
      setStudents((list) => list.map((s) => (s.id === studentDialog.id ? { ...data, id: s.id } : s)));
      // Nome mudou → atualiza as aulas desse aluno.
      if (old && old.name !== name) {
        setAppointments((list) => list.map((a) => (sameName(a.name, old.name) ? { ...a, name } : a)));
      }
    }
    setStudentDialog(null);
  }

  function removeStudent(student: Student) {
    const ok = window.confirm(
      `Remover ${student.name} da lista de alunos? As aulas já marcadas continuam na agenda.`,
    );
    if (ok) setStudents((list) => list.filter((s) => s.id !== student.id));
  }

  /* --------------------------- tipos de aula -------------------------- */

  function openService(service?: Service) {
    setServiceForm(
      service
        ? {
            name: service.name,
            duration: String(service.duration),
            price: service.price ? String(service.price) : "",
            description: service.description,
          }
        : emptyService,
    );
    setServiceError("");
    setServiceDialog({ id: service?.id ?? null });
  }

  function submitService(event: FormEvent) {
    event.preventDefault();
    if (!serviceDialog) return;
    const name = cleanName(serviceForm.name);
    const duration = Number(serviceForm.duration);
    const price = Number(serviceForm.price.replace(",", ".") || 0);
    if (!name) {
      setServiceError("Digite o nome do tipo de aula.");
      return;
    }
    if (!duration || duration < 10 || duration > 240) {
      setServiceError("A duração precisa ficar entre 10 e 240 minutos.");
      return;
    }
    if (Number.isNaN(price) || price < 0) {
      setServiceError("Digite um valor válido (ex.: 90 ou 89,90).");
      return;
    }
    if (services.some((s) => s.id !== serviceDialog.id && sameName(s.name, name))) {
      setServiceError("Já existe um tipo de aula com esse nome.");
      return;
    }
    const data = { name, duration, price, description: serviceForm.description.trim() };
    if (serviceDialog.id === null) {
      setServices((list) => [...list, { ...data, id: newId() }]);
    } else {
      const old = services.find((s) => s.id === serviceDialog.id);
      setServices((list) => list.map((s) => (s.id === serviceDialog.id ? { ...data, id: s.id } : s)));
      if (old && old.name !== name) {
        setAppointments((list) => list.map((a) => (a.service === old.name ? { ...a, service: name } : a)));
      }
    }
    setServiceDialog(null);
  }

  function removeService(service: Service) {
    if (services.length === 1) {
      window.alert("Deixe pelo menos um tipo de aula cadastrado.");
      return;
    }
    const ok = window.confirm(
      `Remover "${service.name}"? As aulas já marcadas desse tipo continuam na agenda.`,
    );
    if (ok) setServices((list) => list.filter((s) => s.id !== service.id));
  }

  /* ------------------------------ perfil ------------------------------ */

  function submitProfile(event: FormEvent) {
    event.preventDefault();
    const name = cleanName(profileDraft.name);
    if (!name) return;
    setProfile({ ...profileDraft, name, role: profileDraft.role.trim() || defaultProfile.role });
    setProfileSaved(true);
  }

  function askNotifications() {
    if (!("Notification" in window)) return;
    Notification.requestPermission()
      .then((p) => setNotifPermission(p))
      .catch(() => {});
  }

  function resetDemo() {
    const ok = window.confirm(
      "Apagar todas as aulas, alunos, tipos de aula e dados do perfil deste navegador e voltar aos exemplos?",
    );
    if (!ok) return;
    try {
      Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
    } catch {
      // ignora
    }
    window.location.reload();
  }

  /* ------------------------------ partes ------------------------------ */

  const isToday = selectedKey === todayKey;
  const searchPlaceholder = view === "students" ? "Buscar alunos..." : "Buscar aulas ou alunos...";

  function onSearch(value: string) {
    setSearch(value);
    if (view !== "agenda" && view !== "students") setView("agenda");
  }

  function renderNextCard() {
    return (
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
                <small>{dateLabel(next, now)}</small>
              </div>
            </div>
            <button className="view-button" onClick={() => goToDate(next.date)}>
              Ver detalhes da aula <Icon name="chevronRight" size={17} />
            </button>
          </>
        ) : (
          <>
            <h3 className="next-empty">Nenhuma aula marcada daqui pra frente.</h3>
            <button className="view-button" onClick={() => openModal()}>
              Marcar aula <Icon name="chevronRight" size={17} />
            </button>
          </>
        )}
      </section>
    );
  }

  function renderAgenda() {
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">MINHAS AULAS</p>
            <h1>
              {greeting(now)}, {firstName}
            </h1>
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
              <button className="filter-button" onClick={() => openModal()}>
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
                  <button onClick={() => openModal()}>Marcar aula</button>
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
            {renderNextCard()}

            <section className="stats-card">
              <div className="section-title compact">
                <div>
                  <h2>{weekKeys.includes(todayKey) ? "Esta semana" : "Semana selecionada"}</h2>
                  <p>{weekRange}</p>
                </div>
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
      </>
    );
  }

  function renderOverview() {
    const counts = services
      .map((s) => ({ name: s.name, count: classesOfService(s.name) }))
      .sort((a, b) => b.count - a.count);
    const maxCount = Math.max(1, ...counts.map((c) => c.count));
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">VISÃO GERAL</p>
            <h1>
              {greeting(now)}, {firstName}
            </h1>
            <p className="subtitle">Um resumo da sua agenda e dos seus alunos.</p>
          </div>
        </div>

        <div className="kpi-grid">
          <button className="kpi" onClick={() => goToDate(todayKey)}>
            <span>Aulas hoje</span>
            <strong>{todayCount}</strong>
            <small>{longDate(now)}</small>
          </button>
          <button className="kpi" onClick={() => goTo("agenda")}>
            <span>Próximas</span>
            <strong>{upcoming.length}</strong>
            <small>aulas marcadas</small>
          </button>
          <button className="kpi" onClick={() => goTo("agenda")}>
            <span>Concluídas</span>
            <strong>{doneCount}</strong>
            <small>aulas já dadas</small>
          </button>
          <button className="kpi" onClick={() => goTo("students")}>
            <span>Alunos</span>
            <strong>{students.length}</strong>
            <small>cadastrados</small>
          </button>
        </div>

        <div className="page-grid">
          <section className="panel">
            <div className="section-title">
              <div>
                <h2>Próximas aulas</h2>
                <p>As próximas aulas marcadas na agenda</p>
              </div>
              <button className="filter-button" onClick={() => goTo("agenda")}>
                Ver agenda <Icon name="chevronRight" size={15} />
              </button>
            </div>
            {upcoming.length === 0 ? (
              <div className="empty-inline">
                Nenhuma aula marcada.{" "}
                <button className="link-button" onClick={() => openModal()}>
                  Marcar aula
                </button>
              </div>
            ) : (
              upcoming.slice(0, 6).map((a) => (
                <button className="list-row clickable" key={a.id} onClick={() => goToDate(a.date)}>
                  <div className={`avatar ${a.color}`}>{initials(a.name)}</div>
                  <div className="info">
                    <h3>{a.name}</h3>
                    <p>
                      {a.service} · {a.duration} min
                    </p>
                  </div>
                  <div className="row-when">
                    <strong>{a.time}</strong>
                    <small>{dateLabel(a, now)}</small>
                  </div>
                </button>
              ))
            )}
          </section>

          <aside className="insights">
            {renderNextCard()}
            <section className="panel">
              <div className="section-title compact">
                <div>
                  <h2>Tipos de aula mais marcados</h2>
                  <p>Total de aulas por tipo</p>
                </div>
              </div>
              <div className="bars">
                {counts.map((c) => (
                  <div className="bar-row" key={c.name}>
                    <div className="capacity-label">
                      <span>{c.name}</span>
                      <strong>{c.count}</strong>
                    </div>
                    <div className="progress">
                      <i style={{ width: `${(c.count / maxCount) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </>
    );
  }

  function renderStudents() {
    const list = students
      .filter((s) => `${s.name} ${s.level} ${s.email} ${s.phone}`.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">ALUNOS</p>
            <h1>Alunos</h1>
            <p className="subtitle">{plural(students.length, "aluno cadastrado", "alunos cadastrados")}.</p>
          </div>
          <button className="new-button" onClick={() => openStudent()}>
            <Icon name="plus" size={18} />
            Novo aluno
          </button>
        </div>

        <section className="panel page-panel">
          {list.length === 0 ? (
            <div className="empty-state">
              <span>
                <Icon name="people" size={24} />
              </span>
              <h3>{students.length ? "Nenhum aluno encontrado" : "Nenhum aluno cadastrado"}</h3>
              <p>{students.length ? "Tente buscar outro nome." : "Cadastre o primeiro aluno."}</p>
              {!students.length && <button onClick={() => openStudent()}>Novo aluno</button>}
            </div>
          ) : (
            list.map((student, i) => {
              const classes = classesOf(student.name);
              const nextClass = classes.find((a) => startsAt(a) > now);
              const contact = [student.phone, student.email].filter(Boolean).join(" · ") || "Sem contato";
              return (
                <div className="list-row" key={student.id}>
                  <div className={`avatar ${colors[i % colors.length]}`}>{initials(student.name)}</div>
                  <div className="info">
                    <h3>{student.name}</h3>
                    <p>
                      {student.level} · {contact}
                    </p>
                    {student.notes && <p className="row-notes">{student.notes}</p>}
                  </div>
                  <div className="row-tags">
                    <span className="tag">{plural(classes.length, "aula", "aulas")}</span>
                    {nextClass && (
                      <span className="tag soft">
                        Próxima: {dateLabel(nextClass, now)} às {nextClass.time}
                      </span>
                    )}
                  </div>
                  <div className="row-actions">
                    <button className="ghost-button" onClick={() => openModal({ name: student.name })}>
                      Marcar aula
                    </button>
                    <button className="ghost-button" onClick={() => openStudent(student)}>
                      Editar
                    </button>
                    <button className="ghost-button danger" onClick={() => removeStudent(student)}>
                      Remover
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </section>
      </>
    );
  }

  function renderServices() {
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">TIPOS DE AULA</p>
            <h1>Tipos de aula</h1>
            <p className="subtitle">
              Duração e valor de cada aula. Eles aparecem na hora de marcar uma nova aula.
            </p>
          </div>
          <button className="new-button" onClick={() => openService()}>
            <Icon name="plus" size={18} />
            Novo tipo de aula
          </button>
        </div>

        <div className="service-grid">
          {services.map((service, i) => (
            <article className={`service-card ${colors[i % colors.length]}`} key={service.id}>
              <h3>{service.name}</h3>
              <div className="service-meta">
                <span className="tag">{service.duration} min</span>
                {service.price > 0 && <span className="tag">{money(service.price)}</span>}
                <span className="tag soft">{plural(classesOfService(service.name), "aula", "aulas")}</span>
              </div>
              {service.description && <p>{service.description}</p>}
              <div className="row-actions">
                <button className="ghost-button" onClick={() => openModal({ service: service.name })}>
                  Marcar aula
                </button>
                <button className="ghost-button" onClick={() => openService(service)}>
                  Editar
                </button>
                <button className="ghost-button danger" onClick={() => removeService(service)}>
                  Remover
                </button>
              </div>
            </article>
          ))}
          <button className="service-card add-card" onClick={() => openService()}>
            <Icon name="plus" size={22} />
            Adicionar tipo de aula
          </button>
        </div>
      </>
    );
  }

  function renderProfile() {
    const notifText =
      notifPermission === "granted"
        ? "Notificações permitidas neste navegador."
        : notifPermission === "denied"
          ? "Notificações bloqueadas. Libere nas configurações do navegador (ícone de cadeado ao lado do endereço)."
          : notifPermission === "unsupported"
            ? "Este navegador não mostra notificações do sistema. O lembrete aparece dentro do site."
            : "Permita para receber o lembrete também como notificação do sistema.";
    const set = (patch: Partial<Profile>) => {
      setProfileDraft({ ...profileDraft, ...patch });
      setProfileSaved(false);
    };
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">PERFIL</p>
            <h1>Perfil e configurações</h1>
            <p className="subtitle">Seus dados e as preferências de lembrete.</p>
          </div>
        </div>

        <div className="page-grid">
          <form className="panel form-panel" onSubmit={submitProfile}>
            <div className="profile-hero">
              <div className="avatar avatar-photo lg">{initials(profileDraft.name || profile.name)}</div>
              <div>
                <h2>{profileDraft.name || "Seu nome"}</h2>
                <p>{profileDraft.role || defaultProfile.role}</p>
              </div>
            </div>

            <label>
              Nome completo
              <input required value={profileDraft.name} onChange={(e) => set({ name: e.target.value })} />
            </label>
            <label>
              Profissão
              <input value={profileDraft.role} onChange={(e) => set({ role: e.target.value })} />
            </label>
            <div className="form-grid">
              <label>
                E-mail
                <input
                  type="email"
                  placeholder="nome@exemplo.com"
                  value={profileDraft.email}
                  onChange={(e) => set({ email: e.target.value })}
                />
              </label>
              <label>
                Telefone
                <input
                  type="tel"
                  placeholder="(65) 90000-0000"
                  value={profileDraft.phone}
                  onChange={(e) => set({ phone: e.target.value })}
                />
              </label>
            </div>
            <label>
              Sobre você
              <textarea
                rows={3}
                placeholder="Formação, experiência, tipos de aula que oferece..."
                value={profileDraft.bio}
                onChange={(e) => set({ bio: e.target.value })}
              />
            </label>

            <h3 className="form-section">Lembretes</h3>
            <label>
              Avisar antes de cada aula
              <select
                value={profileDraft.reminderLead}
                onChange={(e) => set({ reminderLead: Number(e.target.value) })}
              >
                {[5, 10, 15, 30, 60].map((m) => (
                  <option key={m} value={m}>
                    {m} minutos antes
                  </option>
                ))}
              </select>
            </label>

            <div className="modal-actions">
              {profileSaved && <span className="saved-note">Alterações salvas</span>}
              <button type="submit" className="submit-button">
                Salvar alterações
              </button>
            </div>
          </form>

          <aside className="insights">
            <section className="panel">
              <div className="section-title compact">
                <div>
                  <h2>Notificações</h2>
                  <p>Lembrete antes das aulas</p>
                </div>
              </div>
              <p className="panel-text">{notifText}</p>
              {notifPermission === "default" && (
                <button className="ghost-button" onClick={askNotifications}>
                  Permitir notificações
                </button>
              )}
              <button className="ghost-button" onClick={() => showReminderFor(next, true)}>
                Testar lembrete
              </button>
            </section>

            <section className="panel">
              <div className="section-title compact">
                <div>
                  <h2>Dados da demonstração</h2>
                  <p>Ficam salvos só neste navegador</p>
                </div>
              </div>
              <p className="panel-text">
                {plural(appointments.length, "aula", "aulas")}, {plural(students.length, "aluno", "alunos")} e{" "}
                {plural(services.length, "tipo de aula", "tipos de aula")} salvos.
              </p>
              <button className="ghost-button danger" onClick={resetDemo}>
                Restaurar dados de exemplo
              </button>
            </section>
          </aside>
        </div>
      </>
    );
  }

  /* ------------------------------ tela -------------------------------- */

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <span />
          </span>
          <span>AgendaFácil</span>
        </div>

        <nav className="main-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button
              key={item.view}
              className={`nav-item ${view === item.view ? "active" : ""}`}
              onClick={() => goTo(item.view)}
              aria-current={view === item.view ? "page" : undefined}
              title={item.label}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {view === item.view && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={`nav-item ${view === "profile" ? "active" : ""}`}
            onClick={() => goTo("profile")}
            title="Configurações"
          >
            <Icon name="settings" />
            <span>Configurações</span>
            {view === "profile" && <span className="nav-indicator" />}
          </button>
          <button className="profile-card" onClick={() => goTo("profile")} title="Abrir perfil">
            <div className="avatar avatar-photo">{initials(profile.name)}</div>
            <div>
              <strong>{profile.name}</strong>
              <small>{profile.role}</small>
            </div>
            <Icon name="chevronRight" size={18} />
          </button>
        </div>
      </aside>
      {menuOpen && <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)} />}

      <main className="main">
        <header className="topbar">
          <button
            className="mobile-logo brand-mark"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
          </button>
          <div className="search-wrap">
            <Icon name="search" size={18} />
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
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
          <button className="new-button" onClick={() => openModal()}>
            <Icon name="plus" size={18} />
            Nova aula
          </button>
        </header>

        <section className="content">
          {view === "overview" && renderOverview()}
          {view === "agenda" && renderAgenda()}
          {view === "students" && renderStudents()}
          {view === "services" && renderServices()}
          {view === "profile" && renderProfile()}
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
                      list="lista-alunos"
                      placeholder="Digite ou escolha o aluno"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <datalist id="lista-alunos">
                      {students.map((s) => (
                        <option key={s.id} value={s.name} />
                      ))}
                    </datalist>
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
                        <option key={s.id} value={s.name}>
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
                    <button type="button" className="cancel-button" onClick={() => setShowModal(false)}>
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

      {studentDialog && (
        <Modal
          eyebrow={studentDialog.id ? "EDITAR ALUNO" : "NOVO ALUNO"}
          title={studentDialog.id ? "Editar aluno" : "Cadastrar aluno"}
          onClose={() => setStudentDialog(null)}
        >
          <form onSubmit={submitStudent}>
            <label>
              Nome do aluno
              <input
                required
                autoFocus
                placeholder="Nome completo"
                value={studentForm.name}
                onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
              />
            </label>
            <label>
              Nível
              <select
                value={studentForm.level}
                onChange={(e) => setStudentForm({ ...studentForm, level: e.target.value })}
              >
                {levels.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </label>
            <div className="form-grid">
              <label>
                Telefone
                <input
                  type="tel"
                  placeholder="(65) 90000-0000"
                  value={studentForm.phone}
                  onChange={(e) => setStudentForm({ ...studentForm, phone: e.target.value })}
                />
              </label>
              <label>
                E-mail
                <input
                  type="email"
                  placeholder="aluno@exemplo.com"
                  value={studentForm.email}
                  onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                />
              </label>
            </div>
            <label>
              Observações
              <textarea
                rows={3}
                placeholder="Objetivo, dificuldades, material que usa..."
                value={studentForm.notes}
                onChange={(e) => setStudentForm({ ...studentForm, notes: e.target.value })}
              />
            </label>
            {studentError && (
              <p className="form-error" role="alert">
                {studentError}
              </p>
            )}
            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={() => setStudentDialog(null)}>
                Cancelar
              </button>
              <button type="submit" className="submit-button">
                {studentDialog.id ? "Salvar" : "Cadastrar aluno"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {serviceDialog && (
        <Modal
          eyebrow={serviceDialog.id ? "EDITAR TIPO DE AULA" : "NOVO TIPO DE AULA"}
          title={serviceDialog.id ? "Editar tipo de aula" : "Cadastrar tipo de aula"}
          onClose={() => setServiceDialog(null)}
        >
          <form onSubmit={submitService}>
            <label>
              Nome
              <input
                required
                autoFocus
                placeholder="Ex.: Inglês para viagem"
                value={serviceForm.name}
                onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
              />
            </label>
            <div className="form-grid">
              <label>
                Duração (minutos)
                <input
                  required
                  type="number"
                  min={10}
                  max={240}
                  step={5}
                  value={serviceForm.duration}
                  onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                />
              </label>
              <label>
                Valor (R$)
                <input
                  inputMode="decimal"
                  placeholder="Ex.: 90"
                  value={serviceForm.price}
                  onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                />
              </label>
            </div>
            <label>
              Descrição
              <textarea
                rows={3}
                placeholder="O que é trabalhado nesse tipo de aula..."
                value={serviceForm.description}
                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
              />
            </label>
            {serviceError && (
              <p className="form-error" role="alert">
                {serviceError}
              </p>
            )}
            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={() => setServiceDialog(null)}>
                Cancelar
              </button>
              <button type="submit" className="submit-button">
                {serviceDialog.id ? "Salvar" : "Cadastrar"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
