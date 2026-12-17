import { useRef, useState } from 'react';
import type { Project } from './projects';

export default function ProjectCard({ project: p, number }: { project: Project; number: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [, heading, description] = p.steps[step];
  const links = (
    <div className="project-links flex flex-wrap items-center gap-x-5 gap-y-2">
      <a href={p.repo} aria-label={p.title + ' on GitHub'} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a href={p.live} aria-label={'Open ' + p.title + ' live'} title={p.access} target="_blank" rel="noopener noreferrer">Live app ↗</a>
    </div>
  );

  function open() {
    setStep(0);
    dialog.current?.showModal();
  }

  return (
    <article className="project flex flex-col min-w-0" id={p.id}>
      <button type="button" className="preview" onClick={open} aria-label={'Preview ' + p.title} aria-haspopup="dialog">
        <img src={'/previews/' + p.id + '.webp'} alt="" loading="lazy" />
      </button>
      <div className="project-copy flex flex-col grow">
        <span className="project-meta">{number} / {p.role}</span>
        <h3>{p.title}</h3>
        <p>{p.pitch}</p>
        <div className="tags mt-auto">{p.tags.slice(0,3).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="project-actions flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={open} aria-label={'Walkthrough of ' + p.title} aria-haspopup="dialog">Walkthrough →</button>
          {links}
        </div>
      </div>
      <dialog ref={dialog} className="walk" aria-labelledby={p.id + '-heading'}>
        <div className="flex items-center justify-between gap-4">
          <span className="project-meta">{p.role}</span>
          <button className="close-walk" onClick={() => dialog.current?.close()} aria-label="Close walkthrough">×</button>
        </div>
        <h3 id={p.id + '-heading'}>{p.title}</h3>
        <p>{p.pitch}</p>
        <div className="steps flex flex-wrap gap-2" role="group" aria-label="Example workflow">
          {p.steps.map(([label], i) => (
            <button key={label} aria-pressed={i === step} onClick={() => setStep(i)}>{i + 1}. {label}</button>
          ))}
        </div>
        <div className="step-copy" aria-live="polite" aria-atomic="true">
          <h4>{heading}</h4><p>{description}</p>
        </div>
        <h4>Engineering decision</h4>
        <p>{p.decision}</p>
        <a className="link" href={p.proof} target="_blank" rel="noopener noreferrer">{p.evidence} ↗</a>
        <div className="tags my-5">{p.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        {links}
        <small>{p.access}</small>
      </dialog>
    </article>
  );
}
