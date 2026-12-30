import React from "react";
import { Link } from "react-router-dom";
import { Clock, Users, MapPin } from "./icons";
import type { Shop } from "../types/queue";
import { estimateWaitMinutes } from "../lib/wait";

interface ShopCardProps {
  shop: Shop;
}

const ShopCard: React.FC<ShopCardProps> = ({ shop }) => {
  return (
    <Link
      to={`/shop/${shop.id}`}
      state={{ from: "/explore" }}
      className="group block"
    >
      <div className="bg-card rounded-xl border border-line overflow-hidden hover:border-ink hover:shadow-[4px_4px_0_0_var(--line)] transition-all duration-200 h-full">
        <div className="relative h-44 overflow-hidden bg-surface">
          <img
            src={shop.image_url}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-card/95 backdrop-blur px-2.5 py-1 rounded font-mono text-[11px] uppercase tracking-[0.14em] font-bold text-ink border border-line">
              {shop.category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-extrabold text-ink tracking-tight truncate">
            {shop.name}
          </h3>
          <p className="text-ink-muted text-sm font-medium flex items-center gap-1.5 mt-1.5 mb-6">
            <MapPin size={13} /> {shop.location}
          </p>

          <div className="flex justify-between items-center pt-5 border-t border-line">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-ink-muted" />
              <span className="font-mono text-xs font-bold text-ink">
                {shop.currentQueue || 0} in line
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-ink-muted">
              <Clock size={14} />
              <span className="font-mono text-xs font-bold">
                ~{estimateWaitMinutes(shop.currentQueue, shop.avgWaitMinutes)}m
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ShopCard;
