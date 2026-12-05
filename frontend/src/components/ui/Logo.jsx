// ADDS logo (docs/design/assets/logo/LOGO.md): brain mark, optionally with the "adds" wordmark.
// Use tone="reverse" on forest and primary backgrounds.
import mark from '../../assets/logo/adds-mark.svg';
import markReverse from '../../assets/logo/adds-mark-reverse.svg';

export default function Logo({ tone = 'default', size = 28, wordmark = true }) {
  return (
    <>
      <img src={tone === 'reverse' ? markReverse : mark} width={size} height={size} alt="" />
      {wordmark && 'adds'}
    </>
  );
}
