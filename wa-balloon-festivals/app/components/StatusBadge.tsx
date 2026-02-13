import styles from './StatusBadge.module.css';
import type { StatusBadge } from '@/types';

interface StatusBadgeProps {
  status: StatusBadge;
  size?: 'sm' | 'md' | 'lg';
}

const statusLabels: Record<StatusBadge, string> = {
  go: 'Flights are a go',
  hold: 'Weather hold',
  canceled: 'Canceled',
  pending: 'Status pending',
};

export default function StatusBadgeComponent({ status, size = 'md' }: StatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[status]} ${styles[size]}`}>
      {statusLabels[status]}
    </span>
  );
}
