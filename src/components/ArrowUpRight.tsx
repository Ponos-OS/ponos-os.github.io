import { StrokeIcon } from './StrokeIcon';

export function ArrowUpRight({ size = 16 }: { size?: number }) {
  return (
    <StrokeIcon size={size}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </StrokeIcon>
  );
}
