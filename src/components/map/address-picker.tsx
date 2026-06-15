"use client";

import { CheckCircle2, Loader2, MapPin, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { GoongMap } from "@/components/map/goong-map";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LocationValue = {
  address: string;
  city: string;
  district?: string;
  lat?: number;
  lng?: number;
  confirmed: boolean;
};

type Prediction = { place_id: string; description: string };

export function AddressPicker({ value, onChange }: { value: LocationValue; onChange: (value: LocationValue) => void }) {
  const [input, setInput] = useState(value.address);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const sessionToken = useMemo(() => crypto.randomUUID(), []);

  useEffect(() => {
    if (input.trim().length < 3 || input === value.address) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/goong/autocomplete?input=${encodeURIComponent(input)}&sessionToken=${sessionToken}`, { signal: controller.signal });
        const payload = await response.json() as { predictions?: Prediction[] };
        setPredictions(payload.predictions ?? []);
      } finally {
        setLoading(false);
      }
    }, 350);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [input, sessionToken, value.address]);

  async function select(prediction: Prediction) {
    setLoading(true);
    try {
      const response = await fetch(`/api/goong/place-detail?placeId=${encodeURIComponent(prediction.place_id)}&sessionToken=${sessionToken}`);
      const payload = await response.json() as {
        result?: {
          formatted_address?: string;
          geometry?: { location?: { lat?: number; lng?: number } };
          compound?: { province?: string; district?: string };
        };
      };
      const result = payload.result;
      const lat = result?.geometry?.location?.lat;
      const lng = result?.geometry?.location?.lng;
      setInput(result?.formatted_address ?? prediction.description);
      setPredictions([]);
      onChange({
        address: result?.formatted_address ?? prediction.description,
        city: result?.compound?.province ?? value.city,
        district: result?.compound?.district,
        lat,
        lng,
        confirmed: false,
      });
    } finally {
      setLoading(false);
    }
  }

  async function markerChanged(coordinate: { lat: number; lng: number }) {
    let address = value.address;
    let city = value.city;
    let district = value.district;
    try {
      const response = await fetch(`/api/goong/reverse-geocode?lat=${coordinate.lat}&lng=${coordinate.lng}`);
      const payload = await response.json() as {
        results?: Array<{ formatted_address?: string; compound?: { province?: string; district?: string } }>;
      };
      const result = payload.results?.[0];
      address = result?.formatted_address ?? address;
      city = result?.compound?.province ?? city;
      district = result?.compound?.district ?? district;
      setInput(address);
    } finally {
      onChange({ address, city, district, ...coordinate, confirmed: true });
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="store-address">Địa chỉ cửa hàng</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 size-4 text-[#72786d]" />
          <Input id="store-address" className="pl-9" value={input} onChange={(event) => { setInput(event.target.value); setPredictions([]); onChange({ ...value, address: event.target.value, confirmed: false }); }} placeholder="Nhập số nhà, tên đường, phường/xã..." />
          {loading ? <Loader2 className="absolute right-3 top-3 size-4 animate-spin" /> : null}
          {predictions.length ? (
            <div className="absolute z-20 mt-1 w-full border border-[#d7dbd2] bg-white shadow-lg">
              {predictions.map((prediction) => <button type="button" key={prediction.place_id} className="flex w-full items-start gap-2 border-b border-[#eceee9] px-3 py-3 text-left text-sm last:border-0 hover:bg-[#f4f6f1]" onClick={() => void select(prediction)}><MapPin className="mt-0.5 size-4 shrink-0 text-[#18563f]" />{prediction.description}</button>)}
            </div>
          ) : null}
        </div>
      </div>
      <GoongMap draggable points={[{ lat: value.lat, lng: value.lng, label: value.address }]} onMarkerChange={(coordinate) => void markerChanged(coordinate)} />
      <div className="flex items-center justify-between gap-3 border border-[#d7dbd2] bg-[#f7f8f5] p-3 text-sm">
        <span>Kéo pin tới đúng cửa vào hoặc điểm khách nhận hàng.</span>
        <Badge variant={value.confirmed ? "default" : "secondary"}>{value.confirmed ? <><CheckCircle2 /> Đã xác nhận</> : "Chưa xác nhận pin"}</Badge>
      </div>
    </div>
  );
}
