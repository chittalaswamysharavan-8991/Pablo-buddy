type PabloBuddyProps = {
  state?: 'idle' | 'opening' | 'unknown';
};

export function PabloBuddy({ state = 'idle' }: PabloBuddyProps) {
  return (
    <div className={`pb-mascot pb-mascot--${state}`} aria-label="Pablo Buddy mascot">
      <div className="pb-mascot-head" aria-hidden="true">
        <span className="pb-ear pb-ear--left" />
        <span className="pb-ear pb-ear--right" />
        <span className="pb-eye pb-eye--left" />
        <span className="pb-eye pb-eye--right" />
        <span className="pb-cheek pb-cheek--left" />
        <span className="pb-cheek pb-cheek--right" />
        <span className="pb-mouth" />
      </div>
      <div className="pb-mascot-body" aria-hidden="true">
        <span className="pb-arm pb-arm--left" />
        <span className="pb-arm pb-arm--right" />
      </div>
    </div>
  );
}
