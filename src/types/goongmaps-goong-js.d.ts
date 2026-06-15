declare module "@goongmaps/goong-js" {
  type LngLat = [number, number];

  type GoongMapInstance = {
    remove(): void;
  };

  type GoongMarkerInstance = {
    setLngLat(value: LngLat): GoongMarkerInstance;
    addTo(map: GoongMapInstance): GoongMarkerInstance;
  };

  type GoongMapConstructor = new (options: {
      container: HTMLElement;
      style: string;
      center: LngLat;
      zoom: number;
    }) => GoongMapInstance;

  type GoongMarkerConstructor = new () => GoongMarkerInstance;

  const goong: {
    accessToken: string;
    Map: GoongMapConstructor;
    Marker: GoongMarkerConstructor;
  };

  export default goong;
}
