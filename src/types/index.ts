export interface User {
  user_id: string;
  email: string;
  full_name?: string;
  has_profile?: boolean;
}

export interface Profile {
  user_id: string;
  full_name: string;
  dob: string;
  age: number;
  state: string;
  city: string;
  tenth_year?: number;
  tenth_percent?: number;
  twelfth_year?: number;
  twelfth_stream?: string;
  twelfth_percent?: number;
  degree?: string;
  degree_stream?: string;
  degree_year?: number;
  degree_cgpa?: number;
  current_exam_id: string;
  current_exam_name?: string;
  prep_start_date?: string;
  study_hours_per_day: number;
  updated_at: string;
}

export interface Topic {
  id: string;
  name: string;
  canonical_id?: string;
  estimated_hours: number;
  subtopics: string[];
  status?: 'NOT_STARTED' | 'STUDIED' | 'CONFIDENT';
  confidence?: number;
  updated_at?: string;
}

export interface Subject {
  id: string;
  name: string;
  weightage?: string;
  total_topics?: number;
  studied_count?: number;
  confident_count?: number;
  progress_percentage?: number;
  topics: Topic[];
}

export interface Exam {
  id: string;
  name: string;
  short_name: string;
  conducting_organization: string;
  category: string;
  education_level: string;
  subjects?: Subject[];
  subjects_count?: number;
  subjects_list?: string[];
  total_topics?: number;
  estimated_prep_hours?: number;
  eligibility?: {
    min_education: string;
    allowed_streams: string[];
    min_percentage: number;
    min_age: number;
    max_age: number;
    special_conditions?: string;
  };
  age_requirements?: string;
  application_information?: string;
  application_deadline?: string | null;
  exam_date?: string | null;
  official_source?: string;
  syllabus_source?: string;
  data_status: 'VERIFIED' | 'DEMO';
}

export interface PreparationProgress {
  user_id: string;
  exam_id: string;
  exam_name: string;
  short_name: string;
  total_topics: number;
  studied_topics: number;
  confident_topics: number;
  not_started_topics: number;
  overall_progress_percentage: number;
  completed_hours: number;
  total_estimated_hours: number;
  subjects: Subject[];
}

export interface EligibilityResult {
  eligible: boolean;
  status: string;
  user_age: number;
  required_age_range: string;
  required_education: string;
  user_education: string;
  reasons: string[];
  special_conditions?: string;
  data_status: 'VERIFIED' | 'DEMO';
}

export interface Recommendation {
  exam_id: string;
  name: string;
  short_name: string;
  conducting_organization: string;
  category: string;
  education_level: string;
  recommendation_score: number;
  match_tier: string;
  tier_color: string;
  overlap_percentage: number;
  readiness_percentage: number;
  missing_topics_count: number;
  estimated_additional_hours: number;
  estimated_weeks_to_bridge: number;
  eligibility: EligibilityResult;
  application_deadline?: string | null;
  exam_date?: string | null;
  data_status: 'VERIFIED' | 'DEMO';
  score_breakdown: {
    syllabus_overlap_component: number;
    readiness_component: number;
    eligibility_factor: number;
    effort_penalty: number;
  };
}

export interface ComparisonTopicItem {
  canonical_id: string;
  topic_id: string;
  name: string;
  subject: string;
  estimated_hours: number;
  subtopics: string[];
  status: 'NOT_STARTED' | 'STUDIED' | 'CONFIDENT';
  is_in_current_syllabus: boolean;
}

export interface ExamComparison {
  current_exam_id: string;
  current_exam_name: string;
  target_exam_id: string;
  target_exam_name: string;
  target_conducting_org: string;
  target_category: string;
  total_target_topics: number;
  overlapping_topic_count: number;
  missing_topic_count: number;
  overlap_percentage: number;
  readiness_percentage: number;
  common_subjects: string[];
  strong_overlap_topics: ComparisonTopicItem[];
  already_covered_topics: ComparisonTopicItem[];
  need_to_cover_topics: ComparisonTopicItem[];
  covered_hours: number;
  estimated_additional_hours: number;
  data_status: 'VERIFIED' | 'DEMO';
}

export interface HighLeverageTopic {
  canonical_id: string;
  topic_name: string;
  subject: string;
  estimated_hours: number;
  supported_exams_count: number;
  coverage_percentage: number;
  roi_multiplier: number;
  distinct_categories: string[];
  applicable_exams: { id: string; name: string; category: string }[];
  subtopics: string[];
  takeaway: string;
}

export interface AIExplanationResult {
  target_exam_id: string;
  target_exam_name: string;
  evidence_summary: any;
  ai_explanation: {
    verdict: string;
    executive_summary: string;
    key_advantages: string[];
    actionable_bridge_plan: string;
    roi_analysis: string;
    is_fallback?: boolean;
    note?: string;
  };
}
