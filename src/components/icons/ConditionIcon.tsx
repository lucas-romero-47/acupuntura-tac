import type { ConditionId } from "@/lib/content";

/** Íconos de línea propios, un trazo de 1.6 en una grilla de 32: uno por dolencia. */
const PATHS: Record<ConditionId, React.ReactNode> = {
  muscular: (
    <>
      <path d="M5 25h15a6 6 0 0 0 6-6c0-3.6-2.7-6.2-6.2-6.2-1.5 0-2.9.5-3.9 1.3L18 8.6c.4-1.7-.7-3.1-2.3-3.1-1.1 0-2 .6-2.5 1.6L10.4 14C7.2 16.1 5 20 5 25z" />
      <path d="M14.6 18.4c1.4-1.3 3.7-1.4 5.2 0" />
    </>
  ),
  cervical: (
    <>
      <circle cx="16" cy="8.5" r="4.5" />
      <rect x="13" y="15.5" width="6" height="3.2" rx="1.6" />
      <rect x="12.5" y="20.5" width="7" height="3.2" rx="1.6" />
      <rect x="12" y="25.5" width="8" height="3.2" rx="1.6" />
    </>
  ),
  lumbar: (
    <>
      <path d="M15 4c2.6 3.6 2.6 7.4 0 11s-2.6 7.4 0 11" />
      <path d="M12 7.5h5.5M12.4 11.5h5.6M11.5 18.5h5.5M11.8 22.5h5.4" />
      <path d="M22 18c1.6 1.6 1.6 4.4 0 6M25 16c2.8 2.9 2.8 7.1 0 10" />
    </>
  ),
  hombro: (
    <>
      <path d="M13 4v3.5c0 2.2-1.6 4-3.8 4.7L7 13c-1.6.7-2.4 2.2-2.4 3.9V28" />
      <path d="M13 7.5h12" />
      <circle cx="9.6" cy="14.6" r="3.4" />
      <path d="M17 12.5c1.6 1.4 2.4 3.2 2.4 5.2" />
    </>
  ),
  rodilla: (
    <>
      <path d="M10 4l4.6 11.4L9 27" />
      <path d="M15.4 4l2.9 11.6L13 27.5" />
      <circle cx="16.6" cy="15.6" r="3.2" />
      <path d="M8 28h6.5" />
    </>
  ),
  mandibula: (
    <>
      <path d="M9 6.5C14 4 22 5.4 23.5 11.6c.6 2.8-.7 4.6-.7 6.6 0 3.4-2.4 6.3-6.3 6.3h-2.7c-1.8 0-3.1 1.2-3.1 3" />
      <path d="M9 6.5C7.3 10 7.5 14 9.4 17" />
      <circle cx="19" cy="17.6" r="2" />
    </>
  ),
  migrana: (
    <>
      <circle cx="16" cy="15" r="10.5" />
      <path d="M17.6 8.5l-4.2 7h5.2l-3.2 6.5" />
    </>
  ),
  vertigo: (
    <path d="M16 16m-1.2 0a1.2 1.2 0 1 1 2.4 0a3.4 3.4 0 1 1-6.8 0a5.6 5.6 0 1 1 11.2 0a7.8 7.8 0 1 1-15.6 0a10 10 0 1 1 20 0" />
  ),
  estres: (
    <>
      <path d="M16 26.5S5.5 20.3 5.5 12.8a5.3 5.3 0 0 1 10.5-1.6 5.3 5.3 0 0 1 10.5 1.6C26.5 20.3 16 26.5 16 26.5z" />
      <path d="M8 15.5h4l2-3.2 3 6.2 2-3h5" />
    </>
  ),
  insomnio: (
    <>
      <path d="M19 7.5a10 10 0 1 0 6.5 15.7A8.2 8.2 0 0 1 19 7.5z" />
      <path d="M22 4.5h5l-5 5h5" />
    </>
  ),
  energia: (
    <>
      <rect x="4.5" y="10" width="20" height="12" rx="2.4" />
      <path d="M27.5 14.2v3.6" />
      <path d="M8.5 13.8v4.4" />
      <path d="M17 12.8l-2.6 3.6h3.2L15 19.4" />
    </>
  ),
  digestion: (
    <>
      <path d="M13 4v5.2c0 2.1-2.6 3.3-4.6 5.9-2.8 3.8-.6 9.4 4.8 10.6 4.6 1 9.1-1.2 10.8-4.7 1.5-3.1.4-6.8-2.6-7.6-2.2-.6-3.5 1-5.6 1" />
      <path d="M23.5 21c.8 2.4 2.4 4.2 4.5 5.2" />
    </>
  ),
};

export function ConditionIcon({ id }: { id: ConditionId }) {
  return (
    <svg
      className="cond__icon"
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[id]}
    </svg>
  );
}
