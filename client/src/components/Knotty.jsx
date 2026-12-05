import knotty from '@/assets/knotty.svg';
export default function Knotty({ className = '', floating = false }) {
  return <img src={knotty} alt="" aria-hidden="true" draggable={false} className={`pointer-events-none select-none object-contain ${floating ? 'motion-safe:animate-[knotty-float_4s_ease-in-out_infinite]' : ''} ${className}`} />;
}
