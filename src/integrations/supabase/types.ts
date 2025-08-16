export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      articles: {
        Row: {
          author: string
          category: string
          created_at: string
          excerpt: string | null
          file_size_mb: number | null
          id: string
          pdf_file_name: string
          pdf_file_url: string
          publish_date: string
          read_time: string | null
          title: string
          updated_at: string
        }
        Insert: {
          author: string
          category: string
          created_at?: string
          excerpt?: string | null
          file_size_mb?: number | null
          id?: string
          pdf_file_name: string
          pdf_file_url: string
          publish_date?: string
          read_time?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          category?: string
          created_at?: string
          excerpt?: string | null
          file_size_mb?: number | null
          id?: string
          pdf_file_name?: string
          pdf_file_url?: string
          publish_date?: string
          read_time?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      audio_tracks: {
        Row: {
          audio_file_name: string
          audio_file_url: string
          created_at: string
          description: string | null
          duration: string
          file_size_mb: number | null
          id: string
          speaker: string
          title: string
          topic: string
          updated_at: string
        }
        Insert: {
          audio_file_name: string
          audio_file_url: string
          created_at?: string
          description?: string | null
          duration: string
          file_size_mb?: number | null
          id?: string
          speaker: string
          title: string
          topic: string
          updated_at?: string
        }
        Update: {
          audio_file_name?: string
          audio_file_url?: string
          created_at?: string
          description?: string | null
          duration?: string
          file_size_mb?: number | null
          id?: string
          speaker?: string
          title?: string
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      notices: {
        Row: {
          created_at: string
          description: string | null
          event_date: string | null
          id: string
          is_active: boolean | null
          notice_type: string
          poster_file_name: string
          poster_url: string
          priority: number | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          event_date?: string | null
          id?: string
          is_active?: boolean | null
          notice_type?: string
          poster_file_name: string
          poster_url: string
          priority?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_date?: string | null
          id?: string
          is_active?: boolean | null
          notice_type?: string
          poster_file_name?: string
          poster_url?: string
          priority?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      publications: {
        Row: {
          author: string
          category: string
          created_at: string
          description: string | null
          file_size_mb: number | null
          format: string | null
          id: string
          pages: number | null
          pdf_file_name: string
          pdf_file_url: string
          title: string
          updated_at: string
        }
        Insert: {
          author: string
          category: string
          created_at?: string
          description?: string | null
          file_size_mb?: number | null
          format?: string | null
          id?: string
          pages?: number | null
          pdf_file_name: string
          pdf_file_url: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          category?: string
          created_at?: string
          description?: string | null
          file_size_mb?: number | null
          format?: string | null
          id?: string
          pages?: number | null
          pdf_file_name?: string
          pdf_file_url?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      speakers: {
        Row: {
          color: string
          created_at: string
          folder_name: string
          id: string
          initials: string
          is_active: boolean
          name: string
          specialty: string | null
          updated_at: string
        }
        Insert: {
          color?: string
          created_at?: string
          folder_name: string
          id?: string
          initials: string
          is_active?: boolean
          name: string
          specialty?: string | null
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          folder_name?: string
          id?: string
          initials?: string
          is_active?: boolean
          name?: string
          specialty?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      welfare_projects: {
        Row: {
          beneficiaries: number | null
          created_at: string
          current_amount: number | null
          description: string | null
          end_date: string | null
          id: string
          image_file_name: string | null
          image_url: string | null
          is_active: boolean | null
          location: string | null
          priority: number | null
          start_date: string | null
          status: string
          target_amount: number | null
          title: string
          updated_at: string
        }
        Insert: {
          beneficiaries?: number | null
          created_at?: string
          current_amount?: number | null
          description?: string | null
          end_date?: string | null
          id?: string
          image_file_name?: string | null
          image_url?: string | null
          is_active?: boolean | null
          location?: string | null
          priority?: number | null
          start_date?: string | null
          status?: string
          target_amount?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          beneficiaries?: number | null
          created_at?: string
          current_amount?: number | null
          description?: string | null
          end_date?: string | null
          id?: string
          image_file_name?: string | null
          image_url?: string | null
          is_active?: boolean | null
          location?: string | null
          priority?: number | null
          start_date?: string | null
          status?: string
          target_amount?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
