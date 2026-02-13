export interface Festival {
  id: number;
  slug: string;
  name: string;
  city: string;
  region: string | null;
  month: string;
  weekend_description: string | null;
  description: string | null;
  sunrise_time: string | null;
  spectator_tips: string | null;
  sponsor_only_field_flights: boolean;
  public_rides_sold_by_festival: boolean;
  booking_embed_code: string | null;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface FestivalDay {
  id: number;
  festival_id: number;
  day_date: Date;
  day_name: string | null;
  status: 'go' | 'hold' | 'canceled' | 'pending';
  availability_label: 'limited' | 'sold-out' | null;
  last_updated_at: Date | null;
  last_updated_by: number | null;
  created_at: Date;
}

export interface Glow {
  id: number;
  slug: string;
  name: string;
  city: string;
  location_description: string | null;
  glow_date: Date;
  start_time: string | null;
  spectator_notes: string | null;
  booking_embed_code: string | null;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface AdminUser {
  id: number;
  email: string;
  password_hash: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface AuditLog {
  id: number;
  user_id: number | null;
  action: string;
  entity_type: string;
  entity_id: number | null;
  changes: Record<string, any> | null;
  ip_address: string | null;
  created_at: Date;
}

export type StatusBadge = 'go' | 'hold' | 'canceled' | 'pending';
export type AvailabilityLabel = 'limited' | 'sold-out' | null;
