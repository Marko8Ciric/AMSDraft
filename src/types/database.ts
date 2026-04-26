export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'admin' | 'student'
export type ExamType = 'midterm' | 'final' | 'quiz' | 'practice'
export type Term = 'W1' | 'W2' | 'S1' | 'S2'

export interface Database {
  public: {
    Tables: {
      courses: {
        Row: {
          id: string
          code: string
          title: string
          department: string
          faculty: string
          created_at: string
        }
        Insert: {
          id?: string
          code: string
          title: string
          department: string
          faculty: string
          created_at?: string
        }
        Update: {
          id?: string
          code?: string
          title?: string
          department?: string
          faculty?: string
          created_at?: string
        }
        Relationships: []
      }
      exams: {
        Row: {
          id: string
          course_id: string
          year: number
          term: Term
          exam_type: ExamType
          instructor: string | null
          file_url: string
          answer_key_url: string | null
          has_solutions: boolean
          uploaded_by: string
          uploaded_at: string
          is_active: boolean
        }
        Insert: {
          id?: string
          course_id: string
          year: number
          term: Term
          exam_type: ExamType
          instructor?: string | null
          file_url: string
          answer_key_url?: string | null
          has_solutions?: boolean
          uploaded_by: string
          uploaded_at?: string
          is_active?: boolean
        }
        Update: {
          id?: string
          course_id?: string
          year?: number
          term?: Term
          exam_type?: ExamType
          instructor?: string | null
          file_url?: string
          answer_key_url?: string | null
          has_solutions?: boolean
          uploaded_by?: string
          uploaded_at?: string
          is_active?: boolean
        }
        Relationships: [
          {
            foreignKeyName: 'exams_course_id_fkey'
            columns: ['course_id']
            isOneToOne: false
            referencedRelation: 'courses'
            referencedColumns: ['id']
          },
        ]
      }
      download_logs: {
        Row: {
          id: string
          exam_id: string
          user_email: string
          downloaded_at: string
        }
        Insert: {
          id?: string
          exam_id: string
          user_email: string
          downloaded_at?: string
        }
        Update: {
          id?: string
          exam_id?: string
          user_email?: string
          downloaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'download_logs_exam_id_fkey'
            columns: ['exam_id']
            isOneToOne: false
            referencedRelation: 'exams'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      exam_type: ExamType
      term: Term
      user_role: UserRole
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Course = Database['public']['Tables']['courses']['Row']
export type Exam = Database['public']['Tables']['exams']['Row']
export type DownloadLog = Database['public']['Tables']['download_logs']['Row']

export interface ExamWithCourse extends Exam {
  courses: Course | { id: string; code: string; title: string } | null
}
