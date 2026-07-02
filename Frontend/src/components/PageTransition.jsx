import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Wraps <Routes> and controls which location it renders, so the outgoing
// page can play an exit animation before the new page mounts and plays
// its enter animation. Also resets scroll to top on every route change.
function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [stage, setStage] = useState('enter');
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (location.pathname !== displayLocation.pathname) {
      setStage('exit');
    }
  }, [location, displayLocation]);

  useEffect(() => {
    if (stage !== 'exit') return;
    const t = setTimeout(() => {
      window.scrollTo(0, 0);
      setDisplayLocation(location);
      setStage('enter');
    }, 220);
    return () => clearTimeout(t);
  }, [stage, location]);

  return (
    <div className={`page-transition page-transition--${stage}`}>
      {children(displayLocation)}
    </div>
  );
}

export default PageTransition;
