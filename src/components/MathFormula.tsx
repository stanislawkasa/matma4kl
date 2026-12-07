import { useMemo } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  tex: string;
  display?: boolean;
  className?: string;
}

export function MathFormula({ tex, display = false, className = '' }: MathFormulaProps) {
  const html = useMemo(() => {
    return katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
  }, [tex, display]);

  if (display) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
