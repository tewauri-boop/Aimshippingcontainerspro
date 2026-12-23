import {
  APIProvider,
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ArrowRight,
  Building2,
  Clock,
  ExternalLink,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { DepotLocation } from '../types';

const MAPS_ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];
const MAPS_API_KEY =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GOOGLE_MAPS_API_KEY || '';

interface SiteDefinition {
  id: string;
  label: string;
  kind: 'hq' | 'depot';
  depotName?: DepotLocation;
  query: string;
  subtitle: string;
  hours?: string;
}

interface ResolvedSite extends SiteDefinition {
  placeId?: string;
  displayName: string;
  formattedAddress: string;
  position: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

interface UserPinnedLocation {
  label: string;
  formattedAddress: string;
  position: google.maps.LatLngLiteral;
  source: 'search' | 'gps';
}

interface LocationMapSectionProps {
  mode?: 'depots' | 'hq';
  onSelectDepotStock?: (depot: DepotLocation) => void;
  lazy?: boolean;
}

const SITE_DEFINITIONS: SiteDefinition[] = [
  {
    id: 'hq-tootgarook',
    label: 'Victorian Headquarters',
    kind: 'hq',
    query: BUSINESS_INFO.hqLocation,
    subtitle: 'Registered Australian Office & Dispatch Desk',
    hours: 'Mon–Thurs 10am–5pm · Fri 10am–4pm · Sat 10am–1pm',
  },
  {
    id: 'depot-melbourne',
    label: 'Melbourne (VIC) Depot',
    kind: 'depot',
    depotName: 'Melbourne (VIC)',
    query: 'Port of Melbourne, VIC, Australia',
    subtitle: 'Serving Melbourne, Tootgarook, Geelong, Bendigo & VIC',
  },
  {
    id: 'depot-brisbane',
    label: 'Brisbane (QLD) Depot',
    kind: 'depot',
    depotName: 'Brisbane (QLD)',
    query: 'Port of Brisbane, QLD, Australia',
    subtitle: 'Serving Brisbane, Gold Coast, Sunshine Coast & North QLD',
  },
  {
    id: 'depot-sydney',
    label: 'Sydney (NSW) Depot',
    kind: 'depot',
    depotName: 'Sydney (NSW)',
    query: 'Port Botany, Sydney NSW, Australia',
    subtitle: 'Serving Sydney, Newcastle, Wollongong & Canberra (ACT)',
  },
  {
    id: 'depot-adelaide',
    label: 'Adelaide (SA) Depot',
    kind: 'depot',
    depotName: 'Adelaide (SA)',
    query: 'Port Adelaide, SA, Australia',
    subtitle: 'Serving Adelaide, SA, Darwin (NT) & Tasmania',
  },
  {
    id: 'depot-perth',
    label: 'Perth (WA) Depot',
    kind: 'depot',
    depotName: 'Perth (WA)',
    query: 'Fremantle Port, Perth WA, Australia',
    subtitle: 'Serving Perth, Fremantle, Bunbury & Regional WA',
  },
];

// Session-scoped in-memory cache (avoids repeat Places calls when navigating between Home & Contact)
const sessionLocationCache: Record<string, ResolvedSite> = {};
let hqAndDepotsErrorLatched = false;

function isQuotaError(err: unknown): boolean {
  const msg = String(
    err instanceof Error ? err.message : typeof err === 'object' && err !== null ? JSON.stringify(err) : err
  ).toUpperCase();
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QUOTA') ||
    msg.includes('429')
  );
}

function triggerQuotaBanner() {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
}

function haversineKm(a: google.maps.LatLngLiteral, b: google.maps.LatLngLiteral): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLng / 2);
  const h = s1 * s1 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * s2 * s2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

function buildDirectionsUrl(
  destination: string,
  origin?: google.maps.LatLngLiteral
): string {
  const params = new URLSearchParams({
    api: '1',
    destination,
  });
  if (origin) {
    params.set('origin', `${origin.lat},${origin.lng}`);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

interface SiteMarkerProps {
  site: ResolvedSite;
  isSelected: boolean;
  isNearest: boolean;
  userPosition?: google.maps.LatLngLiteral;
  onSelect: (id: string) => void;
  onClose: () => void;
  onSelectDepotStock?: (depot: DepotLocation) => void;
}

function SiteMarker({
  site,
  isSelected,
  isNearest,
  userPosition,
  onSelect,
  onClose,
  onSelectDepotStock,
}: SiteMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const isHq = site.kind === 'hq';

  const pinColors = isHq
    ? { background: '#D4AF37', borderColor: '#0B0F17', glyphColor: '#0B0F17' }
    : isNearest
      ? { background: '#059669', borderColor: '#064E3B', glyphColor: '#FFFFFF' }
      : { background: '#0B0F17', borderColor: '#D4AF37', glyphColor: '#F0D78C' };

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={site.position}
        title={site.label}
        zIndex={isSelected ? 40 : isHq ? 30 : isNearest ? 25 : 10}
        onClick={() => onSelect(site.id)}
      >
        <Pin
          background={pinColors.background}
          borderColor={pinColors.borderColor}
          glyphColor={pinColors.glyphColor}
          scale={isSelected ? 1.25 : isHq ? 1.15 : 1.0}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={290} onCloseClick={onClose}>
          <div className="p-1 text-[#0B0F17] space-y-2 min-w-[215px]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C6A1D]">
                  {isHq ? 'Registered HQ' : isNearest ? 'Nearest Dispatch Depot' : 'Dispatch Depot'}
                </p>
                <h4 className="font-display font-bold text-sm text-[#0B0F17] leading-snug">
                  {site.label}
                </h4>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{site.formattedAddress}</p>

            {site.hours && (
              <p className="text-[11px] text-slate-600 flex items-start gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#8C6A1D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{site.hours}</span>
              </p>
            )}

            <div className="pt-1.5 border-t border-slate-200 flex flex-wrap items-center gap-2">
              <a
                href={buildDirectionsUrl(
                  isHq ? BUSINESS_INFO.hqLocation : site.formattedAddress,
                  userPosition
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#0B0F17] text-[#F0D78C] text-[11px] font-semibold hover:bg-[#1a2233] transition-colors"
              >
                <Navigation className="w-3 h-3" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              {site.depotName && onSelectDepotStock && (
                <button
                  type="button"
                  onClick={() => onSelectDepotStock(site.depotName!)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#C8A24D] text-[#0B0F17] text-[11px] font-semibold hover:bg-[#FAF7EF] transition-colors"
                >
                  <span>View Stock</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
              )}

              {site.googleMapsURI && (
                <a
                  href={site.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-[#0B0F17] underline underline-offset-2"
                >
                  <span>Maps</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function UserLocationMarker({
  location,
  isOpen,
  onToggle,
  onClose,
}: {
  location: UserPinnedLocation;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={location.position}
        title={location.label}
        zIndex={50}
        onClick={onToggle}
      >
        <div className="w-5 h-5 rounded-full bg-emerald-500 border-[3px] border-white shadow-lg ring-2 ring-emerald-700/60" />
      </AdvancedMarker>

      {isOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onClose}>
          <div className="p-1 text-[#0B0F17] space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              {location.source === 'gps' ? 'Your Current Location' : 'Delivery Location'}
            </p>
            <p className="font-semibold text-xs text-[#0B0F17]">{location.label}</p>
            <p className="text-[11px] text-slate-600">{location.formattedAddress}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapCameraController({
  sites,
  selectedSiteId,
  userLocation,
  nearestSiteId,
  showAllTrigger,
}: {
  sites: ResolvedSite[];
  selectedSiteId: string | null;
  userLocation: UserPinnedLocation | null;
  nearestSiteId: string | null;
  showAllTrigger: number;
}) {
  const map = useMap();
  const initialFitDoneRef = useRef(false);

  // Initial fit to resolved sites
  useEffect(() => {
    if (!map || sites.length === 0 || initialFitDoneRef.current) return;
    initialFitDoneRef.current = true;
    if (sites.length === 1) {
      map.setCenter(sites[0].position);
      map.setZoom(14);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    sites.forEach((s) => bounds.extend(s.position));
    map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
  }, [map, sites]);

  // Explicit "Show All" reset trigger
  useEffect(() => {
    if (!map || showAllTrigger === 0 || sites.length === 0) return;
    if (sites.length === 1) {
      map.panTo(sites[0].position);
      map.setZoom(14);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    sites.forEach((s) => bounds.extend(s.position));
    map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
  }, [map, showAllTrigger, sites]);

  // Focus selected site when user picks one from the list or pin
  useEffect(() => {
    if (!map || !selectedSiteId) return;
    const target = sites.find((s) => s.id === selectedSiteId);
    if (!target) return;
    map.panTo(target.position);
    map.setZoom(target.kind === 'hq' ? 14 : 11);
  }, [map, selectedSiteId, sites]);

  // Fit bounds between user location and nearest depot when user sets their location
  useEffect(() => {
    if (!map || !userLocation) return;
    const nearest = nearestSiteId ? sites.find((s) => s.id === nearestSiteId) : null;
    if (nearest) {
      const bounds = new google.maps.LatLngBounds();
      bounds.extend(userLocation.position);
      bounds.extend(nearest.position);
      map.fitBounds(bounds, { top: 64, right: 64, bottom: 64, left: 64 });
    } else {
      map.panTo(userLocation.position);
      map.setZoom(11);
    }
  }, [map, userLocation, nearestSiteId, sites]);

  return null;
}

interface InnerMapProps {
  mode: 'depots' | 'hq';
  onSelectDepotStock?: (depot: DepotLocation) => void;
}

function LocationMapInner({ mode, onSelectDepotStock }: InnerMapProps) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [showAllSites, setShowAllSites] = useState(mode === 'depots');
  const [resolvedSites, setResolvedSites] = useState<ResolvedSite[]>(() =>
    Object.values(sessionLocationCache)
  );
  const [loadingSites, setLoadingSites] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(
    mode === 'hq' ? 'hq-tootgarook' : null
  );
  const [showAllTrigger, setShowAllTrigger] = useState(0);

  // User location search & geolocation
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [userLocation, setUserLocation] = useState<UserPinnedLocation | null>(null);
  const [userInfoOpen, setUserInfoOpen] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);

  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const fetchStartedRef = useRef(false);

  const activeDefinitions = useMemo(
    () => (showAllSites ? SITE_DEFINITIONS : [SITE_DEFINITIONS[0]]),
    [showAllSites]
  );

  // Resolve HQ + Australian depot coordinates live via Places API (New) — zero hardcoded coordinates
  useEffect(() => {
    if (!placesLib || fetchStartedRef.current) return;

    const missing = SITE_DEFINITIONS.filter((def) => !sessionLocationCache[def.id]);
    if (missing.length === 0) {
      setResolvedSites(SITE_DEFINITIONS.map((d) => sessionLocationCache[d.id]).filter(Boolean));
      return;
    }

    if (hqAndDepotsErrorLatched) {
      setLoadError('Live map locations are temporarily unavailable. Use the Google Maps links below.');
      return;
    }

    fetchStartedRef.current = true;
    setLoadingSites(true);
    setLoadError(null);

    let cancelled = false;

    const resolveAll = async () => {
      try {
        const results = await Promise.allSettled(
          missing.map(async (def) => {
            const response = await placesLib.Place.searchByText({
              textQuery: def.query,
              fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
              language: 'en-AU',
              region: 'AU',
              maxResultCount: 1,
              internalUsageAttributionIds: MAPS_ATTRIBUTION_IDS,
            });
            const place = response.places?.[0];
            if (!place || !place.location) {
              return null;
            }
            const resolved: ResolvedSite = {
              ...def,
              placeId: place.id,
              displayName: place.displayName || def.label,
              formattedAddress: place.formattedAddress || def.query,
              position: {
                lat: place.location.lat(),
                lng: place.location.lng(),
              },
              googleMapsURI: place.googleMapsURI ?? undefined,
            };
            sessionLocationCache[def.id] = resolved;
            return resolved;
          })
        );

        let sawQuota = false;
        let sawAnyFailure = false;
        results.forEach((res) => {
          if (res.status === 'rejected') {
            sawAnyFailure = true;
            if (isQuotaError(res.reason)) {
              sawQuota = true;
            }
          }
        });

        if (sawQuota) {
          hqAndDepotsErrorLatched = true;
          triggerQuotaBanner();
        }

        if (cancelled) return;

        const ordered = SITE_DEFINITIONS.map((d) => sessionLocationCache[d.id]).filter(Boolean);
        setResolvedSites(ordered);

        if (ordered.length === 0 && (sawAnyFailure || missing.length > 0)) {
          hqAndDepotsErrorLatched = true;
          setLoadError(
            sawQuota
              ? 'Google Maps quota reached. Please use the direct Google Maps links below for directions.'
              : 'Unable to load live depot coordinates right now. Please use the direct Google Maps links below.'
          );
        }
      } catch (err) {
        if (isQuotaError(err)) {
          triggerQuotaBanner();
        }
        hqAndDepotsErrorLatched = true;
        if (!cancelled) {
          setLoadError('Unable to load Google Maps locations at the moment.');
        }
      } finally {
        if (!cancelled) {
          setLoadingSites(false);
        }
      }
    };

    void resolveAll();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  // Visible sites depending on mode / toggle
  const visibleSites = useMemo(() => {
    const allowedIds = activeDefinitions.map((d) => d.id);
    return resolvedSites.filter((s) => allowedIds.includes(s.id));
  }, [resolvedSites, activeDefinitions]);

  // Nearest depot calculation when user sets their location
  const nearestDepot = useMemo(() => {
    if (!userLocation) return null;
    const depots = resolvedSites.filter((s) => s.kind === 'depot');
    if (depots.length === 0) return null;
    let closest = depots[0];
    let minKm = haversineKm(userLocation.position, closest.position);
    for (let i = 1; i < depots.length; i += 1) {
      const dist = haversineKm(userLocation.position, depots[i].position);
      if (dist < minKm) {
        minKm = dist;
        closest = depots[i];
      }
    }
    return { site: closest, distanceKm: Math.round(minKm) };
  }, [userLocation, resolvedSites]);

  // Debounced Places API (New) AutocompleteSuggestion search
  useEffect(() => {
    if (!placesLib || !showSuggestions) return;
    const trimmed = searchQuery.trim();
    if (trimmed.length < 3) {
      setSuggestions([]);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new placesLib.AutocompleteSessionToken();
        }
        const { suggestions: fetched } =
          await placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: trimmed,
            includedRegionCodes: ['au'],
            language: 'en-AU',
            region: 'AU',
            sessionToken: sessionTokenRef.current,
            internalUsageAttributionIds: MAPS_ATTRIBUTION_IDS,
          });
        if (!cancelled) {
          setSuggestions(fetched.slice(0, 5));
        }
      } catch (err) {
        if (isQuotaError(err)) {
          triggerQuotaBanner();
          setLocationNotice('Google Maps search quota reached. Try using the depot buttons below.');
        }
        if (!cancelled) {
          setSuggestions([]);
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [placesLib, searchQuery, showSuggestions]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      const prediction = suggestion.placePrediction;
      if (!prediction) return;

      setShowSuggestions(false);
      setLocationNotice(null);
      setSearchQuery(prediction.text.text);

      try {
        const place = prediction.toPlace();
        await place.fetchFields({
          fields: ['id', 'displayName', 'formattedAddress', 'location'],
        });
        // Session ends after fetchFields — reset token for next search session
        sessionTokenRef.current = null;

        if (!place.location) {
          setLocationNotice('No coordinates returned for that location. Try a nearby suburb.');
          return;
        }

        setShowAllSites(true);
        setSelectedSiteId(null);
        setUserLocation({
          label: place.displayName || prediction.mainText?.text || 'Selected Location',
          formattedAddress: place.formattedAddress || prediction.text.text,
          position: {
            lat: place.location.lat(),
            lng: place.location.lng(),
          },
          source: 'search',
        });
        setUserInfoOpen(true);
      } catch (err) {
        sessionTokenRef.current = null;
        if (isQuotaError(err)) {
          triggerQuotaBanner();
          setLocationNotice('Google Maps quota reached. Please try again later.');
        } else {
          setLocationNotice('Could not load details for that suburb. Please try another.');
        }
      }
    },
    []
  );

  // Explicit user-initiated geolocation (requires user click & browser consent)
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationNotice('Location access is not supported in this browser.');
      return;
    }
    setGeoLoading(true);
    setLocationNotice(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLoading(false);
        setShowAllSites(true);
        setSelectedSiteId(null);
        setUserLocation({
          label: 'Your Current Location',
          formattedAddress: 'Detected from browser location',
          position: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          },
          source: 'gps',
        });
        setUserInfoOpen(true);
      },
      (err) => {
        setGeoLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationNotice(
            'Location permission was declined. Enter your Australian suburb or postcode above instead.'
          );
        } else {
          setLocationNotice('Unable to detect your location. Please search your suburb instead.');
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  };

  const clearUserLocation = () => {
    setUserLocation(null);
    setUserInfoOpen(false);
    setSearchQuery('');
    setSuggestions([]);
    setLocationNotice(null);
    setShowAllTrigger((n) => n + 1);
  };

  const handleMapClick = useCallback(() => {
    setSelectedSiteId(null);
    setUserInfoOpen(false);
    setShowSuggestions(false);
  }, []);

  const initialBounds = useMemo(() => {
    if (visibleSites.length === 0) return undefined;
    if (visibleSites.length === 1) return undefined;
    let north = -90;
    let south = 90;
    let east = -180;
    let west = 180;
    visibleSites.forEach((s) => {
      north = Math.max(north, s.position.lat);
      south = Math.min(south, s.position.lat);
      east = Math.max(east, s.position.lng);
      west = Math.min(west, s.position.lng);
    });
    return { north, south, east, west };
  }, [visibleSites]);

  const mapFailed =
    apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B0F17] border border-[#D4AF37]/30 shadow-2xl">
      {/* Header Bar + Live Address/Suburb Search */}
      <div className="px-6 py-5 bg-[#0E1420] border-b border-[#D4AF37]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0D78C] inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>
              {mode === 'hq' ? 'Visit or Navigate to Our Office' : 'Interactive Yard & Depot Map'}
            </span>
          </p>
          <h3 className="font-display font-extrabold text-2xl text-white">
            {showAllSites
              ? 'Australian Headquarters & Dispatch Depots'
              : `${BUSINESS_INFO.brandName} — Tootgarook VIC`}
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:min-w-[440px]">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Find nearest depot by suburb or postcode..."
              aria-label="Search Australian suburb or postcode to find nearest depot"
              className="w-full h-10 pl-10 pr-8 rounded-md bg-[#0B0F17] border border-white/20 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearUserLocation}
                aria-label="Clear location search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {showSuggestions && suggestions.length > 0 && (
              <ul
                role="listbox"
                aria-label="Address suggestions"
                className="absolute z-40 left-0 right-0 mt-1.5 rounded-lg bg-[#0E1420] border border-[#D4AF37]/40 shadow-2xl overflow-hidden divide-y divide-white/10"
              >
                {suggestions.map((sug, idx) => {
                  const pred = sug.placePrediction;
                  if (!pred) return null;
                  return (
                    <li key={pred.placeId || idx}>
                      <button
                        type="button"
                        onClick={() => void handleSelectSuggestion(sug)}
                        className="w-full px-4 py-2.5 text-left hover:bg-white/10 transition-colors flex items-start gap-2.5"
                      >
                        <MapPin
                          className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-white truncate">
                            {pred.mainText?.text || pred.text.text}
                          </span>
                          {pred.secondaryText?.text && (
                            <span className="block text-[11px] text-slate-400 truncate">
                              {pred.secondaryText.text}
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={geoLoading}
            className="h-10 px-4 rounded-md border border-[#D4AF37]/50 bg-white/5 hover:bg-[#D4AF37]/15 text-[#F0D78C] text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-60"
          >
            <LocateFixed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{geoLoading ? 'Locating...' : 'Use My Location'}</span>
          </button>
        </div>
      </div>

      {/* Nearest Depot Highlight Strip or Location Notice */}
      {(nearestDepot || locationNotice) && (
        <div
          className={`px-6 py-3 border-b text-xs flex flex-wrap items-center justify-between gap-3 ${
            nearestDepot
              ? 'bg-emerald-950/60 border-emerald-500/30 text-emerald-100'
              : 'bg-amber-950/40 border-amber-500/30 text-amber-100'
          }`}
        >
          {nearestDepot ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-emerald-300">Nearest Depot:</span>
                <span className="font-semibold text-white">{nearestDepot.site.label}</span>
                <span className="font-mono text-emerald-200">
                  (~{nearestDepot.distanceKm.toLocaleString('en-AU')} km approx. direct distance)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={buildDirectionsUrl(
                    nearestDepot.site.formattedAddress,
                    userLocation?.position
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#F0D78C] hover:text-white underline underline-offset-4"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Get Driving Directions</span>
                </a>
                <button
                  type="button"
                  onClick={clearUserLocation}
                  className="text-slate-300 hover:text-white"
                >
                  Clear
                </button>
              </div>
            </>
          ) : (
            <span>{locationNotice}</span>
          )}
        </div>
      )}

      {/* Main Split: Location List Panel + Live Interactive Google Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Directory Panel */}
        <div className="lg:col-span-4 bg-[#0B0F17] border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 flex flex-col max-h-[520px]">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              {showAllSites ? '6 Australian Locations' : 'Headquarters Details'}
            </span>
            <div className="flex items-center gap-2">
              {showAllSites ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSiteId(null);
                    setShowAllTrigger((n) => n + 1);
                  }}
                  className="text-[11px] font-semibold text-[#F0D78C] hover:text-white transition-colors"
                >
                  Reset View
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowAllSites(true);
                    setSelectedSiteId(null);
                    setShowAllTrigger((n) => n + 1);
                  }}
                  className="text-[11px] font-semibold text-[#F0D78C] hover:text-white transition-colors"
                >
                  Show All Depots
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-white/10">
            {activeDefinitions.map((def) => {
              const resolved = resolvedSites.find((s) => s.id === def.id);
              const isSelected = selectedSiteId === def.id;
              const isNearest = nearestDepot?.site.id === def.id;
              const isHq = def.kind === 'hq';
              const directKm =
                userLocation && resolved
                  ? Math.round(haversineKm(userLocation.position, resolved.position))
                  : null;

              return (
                <div
                  key={def.id}
                  className={`p-4 transition-colors ${
                    isSelected
                      ? 'bg-[#D4AF37]/15 border-l-2 border-[#D4AF37]'
                      : isNearest
                        ? 'bg-emerald-500/10 border-l-2 border-emerald-400'
                        : 'hover:bg-white/5 border-l-2 border-transparent'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!resolved) return;
                      setUserInfoOpen(false);
                      setSelectedSiteId(def.id);
                    }}
                    className="w-full text-left space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {isHq ? (
                          <Building2
                            className="w-4 h-4 text-[#D4AF37] shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <MapPin
                            className={`w-4 h-4 shrink-0 ${
                              isNearest ? 'text-emerald-400' : 'text-[#F0D78C]'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-display font-extrabold text-sm text-white truncate">
                          {def.label}
                        </span>
                      </div>

                      {isNearest ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shrink-0">
                          Nearest
                        </span>
                      ) : isHq ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#F0D78C] border border-[#D4AF37]/40 shrink-0">
                          HQ
                        </span>
                      ) : null}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed pl-6">
                      {resolved?.formattedAddress || def.query}
                    </p>
                    <p className="text-[11px] text-slate-400 pl-6">{def.subtitle}</p>
                    {directKm !== null && (
                      <p className="text-[11px] font-mono text-emerald-300 pl-6">
                        ~{directKm.toLocaleString('en-AU')} km direct
                      </p>
                    )}
                    {def.hours && (
                      <p className="text-[11px] text-[#F0D78C]/90 pl-6 flex items-start gap-1.5 pt-0.5">
                        <Clock className="w-3 h-3 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{def.hours}</span>
                      </p>
                    )}
                  </button>

                  <div className="pl-6 pt-2.5 flex flex-wrap items-center gap-3">
                    <a
                      href={buildDirectionsUrl(
                        isHq ? BUSINESS_INFO.hqLocation : resolved?.formattedAddress || def.query,
                        userLocation?.position
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F0D78C] hover:text-white transition-colors"
                    >
                      <Navigation className="w-3 h-3" aria-hidden="true" />
                      <span>Directions</span>
                    </a>

                    {def.depotName && onSelectDepotStock && (
                      <button
                        type="button"
                        onClick={() => onSelectDepotStock(def.depotName!)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-300 hover:text-white transition-colors"
                      >
                        <span>View Stock</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Map Viewport (Explicit CSS height prevents 0x0 collapse) */}
        <div className="lg:col-span-8 relative h-[440px] lg:h-[520px] w-full bg-[#101723]">
          {mapFailed || loadError ? (
            <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 max-w-md">
                <h4 className="font-display font-extrabold text-xl text-white">
                  {BUSINESS_INFO.streetAddress}
                </h4>
                <p className="text-sm text-slate-300">
                  {loadError || 'Unable to display the interactive map right now.'}
                </p>
              </div>
              <a
                href={buildDirectionsUrl(BUSINESS_INFO.hqLocation)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer h-10 px-5 rounded-md text-xs font-bold inline-flex items-center gap-2"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          ) : visibleSites.length === 0 || loadingSites ? (
            <div className="h-full w-full flex flex-col items-center justify-center gap-3 text-slate-300">
              <div className="w-8 h-8 rounded-full border-2 border-[#D4AF37]/30 border-t-[#D4AF37] animate-spin" />
              <p className="text-xs tracking-wide uppercase text-[#F0D78C]">
                Loading Australian Locations...
              </p>
            </div>
          ) : (
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={visibleSites[0].position}
              defaultZoom={visibleSites.length === 1 ? 14 : 4}
              defaultBounds={initialBounds}
              gestureHandling="cooperative"
              mapTypeControl={false}
              streetViewControl={true}
              fullscreenControl={true}
              onClick={handleMapClick}
              internalUsageAttributionIds={MAPS_ATTRIBUTION_IDS}
              className="w-full h-full"
            >
              <MapCameraController
                sites={visibleSites}
                selectedSiteId={selectedSiteId}
                userLocation={userLocation}
                nearestSiteId={nearestDepot?.site.id || null}
                showAllTrigger={showAllTrigger}
              />

              {visibleSites.map((site) => (
                <SiteMarker
                  key={site.id}
                  site={site}
                  isSelected={selectedSiteId === site.id}
                  isNearest={nearestDepot?.site.id === site.id}
                  userPosition={userLocation?.position}
                  onSelect={(id) => {
                    setUserInfoOpen(false);
                    setSelectedSiteId(id);
                  }}
                  onClose={() => setSelectedSiteId(null)}
                  onSelectDepotStock={onSelectDepotStock}
                />
              ))}

              {userLocation && (
                <UserLocationMarker
                  location={userLocation}
                  isOpen={userInfoOpen}
                  onToggle={() => {
                    setSelectedSiteId(null);
                    setUserInfoOpen((prev) => !prev);
                  }}
                  onClose={() => setUserInfoOpen(false)}
                />
              )}
            </GoogleMap>
          )}
        </div>
      </div>

      {/* Subtle Compliance & Directions Footer Bar */}
      <div className="px-6 py-2.5 bg-[#080B11] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>
          Map &amp; place search powered by Google Maps Platform · Approximate distances shown are
          straight-line; open Get Directions for driving routes.
        </span>
        <a
          href={buildDirectionsUrl(BUSINESS_INFO.hqLocation)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#F0D78C] hover:text-white inline-flex items-center gap-1 whitespace-nowrap"
        >
          <span>Navigate to Tootgarook HQ</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function LocationMapSection({
  mode = 'depots',
  onSelectDepotStock,
  lazy = false,
}: LocationMapSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState(!lazy);

  useEffect(() => {
    if (!lazy || shouldRender) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [lazy, shouldRender]);

  if (!MAPS_API_KEY) {
    return (
      <div className="rounded-2xl bg-[#0B0F17] border border-[#D4AF37]/30 p-8 text-center text-white space-y-4">
        <MapPin className="w-7 h-7 text-[#D4AF37] mx-auto" aria-hidden="true" />
        <div className="space-y-1">
          <h3 className="font-display font-extrabold text-2xl">
            {BUSINESS_INFO.brandName} — {BUSINESS_INFO.streetAddress}
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Dispatches from Melbourne (VIC), Brisbane (QLD), Sydney (NSW), Adelaide (SA) &amp; Perth
            (WA). Interactive map requires a Google Maps API key.
          </p>
        </div>
        <a
          href={buildDirectionsUrl(BUSINESS_INFO.hqLocation)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold-shimmer h-10 px-5 rounded-md text-xs font-bold inline-flex items-center gap-2"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Open HQ in Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      {shouldRender ? (
        <APIProvider apiKey={MAPS_API_KEY} language="en-AU" region="AU">
          <LocationMapInner mode={mode} onSelectDepotStock={onSelectDepotStock} />
        </APIProvider>
      ) : (
        <div className="rounded-2xl bg-[#0B0F17] border border-[#D4AF37]/30 h-[520px] flex flex-col items-center justify-center gap-3 text-slate-300">
          <MapPin className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" />
          <p className="text-xs uppercase tracking-wider text-[#F0D78C]">
            Preparing Australian Depot Map...
          </p>
        </div>
      )}
    </div>
  );
}
