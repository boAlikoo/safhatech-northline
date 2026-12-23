import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import Photo from './Photo.jsx';
import { projectMeta } from '../utils/projects.js';

// Full project view. `projects` is the currently filtered list, so Previous and
// Next stay within the visitor's chosen category.
export default function ProjectDialog({ projects, index, onNavigate, onClose, onInquire }) {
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
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  }

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title" onKeyDown={onKeyDown}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="project-dialog-photo"><Photo image={project} eager /></div>
      <div className="project-dialog-copy">
        <div className="dialog-header">
          <p className="eyebrow">{projectMeta(project)}</p>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close project"><X size={22} aria-hidden="true" /></button>
        </div>
        <h2 id="project-title">{project.title || project.alt}</h2>
        {project.description && <p className="project-description">{project.description}</p>}
        <button className="button button-dark" type="button" onClick={() => onInquire(project)}>
          Ask about a similar project <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        {many && (
          <div className="project-pager">
            <button className="icon-button" type="button" onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft size={20} aria-hidden="true" /></button>
            <span aria-live="polite">{index + 1} / {projects.length}</span>
            <button className="icon-button" type="button" onClick={() => step(1)} aria-label="Next project"><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </dialog>
  );
}
