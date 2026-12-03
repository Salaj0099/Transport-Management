export interface Company {
  id: string;
  name: string;
  type: 'construction' | 'petrol_station' | 'other';
  created_at: string;
  updated_at: string;
}

export interface Vehicle {
  id: string;
  registration_no: string;
  company_id: string;
  make: string;
  model: string;
  year: number;
  chassis_no: string;
  engine_no: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Bluebook {
  id: string;
  vehicle_id: string;
  registration_no: string;
  issue_date: string;
  expiry_date: string;
  document_url: string;
  current_owner: string;
  created_at: string;
  updated_at: string;
}

export interface Insurance {
  id: string;
  vehicle_id: string;
  provider: string;
  policy_no: string;
  coverage_type: 'third_party' | 'comprehensive';
  start_date: string;
  end_date: string;
  document_url: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Guarantee {
  id: string;
  vehicle_id: string;
  provider: string;
  type: 'standard' | 'extended';
  start_date: string;
  end_date: string;
  document_url: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Reminder {
  id: string;
  vehicle_id: string;
  type: 'bluebook_renewal' | 'insurance_expiry' | 'guarantee_expiry';
  due_date: string;
  notified: boolean;
  created_at: string;
  updated_at: string;
}

export interface VehicleWithDocs extends Vehicle {
  bluebook?: Bluebook | null;
  insurance?: Insurance | null;
  guarantee?: Guarantee | null;
  reminders?: Reminder[];
}