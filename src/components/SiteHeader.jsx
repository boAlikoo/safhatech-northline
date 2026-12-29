import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Status } from './TrainingSchedule.jsx';

export default function SiteHeader({ gym, links, status, onJoin }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef(null);
  const navigation = useRef(null);

  useEffect(() => {
    if (expanded) navigation.current?.querySelector('a')?.focus();
  }, [expanded]);

  // Hide the header while scrolling down the page and bring it back when scrolling up.
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > lastY && y > 240);
      lastY = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    function closeDesktop(event) {
      if (event.matches) setExpanded(false);
    }
    desktop.addEventListener('change', closeDesktop);
    return () => desktop.removeEventListener('change', closeDesktop);
  }, []);

  function onKeyDown(event) {
    if (event.key === 'Escape' && expanded) {
      setExpanded(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className={'site-header' + (hidden && !expanded ? ' is-hidden' : '')} onKeyDown={onKeyDown}>
      <div className="shell header-inner">
        <a href="#home" className="wordmark" onClick={() => setExpanded(false)}>
          {gym.logo ? <img src={gym.logo} alt={gym.name} /> : gym.name}
        </a>
        <nav ref={navigation} id="site-navigation" className={'site-nav' + (expanded ? ' is-expanded' : '')} aria-label="Main navigation">
          {links.map(({ id, label }) => <a href={'#' + id} key={id} onClick={() => setExpanded(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <span className="header-status"><Status status={status} compact /></span>
          <button className="button button-dark header-join" type="button" onClick={() => { setExpanded(false); onJoin(); }}>Start a project</button>
          <button className="menu-toggle" type="button" ref={toggle} aria-expanded={expanded} aria-controls="site-navigation"
            aria-label={expanded ? 'Close navigation' : 'Open navigation'} onClick={() => setExpanded(!expanded)}>
            {expanded ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
