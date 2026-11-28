// The floating switch (bottom-right) that turns Teaching mode on and off.
import { useTeaching } from '../TeachingContext.jsx';

export default function TeachingToggle() {
  const { teaching, setTeaching } = useTeaching();

  return (
    <button
      className={teaching ? 'teach-toggle on' : 'teach-toggle'}
      role="switch"
      aria-checked={teaching}
      onClick={() => setTeaching(!teaching)}
    >
      <span className="switch" aria-hidden="true">
        <span className="knob"></span>
      </span>
      Teaching mode
    </button>
  );
}
