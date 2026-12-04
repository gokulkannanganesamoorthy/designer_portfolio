import { tamilTitles } from '@/lib/data';

type Props = {
  name: keyof typeof tamilTitles;
  className?: string;
  style?: React.CSSProperties;
};

// A Tamil word that sits over a section title. Hover reveals the meaning.
export default function TamilWord({ name, className = '', style }: Props) {
  const { word, meaning } = tamilTitles[name];
  return (
    <span
      className={`tamil-word ${className}`}
      data-meaning={meaning}
      style={style}
      aria-hidden="true"
    >
      <span lang="ta">{word}</span>
    </span>
  );
}
