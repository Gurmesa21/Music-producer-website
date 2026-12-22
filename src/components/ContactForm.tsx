import { useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Info, Mail, Send } from 'lucide-react';
import { Locale, SiteContent } from '../types/content';
import { buildPath } from '../lib/router';
import { envConfig, isWeb3FormsConfigured } from '../lib/env';
import { t } from '../data/demoContent';

interface ContactFormProps {
  content: SiteContent;
  locale: Locale;
  initialServiceSlug?: string;
  onNavigate: (to: string) => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  projectName: string;
  service: string;
  genre: string;
  preferredDate: string;
  budget: string;
  message: string;
  consent: boolean;
  botcheck: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const LABELS = {
  en: {
    name: 'Full name',
    email: 'Email address',
    phone: 'Phone / WhatsApp (optional)',
    projectName: 'Artist or project name',
    service: 'Requested service',
    genre: 'Genre or musical style',
    preferredDate: 'Preferred date / timeframe (optional)',
    budget: 'Estimated budget (optional)',
    message: 'Tell us about your project',
    consent: 'I agree that my enquiry details may be processed via Web3Forms to respond to my request.',
    submit: 'Send Session Enquiry',
    submitting: 'Sending enquiry...',
    requiredError: 'This field is required.',
    emailError: 'Please enter a valid email address.',
    consentError: 'Please confirm privacy consent before submitting.',
  },
  am: {
    name: 'ሙሉ ስም',
    email: 'ኢሜይል አድራሻ',
    phone: 'ስልክ / ዋትስአፕ (አማራጭ)',
    projectName: 'የአርቲስት ወይም የፕሮጀክት ስም',
    service: 'የሚፈለገው አገልግሎት',
    genre: 'የሙዚቃ ዓይነት',
    preferredDate: 'የተመረጠ ቀን (አማራጭ)',
    budget: 'ግምታዊ በጀት (አማራጭ)',
    message: 'ስለ ፕሮጀክትዎ ይንገሩን',
    consent: 'ጥያቄዬን ለመመለስ የግል መረጃዬ በWeb3Forms እንዲተላለፍ እስማማለሁ።',
    submit: 'ጥያቄ ይላኩ',
    submitting: 'በመላክ ላይ...',
    requiredError: 'ይህ መስክ አስፈላጊ ነው።',
    emailError: 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ።',
    consentError: 'ከመላክዎ በፊት የግላዊነት ፈቃድ ያረጋግጡ።',
  },
  om: {
    name: 'Maqaa guutuu',
    email: 'Teessoo imeelii',
    phone: 'Bilbila / WhatsApp (filannoo)',
    projectName: 'Maqaa artistii yookaan pirojektii',
    service: 'Tajaajila barbaadamu',
    genre: 'Gosa muuziqaa',
    preferredDate: 'Guyyaa filatamaa (filannoo)',
    budget: 'Baajata tilmaamaa (filannoo)',
    message: 'Waa’ee pirojektii keessanii nuuf barreessaa',
    consent: 'Gaaffii koo deebisuuf odeeffannoon koo karaa Web3Forms akka darbu walii gala.',
    submit: 'Gaaffii Ergaa',
    submitting: 'Ergaa jira...',
    requiredError: 'Bakki kun guutamuu qaba.',
    emailError: 'Maaloo imeelii sirrii galchaa.',
    consentError: 'Osoo hin ergin dura hayyama dhuunfaa mirkaneessaa.',
  },
} as const;

export function ContactForm({
  content,
  locale,
  initialServiceSlug = '',
  onNavigate,
}: ContactFormProps) {
  const copy = LABELS[locale];
  const defaultService =
    content.services.find((s) => s.slug === initialServiceSlug)?.slug ||
    content.services[0]?.slug ||
    'full-production';

  const getInitialForm = (): FormState => ({
    name: '',
    email: '',
    phone: '',
    projectName: '',
    service: defaultService,
    genre: '',
    preferredDate: '',
    budget: '',
    message: '',
    consent: false,
    botcheck: '',
  });

  const [form, setForm] = useState<FormState>(getInitialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'>('idle');
  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; email: string } | null>(null);
  const [serverError, setServerError] = useState('');
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (status === 'success') {
      setStatus('idle');
      setSubmittedInfo(null);
    }
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const selectedServiceTitle =
    t(
      content.services.find((s) => s.slug === form.service)?.title,
      locale,
    ) || form.service;

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = copy.requiredError;
    if (!form.email.trim()) {
      next.email = copy.requiredError;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = copy.emailError;
    }
    if (!form.projectName.trim()) next.projectName = copy.requiredError;
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = copy.requiredError;
    }
    if (!form.consent) next.consent = copy.consentError;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Session Enquiry: ${selectedServiceTitle} — ${form.projectName || form.name}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        form.phone ? `Phone/WhatsApp: ${form.phone}` : '',
        `Artist/Project: ${form.projectName}`,
        `Service: ${selectedServiceTitle}`,
        form.genre ? `Genre: ${form.genre}` : '',
        form.preferredDate ? `Preferred date: ${form.preferredDate}` : '',
        form.budget ? `Budget: ${form.budget}` : '',
        '',
        form.message,
      ]
        .filter(Boolean)
        .join('\n'),
    );
    return `mailto:${content.brand.contact.email}?subject=${subject}&body=${body}`;
  };

  const copySummary = async () => {
    const text = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone/WhatsApp: ${form.phone}` : '',
      `Artist/Project: ${form.projectName}`,
      `Service: ${selectedServiceTitle}`,
      form.genre ? `Genre: ${form.genre}` : '',
      form.preferredDate ? `Preferred date: ${form.preferredDate}` : '',
      form.budget ? `Budget: ${form.budget}` : '',
      '',
      form.message,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    // Honeypot triggered: silently abort without reporting fake success to bots
    if (form.botcheck) return;

    if (!validate()) return;

    if (!isWeb3FormsConfigured) {
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');
    setServerError('');

    try {
      const payload = new FormData();
      payload.append('access_key', envConfig.web3FormsAccessKey);
      payload.append('subject', `New Studio Enquiry: ${selectedServiceTitle}`);
      payload.append('from_name', content.brand.name);
      payload.append('name', form.name.trim());
      payload.append('email', form.email.trim());
      if (form.phone.trim()) payload.append('phone', form.phone.trim());
      payload.append('artist_project', form.projectName.trim());
      payload.append('service', selectedServiceTitle);
      if (form.genre.trim()) payload.append('genre', form.genre.trim());
      if (form.preferredDate.trim()) payload.append('preferred_date', form.preferredDate.trim());
      if (form.budget.trim()) payload.append('budget', form.budget.trim());
      payload.append('message', form.message.trim());
      payload.append('locale', locale);
      payload.append('botcheck', '');

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data?.success) {
        setStatus('error');
        setServerError(
          data?.message || 'Submission could not be delivered right now. Please try email instead.',
        );
        return;
      }

      setSubmittedInfo({
        name: form.name.trim(),
        email: form.email.trim(),
      });
      setForm(getInitialForm());
      setErrors({});
      setServerError('');
      setStatus('success');
    } catch {
      setStatus('error');
      setServerError('Network error while sending enquiry. Your details are preserved below.');
    }
  };

  const inputClass =
    'w-full h-11 rounded-lg border border-white/[0.12] bg-[#0b0d12] px-3.5 text-sm text-[#f3f1ed] placeholder:text-[#6f7485] focus:border-[#e89d3c] focus:outline-none transition-colors';

  return (
    <form
      id="enquiry"
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
    >
      {/* Hidden Web3Forms honeypot field */}
      <input
        type="checkbox"
        name="botcheck"
        checked={Boolean(form.botcheck)}
        onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked ? '1' : '' }))}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.name} <span className="text-[#e89d3c]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
            placeholder="Dawit Bekele"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#f29f6d]" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.email} <span className="text-[#e89d3c]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            placeholder="artist@example.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#f29f6d]" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enquiry-project" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.projectName} <span className="text-[#e89d3c]">*</span>
          </label>
          <input
            id="enquiry-project"
            type="text"
            value={form.projectName}
            onChange={(e) => updateField('projectName', e.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.projectName)}
            placeholder="Single / EP / Artist Name"
          />
          {errors.projectName && (
            <p className="mt-1.5 text-xs text-[#f29f6d]" role="alert">
              {errors.projectName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.phone}
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className={inputClass}
            placeholder="+251 ..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enquiry-service" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.service}
          </label>
          <select
            id="enquiry-service"
            value={form.service}
            onChange={(e) => updateField('service', e.target.value)}
            className={inputClass}
          >
            {content.services.map((service) => (
              <option key={service.slug} value={service.slug} className="bg-[#0f1117]">
                {t(service.title, locale)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-genre" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.genre}
          </label>
          <input
            id="enquiry-genre"
            type="text"
            value={form.genre}
            onChange={(e) => updateField('genre', e.target.value)}
            className={inputClass}
            placeholder="Ethio-soul, Afro-pop, gospel, podcast..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enquiry-date" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.preferredDate}
          </label>
          <input
            id="enquiry-date"
            type="text"
            value={form.preferredDate}
            onChange={(e) => updateField('preferredDate', e.target.value)}
            className={inputClass}
            placeholder="e.g. Next month, weekday afternoons"
          />
        </div>

        <div>
          <label htmlFor="enquiry-budget" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
            {copy.budget}
          </label>
          <input
            id="enquiry-budget"
            type="text"
            value={form.budget}
            onChange={(e) => updateField('budget', e.target.value)}
            className={inputClass}
            placeholder="ETB or USD range"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-xs font-medium text-[#d4d6de] mb-1.5">
          {copy.message} <span className="text-[#e89d3c]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={5}
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          placeholder="Share reference tracks, timeline, number of songs or instruments needed..."
          className="w-full rounded-lg border border-white/[0.12] bg-[#0b0d12] px-3.5 py-3 text-sm text-[#f3f1ed] placeholder:text-[#6f7485] focus:border-[#e89d3c] focus:outline-none transition-colors resize-y"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#f29f6d]" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#a4a8b6] cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => updateField('consent', e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#0b0d12] accent-[#e89d3c]"
          />
          <span>
            {copy.consent}{' '}
            <a
              href={buildPath(locale, '/privacy')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath(locale, '/privacy'));
              }}
              className="text-[#f3f1ed] underline underline-offset-2 hover:text-[#e89d3c]"
            >
              Privacy Policy
            </a>
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-xs text-[#f29f6d]" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {status === 'unconfigured' && (
        <div
          role="status"
          className="rounded-xl border border-[#e89d3c]/35 bg-[#e89d3c]/[0.08] p-4 text-sm text-[#f3f1ed]"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 shrink-0 text-[#e89d3c] mt-0.5" aria-hidden="true" />
            <div className="space-y-2.5">
              <p className="font-medium">Form delivery is not yet connected</p>
              <p className="text-xs leading-relaxed text-[#d4d6de]">
                Add <code className="font-mono text-[#f3f1ed]">VITE_WEB3FORMS_ACCESS_KEY</code> in your
                Cloudflare Pages environment variables to enable live form submissions. Nothing was
                discarded—send your draft directly via email or copy it below.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#e89d3c] px-3.5 text-xs font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Open email draft
                </a>
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.15] px-3.5 text-xs font-medium text-[#f3f1ed] hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  {copied ? 'Copied enquiry draft' : 'Copy message'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {status === 'success' && (
        <div
          role="status"
          className="rounded-xl border border-emerald-400/35 bg-emerald-500/[0.08] p-4 text-sm text-[#f3f1ed]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-medium">Session enquiry sent</p>
              <p className="mt-1 text-xs text-[#d4d6de]">
                Thank you{submittedInfo?.name ? `, ${submittedInfo.name}` : ''}. Your enquiry has
                been delivered{submittedInfo?.email ? ` and the studio will respond to ${submittedInfo.email}` : ''}. The form has been cleared for a new request.
              </p>
            </div>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="rounded-xl border border-rose-400/35 bg-rose-500/[0.08] p-4 text-sm text-[#f3f1ed]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <p className="font-medium">Submission failed</p>
              <p className="text-xs text-[#d4d6de]">{serverError}</p>
              <a
                href={buildMailtoHref()}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.18] px-3.5 text-xs font-medium text-[#f3f1ed] hover:bg-white/[0.08]"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Send via email instead
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#e89d3c] px-6 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{status === 'submitting' ? copy.submitting : copy.submit}</span>
        </button>

        {!isWeb3FormsConfigured && (
          <p className="text-xs text-[#9fa3b2]">
            Demo mode: live delivery activates once configured in Cloudflare.
          </p>
        )}
      </div>
    </form>
  );
}
