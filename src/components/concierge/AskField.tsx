'use client';

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUp } from 'lucide-react';
import type { ModeId } from '@/concierge/modes';
import { chatEnabled, conciergePath, leaveAsk, searchUrl } from './ask';

/** One field that starts a conversation with Jabady AI, with a few questions to begin from. */
export default function AskField({ fr, focus, label, placeholder, questions }: { fr: boolean; focus?: ModeId; label: string; placeholder: string; questions: string[] }) {
  const [value, setValue] = useState('');
  const router = useRouter();
  const id = useId();
  const ask = (text: string) => {
    const prompt = text.trim();
    if (!prompt) return document.getElementById(id)?.focus();
    if (chatEnabled) leaveAsk({ prompt, mode: focus });
    router.push(chatEnabled ? conciergePath(fr) : searchUrl(fr, prompt));
  };
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); ask(value); }}>
        <label htmlFor={id} className="text-sm font-medium text-white">{label}</label>
        <div className="mt-2.5 flex items-center gap-2 rounded-md border border-white/35 bg-ink/75 p-1.5 pl-4 focus-within:border-accent">
          <input id={id} value={value} onChange={(e) => setValue(e.target.value)} maxLength={2000} autoComplete="off" placeholder={placeholder}
            className="min-h-11 w-full min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-white/65 focus:outline-none" />
          <button type="submit" aria-label={fr ? 'Envoyer à Jabady AI' : 'Send to Jabady AI'} className="grid size-11 shrink-0 place-items-center rounded bg-accent text-ink hover:bg-white"><ArrowUp aria-hidden size={19} /></button>
        </div>
      </form>
      <ul className="mt-3 flex flex-wrap gap-2">
        {questions.map((q) => (
          <li key={q}><button type="button" onClick={() => ask(q)} className="min-h-9 rounded border border-white/20 bg-ink/60 px-3 py-1.5 text-left text-sm text-white/90 hover:border-accent hover:text-white">{q}</button></li>
        ))}
      </ul>
    </div>
  );
}
