import { BUSINESS_INFO } from '../data/catalog';

/** Renders the sales address with an entity-encoded @ so it is not plain text in the HTML. */
export function EmailText() {
  return <span dangerouslySetInnerHTML={{ __html: BUSINESS_INFO.email.replace('@', '&#64;') }} />;
}
