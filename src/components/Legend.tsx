import type { Role } from '../engine/types';
import { ROLE_INFO } from '../engine/roles';

export function Legend({ roles }: { roles: Role[] }) {
  if (!roles.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-2" aria-label="Chú giải màu">
      {roles.map((r) => (
        <li key={r} className="flex items-center gap-1.5">
          <svg className="chip-role" viewBox="0 0 28 22" aria-hidden>
            <rect x="2" y="2" width="24" height="18" rx="4" className={`rb rb-${r}`} />
            {r === 'da-chot' && <rect x="5" y="5" width="18" height="12" rx="2" className="rb-inner" />}
            <text x="14" y="16" textAnchor="middle" fontSize="11" className={`rg rg-${r}`}>
              {ROLE_INFO[r].glyph}
            </text>
          </svg>
          <span>{ROLE_INFO[r].label}</span>
          <span className="text-muted text-xs">({ROLE_INFO[r].border})</span>
        </li>
      ))}
    </ul>
  );
}
