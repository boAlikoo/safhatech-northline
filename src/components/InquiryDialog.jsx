import { useEffect, useRef, useState } from 'react';
import { Copy, X } from 'lucide-react';

import { fill } from '../utils/i18n.js';

export default function InquiryDialog({ name, demo, inquiry, t, onClose }) {
  const dialog = useRef(null);
  const preview = useRef(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    element.showModal();
    return () => {
      if (element.open) element.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(inquiry.message);
      setFeedback(t.copied);
    } catch {
      preview.current.focus();
      preview.current.select();
      setFeedback(t.selected);
    }
  }

  return (
    <dialog ref={dialog} className="inquiry-dialog" onCancel={(event) => { event.preventDefault(); onClose(); }} aria-labelledby="inquiry-title">
      <div className="dialog-header">
        <h2 id="inquiry-title">{inquiry.title}</h2>
        <button className="icon-button" type="button" onClick={onClose} aria-label={t.closeInquiry}><X size={22} aria-hidden="true" /></button>
      </div>
      <p className="subdued">{demo ? fill(t.demoNotice, { name }) : t.unavailableNotice}</p>
      <label htmlFor="inquiry-message">{t.inquiryMessage}</label>
      <textarea id="inquiry-message" ref={preview} value={inquiry.message} readOnly rows={5} dir="auto" />
      <button className="button button-dark" type="button" onClick={copyMessage}><Copy size={16} aria-hidden="true" /> {t.copy}</button>
      <div role="status" className="copy-feedback">{feedback}</div>
    </dialog>
  );
}
