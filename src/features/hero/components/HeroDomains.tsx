import { motion } from 'framer-motion';

import { CodeText } from '@/components';

import { heroRevealMotion } from '../hero.motion';

type HeroDomainsProps = {
  domains: readonly string[];
  reveal: boolean;
};

/** Renders a concise, content-configurable core-domain group. */
export function HeroDomains({ domains, reveal }: HeroDomainsProps) {
  return (
    <motion.div
      animate={reveal ? 'visible' : 'hidden'}
      initial="hidden"
      variants={heroRevealMotion.context}
    >
      <ul className="flex flex-wrap gap-layout-sm" aria-label="Core domains">
        {domains.map((domain) => (
          <li
            key={domain}
            className="border border-border bg-surface px-layout-sm py-layout-xs"
          >
            <CodeText>{domain}</CodeText>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
