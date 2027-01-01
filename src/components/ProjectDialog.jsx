import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import Photo from './Photo.jsx';
import { projectMeta } from '../utils/projects.js';
import { pick } from '../utils/i18n.js';

// Full project view. `projects` is the currently filtered list, so Previous and
// Next stay within the visitor's chosen category.
export default function ProjectDialog({ projects, index, lang, t, onNavigate, onClose, onInquire }) {
  const dialog = useRef(null);
  const project = projects[index];
  const many = projects.length > 1;

  useEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    element.showModal();
    return () => {
      if (element.open) element.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  function step(direction) {
    onNavigate((index + direction + projects.length) % projects.length);
  }

  function onKeyDown(event) {
    if (!many || event.target.closest('button')) return;
    // In Arabic (right to left) the next project is on the left.
    const forward = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === forward) step(1);
    if (event.key === back) step(-1);
  }

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title" onKeyDown={onKeyDown}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="project-dialog-photo"><Photo image={project} lang={lang} eager /></div>
      <div className="project-dialog-copy">
        <div className="dialog-header">
          <p className="eyebrow">{projectMeta(project, lang)}</p>
          <button className="icon-button" type="button" onClick={onClose} aria-label={t.closeProject}><X size={22} aria-hidden="true" /></button>
        </div>
        <h2 id="project-title">{pick(project.title, lang) || pick(project.alt, lang)}</h2>
        {pick(project.description, lang) && <p className="project-description">{pick(project.description, lang)}</p>}
        <button className="button button-dark" type="button" onClick={() => onInquire(project)}>
          {t.askSimilar} <ArrowUpRight className="flip-rtl" size={16} aria-hidden="true" />
        </button>
        {many && (
          <div className="project-pager">
            <button className="icon-button" type="button" onClick={() => step(-1)} aria-label={t.previousProject}><ArrowLeft className="flip-rtl" size={20} aria-hidden="true" /></button>
            <span aria-live="polite">{index + 1} / {projects.length}</span>
            <button className="icon-button" type="button" onClick={() => step(1)} aria-label={t.nextProject}><ArrowRight className="flip-rtl" size={20} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </dialog>
  );
}
