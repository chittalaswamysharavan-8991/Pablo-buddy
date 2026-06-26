type PabloBuddyProps = {
  state?: 'idle' | 'opening' | 'unknown';
};

export function PabloBuddy({ state = 'idle' }: PabloBuddyProps) {
  const emoji = state === 'unknown' ? '🤔' : state === 'opening' ? '👋' : '🧸';

  return (
    <div className="pb-mascot" aria-label="Pablo Buddy mascot">
      <div className="pb-mascot-face" aria-hidden="true">{emoji}</div>
    </div>
  );
}
