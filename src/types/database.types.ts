export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      shops: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          category: string;
          location: string;
          description: string;
          image_url: string;
          is_open: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          category: string;
          location: string;
          description: string;
          image_url: string;
          is_open?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          name?: string;
          category?: string;
          location?: string;
          description?: string;
          image_url?: string;
          is_open?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "shops_owner_id_fkey";
            columns: ["owner_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      bookings: {
        Row: {
          id: string;
          created_at: string;
          shop_id: string;
          user_id: string;
          customer_name: string | null;
          status: "waiting" | "serving" | "completed" | "cancelled";
          joined_at: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          shop_id: string;
          user_id: string;
          customer_name?: string | null;
          status?: "waiting" | "serving" | "completed" | "cancelled";
          joined_at?: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          shop_id?: string;
          user_id?: string;
          customer_name?: string | null;
          status?: "waiting" | "serving" | "completed" | "cancelled";
          joined_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_shop_id_fkey";
            columns: ["shop_id"];
            isOneToOne: false;
            referencedRelation: "shops";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          updated_at: string | null;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      queue_counts: {
        Args: { p_shop_id: string };
        Returns: number;
      };
      queue_position: {
        Args: { p_shop_id: string; p_created_at: string };
        Returns: number;
      };
      shop_waiting_counts: {
        Args: Record<string, never>;
        Returns: { shop_id: string; waiting_count: number }[];
      };
      join_queue: {
        Args: { p_shop_id: string; p_customer_name?: string | null };
        Returns: Database["public"]["Tables"]["bookings"]["Row"];
      };
      call_next: {
        Args: { p_shop_id: string };
        Returns: Database["public"]["Tables"]["bookings"]["Row"] | null;
      };
      finish_session: {
        Args: { p_shop_id: string };
        Returns: void;
      };
      cancel_booking: {
        Args: { p_booking_id: string };
        Returns: void;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type ShopRow = Database["public"]["Tables"]["shops"]["Row"];
export type BookingRow = Database["public"]["Tables"]["bookings"]["Row"];
export type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
export type BookingStatus = BookingRow["status"];
