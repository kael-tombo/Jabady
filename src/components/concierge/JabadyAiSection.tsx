'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { modeById, modes, type ModeId } from '@/concierge/modes';
import AskField from './AskField';
import ThinkingForm from './ThinkingForm';
import { chatEnabled, conciergePath } from './ask';

/** Jabady AI's own section: choose what you came for, see how it helps, ask. The conversation opens on its own page. */
export default function JabadyAiSection({ fr = false }: { fr?: boolean }) {
  const [focus, setFocus] = useState<ModeId>('solve');
  const l = fr ? 1 : 0;
  const t = (en: string, f: string) => (fr ? f : en);
  const current = modeById(focus);
  return (
    <section id="jabady-ai" aria-labelledby="jabady-ai-title" className="on-dark bg-ink text-white">
      <div className="container-x grid items-center gap-x-16 gap-y-10 py-16 md:py-24 lg:grid-cols-[2fr_3fr]">
        <div className="order-2 lg:order-1"><ThinkingForm focus={focus} pauseLabel={t('Pause the animation', 'Arrêter l’animation')} playLabel={t('Play the animation', 'Relancer l’animation')} /></div>
        <div className="order-1 min-w-0 lg:order-2">
          <h2 id="jabady-ai-title" className="max-w-2xl text-h2 text-white">{t('Jabady AI knows our work. Put it on your problem.', 'Jabady AI connaît notre travail. Confiez‑lui votre problème.')}</h2>
          <p className="mt-5 max-w-2xl text-lead text-muted">{t('Choose what you need help with. It answers from our published work and links to the page behind each answer.', 'Choisissez votre besoin. L’assistant répond à partir de nos contenus publiés et renvoie à la page source.')}</p>
          <fieldset className="mt-8">
            <legend className="sr-only">{t('What you need', 'Votre besoin')}</legend>
            <div className="flex flex-wrap gap-2">
              {modes.map((s) => (
                <label key={s.id} className="flex min-h-11 cursor-pointer items-center rounded border border-white/25 px-4 font-medium text-white/85 hover:border-accent has-checked:border-accent has-checked:bg-accent has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent">
                  <input type="radio" name="jabady-ai-focus" value={s.id} checked={focus === s.id} onChange={() => setFocus(s.id)} className="sr-only" />{s.name[l]}
                </label>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite" className="mt-6 min-h-[3.2em] max-w-xl text-lg leading-relaxed">{current.helps[l]}</p>
          <div className="mt-4 max-w-2xl">
            <AskField fr={fr} focus={focus} label={t('Your question', 'Votre question')} placeholder={current.invite[l]} questions={current.questions.map((q) => q[l])} />
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75">
            {chatEnabled
              ? t('It can also write a first project brief and pass your request to the team, but only after you agree. AI can make mistakes, so check anything important with us.', 'L’assistant peut aussi rédiger un premier brief et transmettre votre demande à l’équipe, uniquement avec votre accord. L’IA peut se tromper : vérifiez avec nous tout point important.')
              : t('Questions search our public pages and return the closest sources with their status.', 'Les questions cherchent dans nos pages publiques et affichent les sources les plus proches avec leur statut.')}
          </p>
          <Link href={conciergePath(fr)} className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-accent hover:text-white">{t('Open the AI Concierge', 'Ouvrir le Concierge IA')} <ArrowRight aria-hidden size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
