'use client';

import {
  ArrowRight,
  Building2,
  Clock,
  ExternalLink,
  Layers,
  LocateFixed,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  Route as RouteIcon,
  Search,
  X,
} from 'lucide-react';
import { type FormEvent, useEffect, useId, useMemo, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { DepotLocation } from '../types';

const MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

type RegionFilter = 'ALL' | 'HQ' | 'VIC' | 'QLD' | 'NSW' | 'SA' | 'WA';
type MapLayerType = 'roadmap' | 'satellite';

interface SiteDefinition {
  id: string;
  label: string;
  kind: 'hq' | 'depot';
  stateCode: Exclude<RegionFilter, 'ALL'>;
  depotName?: DepotLocation;
  query: string;
  subtitle: string;
  hours?: string;
  defaultZoom: number;
  searchTerms: string[];
}

interface UserOrigin {
  label: string;
  query: string;
  source: 'search' | 'gps';
}

export interface LocationMapSectionProps {
  mode?: 'depots' | 'hq';
  onSelectDepotStock?: (depot: DepotLocation) => void;
  lazy?: boolean;
}

const SITE_DEFINITIONS: SiteDefinition[] = [
  {
    id: 'hq-tootgarook',
    label: 'Victorian Headquarters',
    kind: 'hq',
    stateCode: 'HQ',
    query: BUSINESS_INFO.hqLocation,
    subtitle: 'Registered Australian Office & Dispatch Desk',
    hours: 'Mon–Thurs 10am–5pm · Fri 10am–4pm · Sat 10am–1pm',
    defaultZoom: 15,
    searchTerms: [
      'hq',
      'headquarters',
      'office',
      'tootgarook',
      'mornington',
      'peninsula',
      'vic',
      'victoria',
      '3941',
      'neil ct',
    ],
  },
  {
    id: 'depot-melbourne',
    label: 'Melbourne (VIC) Depot',
    kind: 'depot',
    stateCode: 'VIC',
    depotName: 'Melbourne (VIC)',
    query: 'Port of Melbourne, VIC, Australia',
    subtitle: 'Serving Melbourne, Tootgarook, Geelong, Bendigo & VIC',
    defaultZoom: 12,
    searchTerms: [
      'melbourne',
      'port of melbourne',
      'vic',
      'victoria',
      'tootgarook',
      'geelong',
      'bendigo',
      'ballarat',
      '3000',
      '3008',
    ],
  },
  {
    id: 'depot-brisbane',
    label: 'Brisbane (QLD) Depot',
    kind: 'depot',
    stateCode: 'QLD',
    depotName: 'Brisbane (QLD)',
    query: 'Port of Brisbane, QLD, Australia',
    subtitle: 'Serving Brisbane, Gold Coast, Sunshine Coast & North QLD',
    defaultZoom: 12,
    searchTerms: [
      'brisbane',
      'port of brisbane',
      'qld',
      'queensland',
      'gold coast',
      'sunshine coast',
      'townsville',
      'cairns',
      'toowoomba',
      '4000',
      '4178',
    ],
  },
  {
    id: 'depot-sydney',
    label: 'Sydney (NSW) Depot',
    kind: 'depot',
    stateCode: 'NSW',
    depotName: 'Sydney (NSW)',
    query: 'Port Botany, Sydney NSW, Australia',
    subtitle: 'Serving Sydney, Newcastle, Wollongong & Canberra (ACT)',
    defaultZoom: 12,
    searchTerms: [
      'sydney',
      'port botany',
      'nsw',
      'new south wales',
      'newcastle',
      'wollongong',
      'canberra',
      'act',
      'parramatta',
      '2000',
      '2036',
    ],
  },
  {
    id: 'depot-adelaide',
    label: 'Adelaide (SA) Depot',
    kind: 'depot',
    stateCode: 'SA',
    depotName: 'Adelaide (SA)',
    query: 'Port Adelaide, SA, Australia',
    subtitle: 'Serving Adelaide, SA, Darwin (NT) & Tasmania',
    defaultZoom: 12,
    searchTerms: [
      'adelaide',
      'port adelaide',
      'sa',
      'south australia',
      'darwin',
      'nt',
      'northern territory',
      'tasmania',
      'hobart',
      'launceston',
      '5000',
      '5015',
    ],
  },
  {
    id: 'depot-perth',
    label: 'Perth (WA) Depot',
    kind: 'depot',
    stateCode: 'WA',
    depotName: 'Perth (WA)',
    query: 'Fremantle Port, Perth WA, Australia',
    subtitle: 'Serving Perth, Fremantle, Bunbury & Regional WA',
    defaultZoom: 12,
    searchTerms: [
      'perth',
      'fremantle',
      'fremantle port',
      'wa',
      'western australia',
      'bunbury',
      'mandurah',
      'kalgoorlie',
      '6000',
      '6160',
    ],
  },
];

const REGION_FILTERS: { id: RegionFilter; label: string; ariaLabel: string }[] = [
  { id: 'ALL', label: 'All', ariaLabel: 'Show all 6 Australian locations' },
  { id: 'HQ', label: 'HQ', ariaLabel: 'Show Victorian Headquarters only' },
  { id: 'VIC', label: 'VIC', ariaLabel: 'Filter Victoria depot' },
  { id: 'QLD', label: 'QLD', ariaLabel: 'Filter Queensland depot' },
  { id: 'NSW', label: 'NSW', ariaLabel: 'Filter New South Wales depot' },
  { id: 'SA', label: 'SA', ariaLabel: 'Filter South Australia depot' },
  { id: 'WA', label: 'WA', ariaLabel: 'Filter Western Australia depot' },
];

function buildDirectionsUrl(destination: string, origin?: string): string {
  const params = new URLSearchParams({
    api: '1',
    destination,
  });
  if (origin) {
    params.set('origin', origin);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function buildOpenMapUrl(query: string): string {
  const params = new URLSearchParams({
    api: '1',
    query,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function buildPlaceEmbedUrl(query: string, zoom: number, mapType: MapLayerType): string {
  const clampedZoom = Math.max(3, Math.min(18, zoom));
  if (MAPS_API_KEY) {
    const params = new URLSearchParams({
      key: MAPS_API_KEY,
      q: query,
      zoom: String(clampedZoom),
      maptype: mapType,
      language: 'en-AU',
      region: 'AU',
    });
    return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
  }
  // Keyless direct Google Maps embed fallback (no X-Frame-Options: SAMEORIGIN redirect)
  const mapLayerCode = mapType === 'satellite' ? 1 : 0;
  const safeQuery = encodeURIComponent(query.replace(/!/g, ' ').trim());
  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m4!2m1!1s${safeQuery}!5e${mapLayerCode}!6i${clampedZoom}`;
}

function buildDirectionsEmbedUrl(
  origin: string,
  destination: string,
  mapType: MapLayerType
): string | null {
  if (!MAPS_API_KEY) return null;
  const params = new URLSearchParams({
    key: MAPS_API_KEY,
    origin,
    destination,
    mode: 'driving',
    maptype: mapType,
    language: 'en-AU',
    region: 'AU',
  });
  return `https://www.google.com/maps/embed/v1/directions?${params.toString()}`;
}

function matchesSiteFilter(site: SiteDefinition, region: RegionFilter, query: string): boolean {
  if (region !== 'ALL' && site.stateCode !== region) return false;
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    site.label.toLowerCase().includes(q) ||
    site.query.toLowerCase().includes(q) ||
    site.subtitle.toLowerCase().includes(q) ||
    site.searchTerms.some((term) => term.includes(q) || q.includes(term))
  );
}

export function LocationMapSection({
  mode = 'depots',
  onSelectDepotStock,
}: LocationMapSectionProps) {
  const headingId = useId();
  const statusId = useId();

  const defaultSiteId = mode === 'hq' ? 'hq-tootgarook' : 'depot-melbourne';
  const defaultSite =
    SITE_DEFINITIONS.find((s) => s.id === defaultSiteId) || SITE_DEFINITIONS[0];

  const [regionFilter, setRegionFilter] = useState<RegionFilter>('ALL');
  const [selectedSiteId, setSelectedSiteId] = useState<string>(defaultSite.id);
  const [searchInput, setSearchInput] = useState('');
  const [mapQueryOverride, setMapQueryOverride] = useState<string | null>(null);
  const [userOrigin, setUserOrigin] = useState<UserOrigin | null>(null);
  const [showRouteInMap, setShowRouteInMap] = useState(false);
  const [mapType, setMapType] = useState<MapLayerType>('roadmap');
  const [zoom, setZoom] = useState<number>(defaultSite.defaultZoom);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [locationNotice, setLocationNotice] = useState<string | null>(null);

  const filteredSites = useMemo(
    () => SITE_DEFINITIONS.filter((s) => matchesSiteFilter(s, regionFilter, searchInput)),
    [regionFilter, searchInput]
  );

  const selectedSite = useMemo(
    () => SITE_DEFINITIONS.find((s) => s.id === selectedSiteId) || defaultSite,
    [selectedSiteId, defaultSite]
  );

  const embedSrc = useMemo(() => {
    if (showRouteInMap && userOrigin) {
      const routeUrl = buildDirectionsEmbedUrl(userOrigin.query, selectedSite.query, mapType);
      if (routeUrl) return routeUrl;
    }
    const targetQuery = mapQueryOverride || selectedSite.query;
    return buildPlaceEmbedUrl(targetQuery, zoom, mapType);
  }, [showRouteInMap, userOrigin, selectedSite.query, mapQueryOverride, zoom, mapType]);

  const activeMapLabel = useMemo(() => {
    if (showRouteInMap && userOrigin) {
      return `Driving directions from ${userOrigin.label} to ${selectedSite.label}`;
    }
    if (mapQueryOverride) {
      return mapQueryOverride;
    }
    return `${selectedSite.label} — ${selectedSite.query}`;
  }, [showRouteInMap, userOrigin, mapQueryOverride, selectedSite]);

  useEffect(() => {
    setIframeLoaded(false);
    // Guarantee the loading overlay never hides the live interactive map
    const timer = window.setTimeout(() => setIframeLoaded(true), 2200);
    return () => window.clearTimeout(timer);
  }, [embedSrc]);

  const handleSelectSite = (site: SiteDefinition) => {
    setSelectedSiteId(site.id);
    setMapQueryOverride(null);
    setZoom(site.defaultZoom);
    if (userOrigin && MAPS_API_KEY) {
      setShowRouteInMap(true);
      setAnnouncement(`Showing driving route from ${userOrigin.label} to ${site.label}.`);
    } else {
      setShowRouteInMap(false);
      setAnnouncement(`Showing ${site.label} on map: ${site.query}`);
    }
  };

  const handleRegionChange = (region: RegionFilter) => {
    setRegionFilter(region);
    setMapQueryOverride(null);
    if (region === 'ALL') {
      setShowRouteInMap(false);
      setAnnouncement('Showing all 6 Australian locations in the depot list.');
      return;
    }
    const target = SITE_DEFINITIONS.find((s) => s.stateCode === region);
    if (target) {
      handleSelectSite(target);
    }
  };

  const handleResetView = () => {
    setRegionFilter('ALL');
    setSearchInput('');
    setMapQueryOverride(null);
    setShowRouteInMap(false);
    setSelectedSiteId(defaultSite.id);
    setZoom(defaultSite.defaultZoom);
    setLocationNotice(null);
    setAnnouncement(`Reset to all 6 Australian locations. Showing ${defaultSite.label}.`);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      handleResetView();
      return;
    }

    const queryWithCountry = /australia/i.test(trimmed) ? trimmed : `${trimmed}, Australia`;
    const nextOrigin: UserOrigin = {
      label: trimmed,
      query: queryWithCountry,
      source: 'search',
    };

    setLocationNotice(null);
    setUserOrigin(nextOrigin);

    const matchingDepot = SITE_DEFINITIONS.find((s) => matchesSiteFilter(s, 'ALL', trimmed));
    const destinationSite = matchingDepot || selectedSite;
    setSelectedSiteId(destinationSite.id);
    setMapQueryOverride(null);

    if (MAPS_API_KEY && !matchingDepot) {
      // For a suburb/postcode search, immediately show driving route to the selected depot
      setShowRouteInMap(true);
      setAnnouncement(
        `Showing driving directions from ${queryWithCountry} to ${destinationSite.label}.`
      );
    } else if (matchingDepot) {
      setShowRouteInMap(false);
      setZoom(matchingDepot.defaultZoom);
      setAnnouncement(`Found ${matchingDepot.label} on map.`);
    } else {
      setShowRouteInMap(false);
      setMapQueryOverride(queryWithCountry);
      setZoom(11);
      setAnnouncement(`Showing ${queryWithCountry} on map.`);
    }
  };

  const handleUseMyLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      const msg =
        'Location access is not supported in this browser. Search your suburb or postcode instead.';
      setLocationNotice(msg);
      setAnnouncement(msg);
      return;
    }
    setGeoLoading(true);
    setLocationNotice(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLoading(false);
        const coordsQuery = `${pos.coords.latitude},${pos.coords.longitude}`;
        const origin: UserOrigin = {
          label: 'Your Current Location',
          query: coordsQuery,
          source: 'gps',
        };
        setUserOrigin(origin);
        setMapQueryOverride(null);
        if (MAPS_API_KEY) {
          setShowRouteInMap(true);
          setAnnouncement(
            `Location detected. Showing driving route to ${selectedSite.label}. Select any depot for routes.`
          );
        } else {
          setShowRouteInMap(false);
          setMapQueryOverride(coordsQuery);
          setZoom(11);
          setAnnouncement(
            'Location detected. Select any depot below to open driving directions from your location.'
          );
        }
      },
      (err) => {
        setGeoLoading(false);
        const msg =
          err.code === err.PERMISSION_DENIED
            ? 'Location permission was declined. Enter your Australian suburb or postcode above instead.'
            : 'Unable to detect your location. Please search your suburb or postcode instead.';
        setLocationNotice(msg);
        setAnnouncement(msg);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  };

  const clearSearchAndOrigin = () => {
    setSearchInput('');
    setUserOrigin(null);
    setMapQueryOverride(null);
    setShowRouteInMap(false);
    setLocationNotice(null);
    setZoom(selectedSite.defaultZoom);
    setAnnouncement(`Cleared search. Showing ${selectedSite.label}.`);
  };

  const toggleMapLayer = () => {
    setMapType((prev) => {
      const next = prev === 'roadmap' ? 'satellite' : 'roadmap';
      setAnnouncement(`Switched map layer to ${next} view.`);
      return next;
    });
  };

  const isDirectionsActive = Boolean(showRouteInMap && userOrigin && MAPS_API_KEY);

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-2xl overflow-hidden bg-[#0B0F17] border border-[#D4AF37]/30 shadow-2xl"
    >
      <div id={statusId} role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* Header Bar + Accessible Search Form */}
      <div className="px-6 py-5 bg-[#0E1420] border-b border-[#D4AF37]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0D78C] inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>
              {mode === 'hq' ? 'Visit or Navigate to Our Office' : 'Interactive Yard & Depot Map'}
            </span>
          </p>
          <h3 id={headingId} className="font-display font-extrabold text-2xl text-white">
            Australian Headquarters &amp; Dispatch Depots
          </h3>
        </div>

        <form
          role="search"
          aria-label="Search Australian suburbs, states, or depots"
          onSubmit={handleSearchSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:min-w-[460px]"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search suburb, postcode, or state (e.g. Geelong, 4000)..."
              aria-label="Search Australian suburb, postcode, or state"
              className="w-full h-10 pl-10 pr-8 rounded-md bg-[#0B0F17] border border-white/25 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37] focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            />
            {(searchInput || userOrigin || mapQueryOverride) && (
              <button
                type="button"
                onClick={clearSearchAndOrigin}
                aria-label="Clear location search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="btn-gold-shimmer h-10 px-4 rounded-md text-xs font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Find Depot
          </button>

          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={geoLoading}
            className="h-10 px-3.5 rounded-md border border-[#D4AF37]/50 bg-white/5 hover:bg-[#D4AF37]/15 text-[#F0D78C] text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <LocateFixed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{geoLoading ? 'Locating...' : 'My Location'}</span>
          </button>
        </form>
      </div>

      {/* Origin / Route Strip or Location Notice */}
      {(userOrigin || locationNotice) && (
        <div
          className={`px-6 py-3 border-b text-xs flex flex-wrap items-center justify-between gap-3 ${
            userOrigin
              ? 'bg-emerald-950/65 border-emerald-500/35 text-emerald-50'
              : 'bg-amber-950/50 border-amber-500/35 text-amber-50'
          }`}
        >
          {userOrigin ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-emerald-300">Starting Point:</span>
                <span className="font-semibold text-white">{userOrigin.label}</span>
                <span className="text-emerald-200/90">
                  — {isDirectionsActive ? `showing route to ${selectedSite.label}.` : 'select any depot for driving directions.'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {MAPS_API_KEY && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowRouteInMap((prev) => !prev);
                      setAnnouncement(
                        showRouteInMap
                          ? `Switched to pin view for ${selectedSite.label}.`
                          : `Showing driving route from ${userOrigin.label} to ${selectedSite.label}.`
                      );
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-emerald-200 hover:text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                  >
                    <RouteIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showRouteInMap ? 'Show Depot Pin' : 'Show Driving Route'}</span>
                  </button>
                )}
                <a
                  href={buildDirectionsUrl(selectedSite.query, userOrigin.query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open driving directions from ${userOrigin.label} to ${selectedSite.label} in Google Maps (opens in a new tab)`}
                  className="inline-flex items-center gap-1 font-semibold text-[#F0D78C] hover:text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open in Maps</span>
                </a>
                <button
                  type="button"
                  onClick={clearSearchAndOrigin}
                  className="text-slate-200 hover:text-white underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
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

      {/* Main Split: Filterable Depot Directory + Live Embedded Google Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Directory Panel */}
        <div className="lg:col-span-4 bg-[#0B0F17] border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 flex flex-col max-h-[560px]">
          <div
            role="group"
            aria-label="Filter locations by state or headquarters"
            className="px-4 py-2.5 border-b border-white/10 bg-[#090D15] flex items-center gap-1.5 overflow-x-auto"
          >
            {REGION_FILTERS.map((filter) => {
              const active = regionFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={filter.ariaLabel}
                  onClick={() => handleRegionChange(filter.id)}
                  className={`h-7 px-2.5 rounded text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    active
                      ? 'bg-[#D4AF37] text-[#0B0F17]'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              {filteredSites.length === 1
                ? '1 Location Shown'
                : `${filteredSites.length} Australian Locations`}
            </span>
            <button
              type="button"
              onClick={handleResetView}
              className="text-[11px] font-semibold text-[#F0D78C] hover:text-white inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredSites.length === 0 ? (
              <div className="p-6 text-center space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed">
                  No depot name matched &ldquo;{searchInput}&rdquo;. Pick any Australian dispatch
                  depot below to view its yard location or driving route.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setRegionFilter('ALL');
                  }}
                  className="h-8 px-3 rounded border border-[#D4AF37]/50 text-[#F0D78C] text-xs font-semibold hover:bg-[#D4AF37]/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  Show All 6 Locations
                </button>
              </div>
            ) : (
              <ul role="list" className="divide-y divide-white/10">
                {filteredSites.map((site) => {
                  const isSelected = selectedSite.id === site.id;
                  const isHq = site.kind === 'hq';

                  return (
                    <li
                      key={site.id}
                      className={`p-4 transition-colors border-l-2 ${
                        isSelected
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37]'
                          : 'hover:bg-white/5 border-transparent'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectSite(site)}
                        className="w-full text-left space-y-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F17]"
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
                                className="w-4 h-4 text-[#F0D78C] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span className="font-display font-extrabold text-sm text-white truncate">
                              {site.label}
                            </span>
                          </div>

                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded border shrink-0 ${
                              isSelected
                                ? 'bg-[#D4AF37] text-[#0B0F17] border-[#D4AF37]'
                                : isHq
                                  ? 'bg-[#D4AF37]/20 text-[#F0D78C] border-[#D4AF37]/40'
                                  : 'bg-white/5 text-slate-300 border-white/15'
                            }`}
                          >
                            {isSelected ? 'Viewing' : site.stateCode}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed pl-6">{site.query}</p>
                        <p className="text-[11px] text-slate-400 pl-6">{site.subtitle}</p>
                        {site.hours && (
                          <p className="text-[11px] text-[#F0D78C] pl-6 flex items-start gap-1.5 pt-0.5">
                            <Clock className="w-3 h-3 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{site.hours}</span>
                          </p>
                        )}
                      </button>

                      <div className="pl-6 pt-2.5 flex flex-wrap items-center gap-3.5">
                        <a
                          href={buildDirectionsUrl(site.query, userOrigin?.query)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Get directions to ${site.label} (opens in a new tab)`}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F0D78C] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                        >
                          <Navigation className="w-3 h-3" aria-hidden="true" />
                          <span>Directions</span>
                        </a>

                        <a
                          href={buildOpenMapUrl(site.query)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${site.label} in Google Maps (opens in a new tab)`}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                        >
                          <span>Full Map</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>

                        {site.depotName && onSelectDepotStock && (
                          <button
                            type="button"
                            onClick={() => onSelectDepotStock(site.depotName!)}
                            aria-label={`View container stock at ${site.label}`}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-white hover:text-[#F0D78C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                          >
                            <span>View Stock</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Right Interactive Google Map Viewport */}
        <div
          role="region"
          aria-label={`Interactive Google Map showing ${activeMapLabel}`}
          className="lg:col-span-8 relative h-[460px] lg:h-[560px] w-full bg-[#101723]"
        >
          {/* Floating Active Depot Badge */}
          <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2 max-w-[calc(100%-11.5rem)]">
            <div className="px-3 py-1.5 rounded-md bg-[#0B0F17]/90 border border-[#D4AF37]/40 backdrop-blur-sm shadow-lg text-xs text-white flex items-center gap-2 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span className="truncate">
                <span className="font-semibold">
                  {isDirectionsActive
                    ? `Route to ${selectedSite.label}`
                    : mapQueryOverride || selectedSite.label}
                </span>
                {!isDirectionsActive && !mapQueryOverride && (
                  <span className="hidden sm:inline text-slate-300 font-normal">
                    {' '}
                    · {selectedSite.query}
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* Floating Map Controls (Layer + Zoom) */}
          <div
            role="group"
            aria-label="Map view and zoom controls"
            className="absolute top-3 right-3 z-20 flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={toggleMapLayer}
              aria-pressed={mapType === 'satellite'}
              aria-label={
                mapType === 'satellite' ? 'Switch to road map view' : 'Switch to satellite map view'
              }
              className="h-9 px-2.5 rounded-md bg-[#0B0F17]/90 hover:bg-[#161F30] border border-[#D4AF37]/40 text-[#F0D78C] text-[11px] font-semibold inline-flex items-center gap-1.5 shadow-lg backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{mapType === 'satellite' ? 'Map' : 'Satellite'}</span>
            </button>

            {!isDirectionsActive && (
              <div className="inline-flex items-center rounded-md overflow-hidden bg-[#0B0F17]/90 border border-[#D4AF37]/40 shadow-lg backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.max(3, zoom - 2);
                    setZoom(next);
                    setAnnouncement(`Zoomed out to level ${next}.`);
                  }}
                  disabled={zoom <= 3}
                  aria-label="Zoom out map"
                  className="h-9 w-9 inline-flex items-center justify-center text-white hover:bg-white/10 disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.min(18, zoom + 2);
                    setZoom(next);
                    setAnnouncement(`Zoomed in to level ${next}.`);
                  }}
                  disabled={zoom >= 18}
                  aria-label="Zoom in map"
                  className="h-9 w-9 inline-flex items-center justify-center text-white border-l border-white/15 hover:bg-white/10 disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {!iframeLoaded && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#101723]/80 text-slate-200"
            >
              <div className="w-8 h-8 rounded-full border-2 border-[#D4AF37]/30 border-t-[#D4AF37] animate-spin" />
              <p className="text-xs uppercase tracking-wider text-[#F0D78C]">
                Loading Google Map...
              </p>
            </div>
          )}

          <iframe
            key={embedSrc}
            src={embedSrc}
            title={`Google Map showing ${activeMapLabel}`}
            className="w-full h-full border-0"
            loading="eager"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setIframeLoaded(true)}
          />
        </div>
      </div>

      {/* Compliance & Quick Navigation Footer Bar */}
      <div className="px-6 py-3 bg-[#080B11] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        <span>
          Map &amp; directions powered by Google Maps · Click any depot to pin it on the map,
          check local stock, or get driving directions.
        </span>
        <a
          href={buildDirectionsUrl(BUSINESS_INFO.hqLocation, userOrigin?.query)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Navigate to Tootgarook HQ in Google Maps (opens in a new tab)"
          className="text-[#F0D78C] hover:text-white inline-flex items-center gap-1 whitespace-nowrap font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
        >
          <span>Navigate to Tootgarook HQ</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
