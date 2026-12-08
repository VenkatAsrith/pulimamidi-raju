import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { assetUrl } from '../utils/assets';
import { AnimatedHeadline } from './AnimatedText';

export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, isVisible] = useRevealOnScroll();
  return (
    <Tag ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <Reveal className={`section-header ${center ? 'section-header--center' : ''}`.trim()}>
      <span className="eyebrow">{eyebrow}</span>
      <AnimatedHeadline as="h2" className="section-title" text={title} />
      <p className="section-subtitle">{subtitle}</p>
      <img className="lotus-rule" src={assetUrl('/assets/icons/lotus-divider.svg')} alt="" width="48" height="20" />
    </Reveal>
  );
}
