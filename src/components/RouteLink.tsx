import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { serializeRouteToPath } from '../lib/routes';
import type { PageRoute } from '../types';

interface RouteLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  route: PageRoute;
  onNavigate: () => void;
}

const DISPLAY = /(^|\s)(flex|inline-flex|block|inline-block|grid|hidden)(\s|$)/;
const FIXED_HEIGHT = /(^|\s)h-(\d+|\[)/;

/** Browsers centre button text by default but not link text, so fill in a matching display. */
function withDisplay(className = '') {
  if (DISPLAY.test(className)) return className;
  return FIXED_HEIGHT.test(className)
    ? `inline-flex items-center justify-center ${className}`
    : `inline-block ${className}`;
}

/** A real, crawlable link that navigates in-app on a plain click. */
export function RouteLink({ route, onNavigate, children, className, ...rest }: RouteLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate();
  };
  return (
    <a {...rest} className={withDisplay(className)} href={serializeRouteToPath(route)} onClick={handleClick}>
      {children}
    </a>
  );
}
