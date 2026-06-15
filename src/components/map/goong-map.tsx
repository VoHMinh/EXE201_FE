"use client";

import { MapPin } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Point = { lat?: number | null; lng?: number | null; label?: string | null };
type Coordinate = { lat: number; lng: number };

type GoongMapProps = {
  points: Point[];
  className?: string;
  center?: Coordinate;
  zoom?: number;
  draggable?: boolean;
  onMarkerChange?: (coordinate: Coordinate) => void;
};

type MapInstance = { remove: () => void; flyTo?: (options: { center: [number, number]; zoom?: number }) => void };
type MarkerInstance = {
  setLngLat: (coordinate: [number, number]) => MarkerInstance;
  addTo: (map: unknown) => MarkerInstance;
  on?: (event: string, callback: () => void) => void;
  getLngLat?: () => { lat: number; lng: number };
};

const mapKey = process.env.NEXT_PUBLIC_GOONG_MAPTILES_KEY ?? "";

export function GoongMap({ points, className = "", center, zoom = 15, draggable = false, onMarkerChange }: GoongMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapInstance | null>(null);
  const markerChangeRef = useRef(onMarkerChange);
  const [error, setError] = useState("");
  const valid = useMemo(() => points.filter((point): point is { lat: number; lng: number; label?: string | null } =>
    typeof point.lat === "number" && Number.isFinite(point.lat) && typeof point.lng === "number" && Number.isFinite(point.lng)), [points]);
  const coordinateKey = valid.map((point) => `${point.lat},${point.lng}`).join("|");

  useEffect(() => {
    markerChangeRef.current = onMarkerChange;
  }, [onMarkerChange]);

  useEffect(() => {
    if (!mapKey || !containerRef.current || valid.length === 0) return;
    let disposed = false;
    void import("@goongmaps/goong-js").then((module) => {
      if (disposed || !containerRef.current) return;
      const goong = module.default;
      goong.accessToken = mapKey;
      const first = center ?? valid[0];
      const map = new goong.Map({
        container: containerRef.current,
        style: "https://tiles.goong.io/assets/goong_map_web.json",
        center: [first.lng, first.lat],
        zoom,
      }) as unknown as MapInstance;
      mapRef.current = map;
      const MarkerConstructor = goong.Marker as unknown as new (
        options?: { draggable?: boolean }
      ) => MarkerInstance;
      valid.forEach((point, index) => {
        const marker = new MarkerConstructor({ draggable: draggable && index === 0 })
          .setLngLat([point.lng, point.lat])
          .addTo(map as unknown);
        if (draggable && index === 0 && marker.on && marker.getLngLat) {
          marker.on("dragend", () => {
            const next = marker.getLngLat?.();
            if (next) markerChangeRef.current?.({ lat: next.lat, lng: next.lng });
          });
        }
      });
      setError("");
    }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)));
    return () => {
      disposed = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [center, coordinateKey, draggable, valid, zoom]);

  const fallbackMessage = !mapKey
    ? "Chưa cấu hình NEXT_PUBLIC_GOONG_MAPTILES_KEY"
    : valid.length === 0
      ? "Chọn một địa chỉ để hiển thị bản đồ"
      : error;

  if (fallbackMessage) {
    return (
      <div className={`flex min-h-72 items-center justify-center border border-[#d9d8d0] bg-[#ecefe8] p-5 text-center text-sm text-[#5d6258] ${className}`}>
        <div className="space-y-2"><MapPin className="mx-auto size-6 text-[#18563f]" /><p>{fallbackMessage}</p></div>
      </div>
    );
  }

  return <div ref={containerRef} className={`min-h-72 overflow-hidden border border-[#d9d8d0] ${className}`} />;
}
