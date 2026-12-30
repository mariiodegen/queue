import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase, unwrapError } from "../lib/supabaseClient";
import { DEFAULT_WAIT_MINUTES } from "../lib/wait";
import type { BookingRow, ShopRow } from "../types/database.types";
import type { Booking, Shop } from "../types/queue";

export interface MyBooking extends Booking {
  position: number | null;
}

export interface ShopQueue {
  serving: BookingRow | null;
  waiting: BookingRow[];
}

const SHOP_SELECT = "*" as const;

function mapShop(row: ShopRow, waitingCount: number): Shop {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    location: row.location,
    description: row.description,
    image_url: row.image_url,
    owner_id: row.owner_id,
    avgWaitMinutes: DEFAULT_WAIT_MINUTES,
    currentQueue: waitingCount,
  };
}

/** Subscribe to booking changes; returns an unsubscribe callback. */
function watchBookings(filter: string, onChange: () => void) {
  const channel = supabase
    .channel(`rt-${filter}-${Math.random().toString(36).slice(2, 8)}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "bookings", filter },
      onChange,
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Shops", "Shop", "MyShop", "MyBookings", "ShopQueue"],
  endpoints: (builder) => ({
    getShops: builder.query<Shop[], void>({
      queryFn: async () => {
        const [shopsRes, countsRes] = await Promise.all([
          supabase.from("shops").select(SHOP_SELECT),
          supabase.rpc("shop_waiting_counts"),
        ]);
        unwrapError(shopsRes.error);
        unwrapError(countsRes.error);

        const counts = new Map<string, number>();
        (countsRes.data ?? []).forEach((row) =>
          counts.set(row.shop_id, Number(row.waiting_count)),
        );
        return {
          data: (shopsRes.data ?? []).map((row) =>
            mapShop(row, counts.get(row.id) ?? 0),
          ),
        };
      },
      providesTags: ["Shops"],
      // Anon cannot receive booking realtime events under RLS; poll as fallback.
      async onCacheEntryAdded(_arg, { cacheDataLoaded, cacheEntryRemoved, dispatch }) {
        await cacheDataLoaded;
        const refresh = () => {
          void dispatch(api.util.invalidateTags(["Shops"]));
        };
        const stop = watchBookings("status=eq.waiting", refresh);
        const timer = setInterval(refresh, 30_000);
        await cacheEntryRemoved;
        clearInterval(timer);
        stop();
      },
    }),

    getShop: builder.query<Shop | null, string>({
      queryFn: async (id) => {
        const [shopRes, countRes] = await Promise.all([
          supabase.from("shops").select("*").eq("id", id).maybeSingle(),
          supabase.rpc("queue_counts", { p_shop_id: id }),
        ]);
        unwrapError(shopRes.error);
        unwrapError(countRes.error);
        return {
          data: shopRes.data ? mapShop(shopRes.data, Number(countRes.data ?? 0)) : null,
        };
      },
      providesTags: (_res, _err, id) => [{ type: "Shop", id }],
      async onCacheEntryAdded(arg, { cacheDataLoaded, cacheEntryRemoved, dispatch }) {
        await cacheDataLoaded;
        const refresh = () => {
          void dispatch(api.util.invalidateTags([{ type: "Shop", id: arg }]));
        };
        const stop = watchBookings(`shop_id=eq.${arg}`, refresh);
        const timer = setInterval(refresh, 30_000);
        await cacheEntryRemoved;
        clearInterval(timer);
        stop();
      },
    }),

    getMyBookings: builder.query<MyBooking[], string>({
      queryFn: async (userId) => {
        const { data, error } = await supabase
          .from("bookings")
          .select("*, shops:shop_id (name, location)")
          .eq("user_id", userId)
          .in("status", ["waiting", "serving"])
          .order("created_at", { ascending: false });
        unwrapError(error);

        const rows = data ?? [];
        const positions = await Promise.all(
          rows.map((row) =>
            supabase.rpc("queue_position", {
              p_shop_id: row.shop_id,
              p_created_at: row.created_at,
            }),
          ),
        );
        positions.forEach((p) => unwrapError(p.error));

        return {
          data: rows.map((row, i) => ({
            ...row,
            customer_name: row.customer_name ?? "",
            joined_at: row.joined_at ?? row.created_at,
            shops: Array.isArray(row.shops) ? row.shops[0] : row.shops,
            position: row.status === "waiting"
              ? Number(positions[i].data ?? 1)
              : null,
          })) as MyBooking[],
        };
      },
      providesTags: ["MyBookings"],
      async onCacheEntryAdded(arg, { cacheDataLoaded, cacheEntryRemoved, dispatch }) {
        await cacheDataLoaded;
        const stop = watchBookings(`user_id=eq.${arg}`, () => {
          void dispatch(api.util.invalidateTags(["MyBookings"]));
        });
        await cacheEntryRemoved;
        stop();
      },
    }),

    getMyShop: builder.query<ShopRow | null, string>({
      queryFn: async (ownerId) => {
        const { data, error } = await supabase
          .from("shops")
          .select("*")
          .eq("owner_id", ownerId)
          .maybeSingle();
        unwrapError(error);
        return { data };
      },
      providesTags: ["MyShop"],
    }),

    getShopQueue: builder.query<ShopQueue, string>({
      queryFn: async (shopId) => {
        const { data, error } = await supabase
          .from("bookings")
          .select("*")
          .eq("shop_id", shopId)
          .in("status", ["waiting", "serving"])
          .order("created_at", { ascending: true });
        unwrapError(error);

        const rows = data ?? [];
        return {
          data: {
            serving: rows.find((b) => b.status === "serving") ?? null,
            waiting: rows.filter((b) => b.status === "waiting"),
          },
        };
      },
      providesTags: (_res, _err, shopId) => [{ type: "ShopQueue", id: shopId }],
      async onCacheEntryAdded(arg, { cacheDataLoaded, cacheEntryRemoved, dispatch }) {
        await cacheDataLoaded;
        const stop = watchBookings(`shop_id=eq.${arg}`, () => {
          void dispatch(api.util.invalidateTags([{ type: "ShopQueue", id: arg }]));
        });
        await cacheEntryRemoved;
        stop();
      },
    }),

    syncProfile: builder.mutation<void, { id: string; fullName: string | null; avatarUrl: string }>({
      queryFn: async ({ id, fullName, avatarUrl }) => {
        const { error } = await supabase.from("profiles").upsert({
          id,
          full_name: fullName,
          avatar_url: avatarUrl,
        });
        unwrapError(error);
        return { data: undefined };
      },
    }),

    joinQueue: builder.mutation<BookingRow, { shopId: string; customerName: string | null }>({
      queryFn: async ({ shopId, customerName }) => {
        const { data, error } = await supabase.rpc("join_queue", {
          p_shop_id: shopId,
          p_customer_name: customerName,
        });
        unwrapError(error);
        return { data: data! };
      },
      invalidatesTags: ["MyBookings", "Shops", "Shop", "ShopQueue"],
    }),

    cancelBooking: builder.mutation<void, string>({
      queryFn: async (bookingId) => {
        const { error } = await supabase.rpc("cancel_booking", {
          p_booking_id: bookingId,
        });
        unwrapError(error);
        return { data: undefined };
      },
      invalidatesTags: ["MyBookings", "Shops", "Shop", "ShopQueue"],
    }),

    callNext: builder.mutation<BookingRow | null, string>({
      queryFn: async (shopId) => {
        const { data, error } = await supabase.rpc("call_next", {
          p_shop_id: shopId,
        });
        unwrapError(error);
        return { data };
      },
      invalidatesTags: ["MyBookings", "Shops", "Shop", "ShopQueue"],
    }),

    finishSession: builder.mutation<void, string>({
      queryFn: async (shopId) => {
        const { error } = await supabase.rpc("finish_session", {
          p_shop_id: shopId,
        });
        unwrapError(error);
        return { data: undefined };
      },
      invalidatesTags: ["MyBookings", "Shops", "Shop", "ShopQueue"],
    }),

    createShop: builder.mutation<void, {
      ownerId: string;
      name: string;
      category: string;
      location: string;
      description: string;
      imageFile: File;
    }>({
      queryFn: async ({ ownerId, name, category, location, description, imageFile }) => {
        const fileName = `${ownerId}/${Date.now()}`;
        const { error: uploadError } = await supabase.storage
          .from("shop-images")
          .upload(fileName, imageFile);
        unwrapError(uploadError);

        const { data: urlData } = supabase.storage
          .from("shop-images")
          .getPublicUrl(fileName);
        if (!urlData?.publicUrl) throw new Error("Could not build the image URL");

        const { error } = await supabase.from("shops").insert({
          owner_id: ownerId,
          name,
          category,
          location,
          description,
          image_url: urlData.publicUrl,
        });
        unwrapError(error);
        return { data: undefined };
      },
      invalidatesTags: ["Shops", "MyShop"],
    }),
  }),
});

export const {
  useGetShopsQuery,
  useGetShopQuery,
  useGetMyBookingsQuery,
  useGetMyShopQuery,
  useGetShopQueueQuery,
  useSyncProfileMutation,
  useJoinQueueMutation,
  useCancelBookingMutation,
  useCallNextMutation,
  useFinishSessionMutation,
  useCreateShopMutation,
} = api;
