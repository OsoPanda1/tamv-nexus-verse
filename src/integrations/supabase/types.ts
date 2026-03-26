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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      assets: {
        Row: {
          asset_type: Database["public"]["Enums"]["asset_type"]
          category: string | null
          certificate_hash: string | null
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_certified: boolean | null
          metadata: Json | null
          owner_id: string | null
          title: string
        }
        Insert: {
          asset_type: Database["public"]["Enums"]["asset_type"]
          category?: string | null
          certificate_hash?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_certified?: boolean | null
          metadata?: Json | null
          owner_id?: string | null
          title: string
        }
        Update: {
          asset_type?: Database["public"]["Enums"]["asset_type"]
          category?: string | null
          certificate_hash?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_certified?: boolean | null
          metadata?: Json | null
          owner_id?: string | null
          title?: string
        }
        Relationships: []
      }
      audit_reports: {
        Row: {
          audit_data: Json
          certification_hash: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          generated_by: string | null
          id: string
          qr_code: string | null
          report_type: string
          status: string
          title: string
        }
        Insert: {
          audit_data?: Json
          certification_hash?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          generated_by?: string | null
          id?: string
          qr_code?: string | null
          report_type: string
          status?: string
          title: string
        }
        Update: {
          audit_data?: Json
          certification_hash?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          generated_by?: string | null
          id?: string
          qr_code?: string | null
          report_type?: string
          status?: string
          title?: string
        }
        Relationships: []
      }
      book_pi_registry: {
        Row: {
          asset_id: string | null
          content_hash: string
          created_at: string
          id: string
          legal_status: string | null
          metadata: Json
          qr_code: string | null
          timestamp: string
          user_id: string | null
          version: number
        }
        Insert: {
          asset_id?: string | null
          content_hash: string
          created_at?: string
          id?: string
          legal_status?: string | null
          metadata?: Json
          qr_code?: string | null
          timestamp?: string
          user_id?: string | null
          version?: number
        }
        Update: {
          asset_id?: string | null
          content_hash?: string
          created_at?: string
          id?: string
          legal_status?: string | null
          metadata?: Json
          qr_code?: string | null
          timestamp?: string
          user_id?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "book_pi_registry_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
        ]
      }
      channels: {
        Row: {
          category: string | null
          created_at: string
          creator_id: string | null
          description: string | null
          id: string
          is_public: boolean | null
          member_count: number | null
          metadata: Json | null
          name: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          creator_id?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          member_count?: number | null
          metadata?: Json | null
          name: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          creator_id?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          member_count?: number | null
          metadata?: Json | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      conversation_participants: {
        Row: {
          conversation_id: string | null
          id: string
          joined_at: string | null
          user_id: string | null
        }
        Insert: {
          conversation_id?: string | null
          id?: string
          joined_at?: string | null
          user_id?: string | null
        }
        Update: {
          conversation_id?: string | null
          id?: string
          joined_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string | null
          id: string
          is_group: boolean | null
          name: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_group?: boolean | null
          name?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_group?: boolean | null
          name?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      crisis_alerts: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          institution: string | null
          level: Database["public"]["Enums"]["alert_level"] | null
          reported_by: string | null
          resolved_at: string | null
          status: string | null
          title: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          institution?: string | null
          level?: Database["public"]["Enums"]["alert_level"] | null
          reported_by?: string | null
          resolved_at?: string | null
          status?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          institution?: string | null
          level?: Database["public"]["Enums"]["alert_level"] | null
          reported_by?: string | null
          resolved_at?: string | null
          status?: string | null
          title?: string
        }
        Relationships: []
      }
      dreamspaces: {
        Row: {
          category: string | null
          created_at: string | null
          creator_id: string | null
          description: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          rating: number | null
          title: string
          updated_at: string | null
          user_count: number | null
          xr_data: Json | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          rating?: number | null
          title: string
          updated_at?: string | null
          user_count?: number | null
          xr_data?: Json | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          rating?: number | null
          title?: string
          updated_at?: string | null
          user_count?: number | null
          xr_data?: Json | null
        }
        Relationships: []
      }
      evidence_sources: {
        Row: {
          authors: string | null
          bias_risk: string | null
          claim_id: string
          created_at: string
          doi: string | null
          exclusion_reason: string | null
          id: string
          inclusion_decision: string
          isbn: string | null
          jurisdiction: string | null
          publication_venue: string | null
          publication_year: number | null
          quality_score: string | null
          source_type: string
          summary: string | null
          synthesis_weight: number | null
          title: string
          url: string | null
        }
        Insert: {
          authors?: string | null
          bias_risk?: string | null
          claim_id: string
          created_at?: string
          doi?: string | null
          exclusion_reason?: string | null
          id?: string
          inclusion_decision?: string
          isbn?: string | null
          jurisdiction?: string | null
          publication_venue?: string | null
          publication_year?: number | null
          quality_score?: string | null
          source_type: string
          summary?: string | null
          synthesis_weight?: number | null
          title: string
          url?: string | null
        }
        Update: {
          authors?: string | null
          bias_risk?: string | null
          claim_id?: string
          created_at?: string
          doi?: string | null
          exclusion_reason?: string | null
          id?: string
          inclusion_decision?: string
          isbn?: string | null
          jurisdiction?: string | null
          publication_venue?: string | null
          publication_year?: number | null
          quality_score?: string | null
          source_type?: string
          summary?: string | null
          synthesis_weight?: number | null
          title?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evidence_sources_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "paradigm_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      fenix_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          auto_healing_attempted: boolean | null
          auto_healing_success: boolean | null
          created_at: string
          details: Json | null
          id: string
          message: string
          resolved_at: string | null
          severity: string
          source: string
          status: string
          updated_at: string
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type: string
          auto_healing_attempted?: boolean | null
          auto_healing_success?: boolean | null
          created_at?: string
          details?: Json | null
          id?: string
          message: string
          resolved_at?: string | null
          severity: string
          source: string
          status?: string
          updated_at?: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          auto_healing_attempted?: boolean | null
          auto_healing_success?: boolean | null
          created_at?: string
          details?: Json | null
          id?: string
          message?: string
          resolved_at?: string | null
          severity?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      fenix_metrics: {
        Row: {
          created_at: string
          id: string
          metric_name: string
          metric_unit: string | null
          metric_value: number
          source: string
          tags: Json | null
          timestamp: string
        }
        Insert: {
          created_at?: string
          id?: string
          metric_name: string
          metric_unit?: string | null
          metric_value: number
          source: string
          tags?: Json | null
          timestamp?: string
        }
        Update: {
          created_at?: string
          id?: string
          metric_name?: string
          metric_unit?: string | null
          metric_value?: number
          source?: string
          tags?: Json | null
          timestamp?: string
        }
        Relationships: []
      }
      groups: {
        Row: {
          category: string | null
          created_at: string
          creator_id: string | null
          description: string | null
          dreamspace_id: string | null
          id: string
          is_private: boolean | null
          member_count: number | null
          metadata: Json | null
          name: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          creator_id?: string | null
          description?: string | null
          dreamspace_id?: string | null
          id?: string
          is_private?: boolean | null
          member_count?: number | null
          metadata?: Json | null
          name: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          creator_id?: string | null
          description?: string | null
          dreamspace_id?: string | null
          id?: string
          is_private?: boolean | null
          member_count?: number | null
          metadata?: Json | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      isabella_conversations: {
        Row: {
          content: string
          created_at: string
          emotional_analysis: Json | null
          id: string
          message_role: string
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string
          emotional_analysis?: Json | null
          id?: string
          message_role: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          emotional_analysis?: Json | null
          id?: string
          message_role?: string
          user_id?: string | null
        }
        Relationships: []
      }
      kaos_sessions: {
        Row: {
          created_at: string
          current_track: number
          depth_3d: number
          host_id: string | null
          id: string
          is_playing: boolean
          playback_position: number
          resonance: number
          reverb: number
          title: string
          updated_at: string
          volume: number
        }
        Insert: {
          created_at?: string
          current_track?: number
          depth_3d?: number
          host_id?: string | null
          id?: string
          is_playing?: boolean
          playback_position?: number
          resonance?: number
          reverb?: number
          title: string
          updated_at?: string
          volume?: number
        }
        Update: {
          created_at?: string
          current_track?: number
          depth_3d?: number
          host_id?: string | null
          id?: string
          is_playing?: boolean
          playback_position?: number
          resonance?: number
          reverb?: number
          title?: string
          updated_at?: string
          volume?: number
        }
        Relationships: []
      }
      messages: {
        Row: {
          attachment_url: string | null
          content: string
          conversation_id: string | null
          created_at: string | null
          id: string
          sender_id: string | null
        }
        Insert: {
          attachment_url?: string | null
          content: string
          conversation_id?: string | null
          created_at?: string | null
          id?: string
          sender_id?: string | null
        }
        Update: {
          attachment_url?: string | null
          content?: string
          conversation_id?: string | null
          created_at?: string | null
          id?: string
          sender_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          action_url: string | null
          created_at: string
          id: string
          message: string
          metadata: Json | null
          priority: string
          read: boolean | null
          title: string
          type: string
          user_id: string | null
        }
        Insert: {
          action_url?: string | null
          created_at?: string
          id?: string
          message: string
          metadata?: Json | null
          priority?: string
          read?: boolean | null
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          action_url?: string | null
          created_at?: string
          id?: string
          message?: string
          metadata?: Json | null
          priority?: string
          read?: boolean | null
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      paradigm_claims: {
        Row: {
          audit_bundle_id: string | null
          book_pi_hash: string | null
          category: string
          created_at: string
          created_by: string | null
          decision_record_id: string | null
          eoct_policy_version: string | null
          evidence_level: string | null
          id: string
          is_featured: boolean | null
          origin: string | null
          ranking_weight: number | null
          record_type: string | null
          reviewed_by: string | null
          slug: string
          statement: string
          status: string
          title: string
          updated_at: string
          validated_at: string | null
          visibility: string | null
        }
        Insert: {
          audit_bundle_id?: string | null
          book_pi_hash?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          decision_record_id?: string | null
          eoct_policy_version?: string | null
          evidence_level?: string | null
          id?: string
          is_featured?: boolean | null
          origin?: string | null
          ranking_weight?: number | null
          record_type?: string | null
          reviewed_by?: string | null
          slug: string
          statement: string
          status?: string
          title: string
          updated_at?: string
          validated_at?: string | null
          visibility?: string | null
        }
        Update: {
          audit_bundle_id?: string | null
          book_pi_hash?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          decision_record_id?: string | null
          eoct_policy_version?: string | null
          evidence_level?: string | null
          id?: string
          is_featured?: boolean | null
          origin?: string | null
          ranking_weight?: number | null
          record_type?: string | null
          reviewed_by?: string | null
          slug?: string
          statement?: string
          status?: string
          title?: string
          updated_at?: string
          validated_at?: string | null
          visibility?: string | null
        }
        Relationships: []
      }
      pi_scores: {
        Row: {
          category: string | null
          created_at: string | null
          id: string
          reason: string | null
          score: number
          user_id: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          id?: string
          reason?: string | null
          score: number
          user_id?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          id?: string
          reason?: string | null
          score?: number
          user_id?: string | null
        }
        Relationships: []
      }
      prisma_records: {
        Row: {
          claim_id: string
          created_at: string
          exclusion_criteria: string | null
          flow_diagram: Json | null
          id: string
          inclusion_criteria: string | null
          records_excluded: number | null
          records_identified: number | null
          records_included: number | null
          records_screened: number | null
          search_strategy: Json
          synthesis_summary: string | null
          updated_at: string
        }
        Insert: {
          claim_id: string
          created_at?: string
          exclusion_criteria?: string | null
          flow_diagram?: Json | null
          id?: string
          inclusion_criteria?: string | null
          records_excluded?: number | null
          records_identified?: number | null
          records_included?: number | null
          records_screened?: number | null
          search_strategy?: Json
          synthesis_summary?: string | null
          updated_at?: string
        }
        Update: {
          claim_id?: string
          created_at?: string
          exclusion_criteria?: string | null
          flow_diagram?: Json | null
          id?: string
          inclusion_criteria?: string | null
          records_excluded?: number | null
          records_identified?: number | null
          records_included?: number | null
          records_screened?: number | null
          search_strategy?: Json
          synthesis_summary?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prisma_records_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "paradigm_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          full_name: string | null
          id: string
          membership_tier: Database["public"]["Enums"]["membership_tier"] | null
          pi_score: number | null
          updated_at: string | null
          username: string
          wallet_balance: number | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          membership_tier?:
            | Database["public"]["Enums"]["membership_tier"]
            | null
          pi_score?: number | null
          updated_at?: string | null
          username: string
          wallet_balance?: number | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          membership_tier?:
            | Database["public"]["Enums"]["membership_tier"]
            | null
          pi_score?: number | null
          updated_at?: string | null
          username?: string
          wallet_balance?: number | null
        }
        Relationships: []
      }
      rdm_businesses: {
        Row: {
          address: string | null
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_open: boolean | null
          lat: number
          lng: number
          name: string
          open_hours: Json | null
          owner_id: string | null
          phone: string | null
          rating: number | null
          revenue_trend: string | null
          tags: string[] | null
          updated_at: string
          website: string | null
        }
        Insert: {
          address?: string | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_open?: boolean | null
          lat: number
          lng: number
          name: string
          open_hours?: Json | null
          owner_id?: string | null
          phone?: string | null
          rating?: number | null
          revenue_trend?: string | null
          tags?: string[] | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_open?: boolean | null
          lat?: number
          lng?: number
          name?: string
          open_hours?: Json | null
          owner_id?: string | null
          phone?: string | null
          rating?: number | null
          revenue_trend?: string | null
          tags?: string[] | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      rdm_events: {
        Row: {
          attendees_count: number | null
          category: string | null
          created_at: string
          description: string | null
          duration_minutes: number | null
          id: string
          image_url: string | null
          is_active: boolean | null
          lat: number | null
          lng: number | null
          location: string | null
          organizer_id: string | null
          scheduled_at: string | null
          title: string
        }
        Insert: {
          attendees_count?: number | null
          category?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          lat?: number | null
          lng?: number | null
          location?: string | null
          organizer_id?: string | null
          scheduled_at?: string | null
          title: string
        }
        Update: {
          attendees_count?: number | null
          category?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          lat?: number | null
          lng?: number | null
          location?: string | null
          organizer_id?: string | null
          scheduled_at?: string | null
          title?: string
        }
        Relationships: []
      }
      rdm_places: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          lat: number
          lng: number
          name: string
          rating: number | null
          tags: string[] | null
          updated_at: string
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          lat: number
          lng: number
          name: string
          rating?: number | null
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          lat?: number
          lng?: number
          name?: string
          rating?: number | null
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      rdm_posts: {
        Row: {
          content: string
          created_at: string
          id: string
          image_url: string | null
          likes_count: number | null
          place_id: string | null
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          image_url?: string | null
          likes_count?: number | null
          place_id?: string | null
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          likes_count?: number | null
          place_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rdm_posts_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "rdm_places"
            referencedColumns: ["id"]
          },
        ]
      }
      rdm_routes: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          difficulty: string | null
          duration_minutes: number | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          name: string
          waypoints: Json | null
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          difficulty?: string | null
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          name: string
          waypoints?: Json | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          difficulty?: string | null
          duration_minutes?: number | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          name?: string
          waypoints?: Json | null
        }
        Relationships: []
      }
      recognition_wall_entries: {
        Row: {
          badge_icon: string | null
          claim_id: string
          created_at: string
          display_order: number | null
          featured_until: string | null
          headline: string
          id: string
          is_visible: boolean | null
          short_description: string | null
          tags: string[] | null
          updated_at: string
          view_count: number | null
        }
        Insert: {
          badge_icon?: string | null
          claim_id: string
          created_at?: string
          display_order?: number | null
          featured_until?: string | null
          headline: string
          id?: string
          is_visible?: boolean | null
          short_description?: string | null
          tags?: string[] | null
          updated_at?: string
          view_count?: number | null
        }
        Update: {
          badge_icon?: string | null
          claim_id?: string
          created_at?: string
          display_order?: number | null
          featured_until?: string | null
          headline?: string
          id?: string
          is_visible?: boolean | null
          short_description?: string | null
          tags?: string[] | null
          updated_at?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "recognition_wall_entries_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "paradigm_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      sensory_concerts: {
        Row: {
          created_at: string
          description: string | null
          duration_minutes: number | null
          host_id: string | null
          id: string
          is_active: boolean | null
          metadata: Json | null
          participants_count: number | null
          scheduled_at: string | null
          sensory_profile: Json | null
          title: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          host_id?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          participants_count?: number | null
          scheduled_at?: string | null
          sensory_profile?: Json | null
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          host_id?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          participants_count?: number | null
          scheduled_at?: string | null
          sensory_profile?: Json | null
          title?: string
        }
        Relationships: []
      }
      singularity_analysis: {
        Row: {
          analysis_type: string
          created_at: string
          domains_map: Json | null
          duplicates_found: Json | null
          id: string
          migration_plan: Json | null
          report_data: Json
          total_files: number | null
          total_lines: number | null
          total_repos: number | null
        }
        Insert: {
          analysis_type: string
          created_at?: string
          domains_map?: Json | null
          duplicates_found?: Json | null
          id?: string
          migration_plan?: Json | null
          report_data?: Json
          total_files?: number | null
          total_lines?: number | null
          total_repos?: number | null
        }
        Update: {
          analysis_type?: string
          created_at?: string
          domains_map?: Json | null
          duplicates_found?: Json | null
          id?: string
          migration_plan?: Json | null
          report_data?: Json
          total_files?: number | null
          total_lines?: number | null
          total_repos?: number | null
        }
        Relationships: []
      }
      singularity_operations: {
        Row: {
          completed_at: string | null
          error_message: string | null
          id: string
          log_data: Json | null
          operation_type: string
          repos_processed: number | null
          repos_total: number | null
          started_at: string
          status: string
        }
        Insert: {
          completed_at?: string | null
          error_message?: string | null
          id?: string
          log_data?: Json | null
          operation_type: string
          repos_processed?: number | null
          repos_total?: number | null
          started_at?: string
          status?: string
        }
        Update: {
          completed_at?: string | null
          error_message?: string | null
          id?: string
          log_data?: Json | null
          operation_type?: string
          repos_processed?: number | null
          repos_total?: number | null
          started_at?: string
          status?: string
        }
        Relationships: []
      }
      singularity_repos: {
        Row: {
          created_at: string
          default_branch: string | null
          description: string | null
          domain: string | null
          forks: number | null
          github_user: string
          id: string
          language: string | null
          last_absorbed_sha: string | null
          last_analyzed_at: string | null
          metadata: Json | null
          repo_name: string
          stars: number | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          default_branch?: string | null
          description?: string | null
          domain?: string | null
          forks?: number | null
          github_user?: string
          id?: string
          language?: string | null
          last_absorbed_sha?: string | null
          last_analyzed_at?: string | null
          metadata?: Json | null
          repo_name: string
          stars?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_branch?: string | null
          description?: string | null
          domain?: string | null
          forks?: number | null
          github_user?: string
          id?: string
          language?: string | null
          last_absorbed_sha?: string | null
          last_analyzed_at?: string | null
          metadata?: Json | null
          repo_name?: string
          stars?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      streams: {
        Row: {
          created_at: string | null
          description: string | null
          ended_at: string | null
          host_id: string | null
          id: string
          is_live: boolean | null
          scheduled_at: string | null
          started_at: string | null
          stream_url: string | null
          thumbnail_url: string | null
          title: string
          viewer_count: number | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          ended_at?: string | null
          host_id?: string | null
          id?: string
          is_live?: boolean | null
          scheduled_at?: string | null
          started_at?: string | null
          stream_url?: string | null
          thumbnail_url?: string | null
          title: string
          viewer_count?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          ended_at?: string | null
          host_id?: string | null
          id?: string
          is_live?: boolean | null
          scheduled_at?: string | null
          started_at?: string | null
          stream_url?: string | null
          thumbnail_url?: string | null
          title?: string
          viewer_count?: number | null
        }
        Relationships: []
      }
      system_backups: {
        Row: {
          backup_type: string
          completed_at: string | null
          created_at: string
          file_path: string | null
          hash: string | null
          id: string
          metadata: Json | null
          status: string
        }
        Insert: {
          backup_type: string
          completed_at?: string | null
          created_at?: string
          file_path?: string | null
          hash?: string | null
          id?: string
          metadata?: Json | null
          status?: string
        }
        Update: {
          backup_type?: string
          completed_at?: string | null
          created_at?: string
          file_path?: string | null
          hash?: string | null
          id?: string
          metadata?: Json | null
          status?: string
        }
        Relationships: []
      }
      tamv_behavior_analysis: {
        Row: {
          analysis_date: string
          anomaly_score: number | null
          category_distribution: Json | null
          created_at: string
          event_count: number | null
          id: string
          insights: Json | null
          risk_level: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          analysis_date?: string
          anomaly_score?: number | null
          category_distribution?: Json | null
          created_at?: string
          event_count?: number | null
          id?: string
          insights?: Json | null
          risk_level?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis_date?: string
          anomaly_score?: number | null
          category_distribution?: Json | null
          created_at?: string
          event_count?: number | null
          id?: string
          insights?: Json | null
          risk_level?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tamv_crums: {
        Row: {
          blockchain_index: number | null
          category: string
          created_at: string
          data: Json
          event_type: string
          id: string
          integrity_hash: string
          metadata: Json | null
          previous_hash: string | null
          session_id: string | null
          source: string
          timestamp: string
          user_id: string | null
        }
        Insert: {
          blockchain_index?: number | null
          category: string
          created_at?: string
          data?: Json
          event_type: string
          id?: string
          integrity_hash: string
          metadata?: Json | null
          previous_hash?: string | null
          session_id?: string | null
          source: string
          timestamp?: string
          user_id?: string | null
        }
        Update: {
          blockchain_index?: number | null
          category?: string
          created_at?: string
          data?: Json
          event_type?: string
          id?: string
          integrity_hash?: string
          metadata?: Json | null
          previous_hash?: string | null
          session_id?: string | null
          source?: string
          timestamp?: string
          user_id?: string | null
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          created_at: string | null
          description: string | null
          id: string
          recipient_id: string | null
          status: string | null
          transaction_type: Database["public"]["Enums"]["transaction_type"]
          user_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          description?: string | null
          id?: string
          recipient_id?: string | null
          status?: string | null
          transaction_type: Database["public"]["Enums"]["transaction_type"]
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string | null
          id?: string
          recipient_id?: string | null
          status?: string | null
          transaction_type?: Database["public"]["Enums"]["transaction_type"]
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_integrity_hash: {
        Args: {
          p_category: string
          p_data: Json
          p_event_type: string
          p_previous_hash: string
          p_timestamp: string
        }
        Returns: string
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
      alert_level: "low" | "medium" | "high" | "critical"
      app_role: "admin" | "moderator" | "user"
      asset_type: "nft" | "certificate" | "badge" | "document"
      membership_tier: "free" | "basic" | "premium" | "enterprise"
      transaction_type:
        | "deposit"
        | "withdrawal"
        | "transfer"
        | "gift"
        | "purchase"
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
      alert_level: ["low", "medium", "high", "critical"],
      app_role: ["admin", "moderator", "user"],
      asset_type: ["nft", "certificate", "badge", "document"],
      membership_tier: ["free", "basic", "premium", "enterprise"],
      transaction_type: [
        "deposit",
        "withdrawal",
        "transfer",
        "gift",
        "purchase",
      ],
    },
  },
} as const
