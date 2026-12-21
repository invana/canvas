import { MODELLER_LENS_HIDDEN_EDGE } from "@invana/canvas-ui";
import type { GraphData } from "@invana/graph";

/** A type the lens draws: its label carries the host's in-World count, its hue its model's. */
const type = (id: string, label: string, hue: number) => ({
  id,
  type: "type",
  data: { label, hue },
});
const edge = (
  id: string,
  source: string,
  target: string,
  label: string,
  kind = "edge",
) => ({ id, source, target, type: kind, data: { label } });

/** What `eu-h1-2026` sees of AirRoutes (hue 1) and NewsArticles (hue 2), counted inside it — the `worlds` board's numbers. */
export function euLens(): GraphData {
  return {
    nodes: [
      type("airport", "airport · 1,204", 1),
      type("country", "country · 31", 1),
      type("continent", "continent · 1", 1),
      type("City", "City · 64", 2),
      type("Country", "Country · 31", 2),
      type("Article", "Article · 2,140", 2),
    ],
    edges: [
      edge("route", "airport", "airport", "route · 41,250"),
      edge("in-country", "airport", "country", "IN_COUNTRY"),
      edge("contains", "continent", "airport", "contains"),
      edge("served-by", "City", "airport", "SERVED_BY"),
      edge("city-country", "City", "Country", "IN"),
      edge("about", "Article", "City", "ABOUT"),
    ],
  } as unknown as GraphData;
}

/** The same lens with NewsArticles.Source hidden: a dashed ring, joined by a dashed edge. */
export function euLensWithHidden(): GraphData {
  const lens = euLens();
  return {
    nodes: [
      ...lens.nodes,
      {
        id: "Source",
        type: "type",
        data: { label: "Source · hidden", hidden: true },
      },
    ],
    edges: [
      ...lens.edges,
      edge(
        "published-by",
        "City",
        "Source",
        "PUBLISHED_BY",
        MODELLER_LENS_HIDDEN_EDGE,
      ),
    ],
  } as unknown as GraphData;
}

/**
 * A dense lens: Studio's `eu-h1-2026` over the airways fixture, as `lensBoard` builds it from the engine
 * (2026-12-20) — eight types, eleven edges, one hidden type. The case that tests label room.
 */
export function denseLens(): GraphData {
  return {
    nodes: [
      {
        id: "AirRoutes.airport",
        type: "type",
        data: {
          label: "airport · 249",
          hue: 1,
        },
      },
      {
        id: "AirRoutes.continent",
        type: "type",
        data: {
          label: "continent · 7",
          hue: 1,
        },
      },
      {
        id: "AirRoutes.country",
        type: "type",
        data: {
          label: "country · 238",
          hue: 1,
        },
      },
      {
        id: "NewsArticles.Airline",
        type: "type",
        data: {
          label: "Airline · 41",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Article",
        type: "type",
        data: {
          label: "Article · 260",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.City",
        type: "type",
        data: {
          label: "City · 96",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Country",
        type: "type",
        data: {
          label: "Country · 47",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Route",
        type: "type",
        data: {
          label: "Route · 120",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Publisher",
        type: "type",
        data: {
          label: "Publisher · hidden",
          hidden: true,
        },
      },
    ],
    edges: [
      {
        id: "AirRoutes.contains",
        type: "edge",
        source: "AirRoutes.continent",
        target: "AirRoutes.airport",
        data: {
          label: "contains · 249",
        },
      },
      {
        id: "AirRoutes.IN_COUNTRY",
        type: "edge",
        source: "AirRoutes.airport",
        target: "AirRoutes.country",
        data: {
          label: "IN_COUNTRY · 249",
        },
      },
      {
        id: "AirRoutes.route",
        type: "edge",
        source: "AirRoutes.airport",
        target: "AirRoutes.airport",
        data: {
          label: "route · 2,121",
        },
      },
      {
        id: "NewsArticles.ABOUT",
        type: "edge",
        source: "NewsArticles.Article",
        target: "NewsArticles.City",
        data: {
          label: "ABOUT · 260",
        },
      },
      {
        id: "NewsArticles.FLOWN_BY",
        type: "edge",
        source: "NewsArticles.Route",
        target: "NewsArticles.Airline",
        data: {
          label: "FLOWN_BY · 120",
        },
      },
      {
        id: "NewsArticles.IN",
        type: "edge",
        source: "NewsArticles.City",
        target: "NewsArticles.Country",
        data: {
          label: "IN · 94",
        },
      },
      {
        id: "NewsArticles.MENTIONS",
        type: "edge",
        source: "NewsArticles.Article",
        target: "NewsArticles.Airline",
        data: {
          label: "MENTIONS · 260",
        },
      },
      {
        id: "stitch:01a288d5-386c-7452-b2c0-ef8293cb675c",
        type: "edge",
        source: "AirRoutes.country",
        target: "NewsArticles.Country",
        data: {
          label: "code = iso_code",
        },
      },
      {
        id: "stitch:01a288d5-38b0-7322-8b5d-af0dc6a2155c",
        type: "edge",
        source: "NewsArticles.City",
        target: "AirRoutes.airport",
        data: {
          label: "SERVED_BY",
        },
      },
      {
        id: "stitch:01a288d5-38f4-73d4-831a-f83e4f075822",
        type: "edge",
        source: "NewsArticles.Route",
        target: "AirRoutes.airport",
        data: {
          label: "ARRIVES_AT",
        },
      },
      {
        id: "stitch:01a288d5-3929-7317-a7f3-0ccda84c9597",
        type: "edge",
        source: "NewsArticles.Airline",
        target: "AirRoutes.airport",
        data: {
          label: "HUBS_AT",
        },
      },
      {
        id: "hidden:NewsArticles.PUBLISHED_BY",
        type: MODELLER_LENS_HIDDEN_EDGE,
        source: "NewsArticles.Article",
        target: "NewsArticles.Publisher",
        data: {
          label: "PUBLISHED_BY",
        },
      },
    ],
  } as unknown as GraphData;
}

/**
 * A lens of the whole Graph: Studio's Default World over the airways fixture, as `lensBoard` builds it from the
 * engine (2026-12-20) — 13 types in five models, 16 edges. Too many to read at a fit, so it opens at the lens's
 * zoom floor, a pan away from the rest.
 */
export function manyLens(): GraphData {
  return {
    nodes: [
      {
        id: "AirRoutes.airport",
        type: "type",
        data: {
          label: "airport · 3,504",
          hue: 1,
        },
      },
      {
        id: "AirRoutes.continent",
        type: "type",
        data: {
          label: "continent · 7",
          hue: 1,
        },
      },
      {
        id: "AirRoutes.country",
        type: "type",
        data: {
          label: "country · 238",
          hue: 1,
        },
      },
      {
        id: "Deals.Deal",
        type: "type",
        data: {
          label: "Deal · 600",
          hue: 4,
        },
      },
      {
        id: "Deals.Sponsor",
        type: "type",
        data: {
          label: "Sponsor · 24",
          hue: 4,
        },
      },
      {
        id: "NewsArticles.Airline",
        type: "type",
        data: {
          label: "Airline · 41",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Article",
        type: "type",
        data: {
          label: "Article · 480",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.City",
        type: "type",
        data: {
          label: "City · 96",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Country",
        type: "type",
        data: {
          label: "Country · 47",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Publisher",
        type: "type",
        data: {
          label: "Publisher · 57",
          hue: 2,
        },
      },
      {
        id: "NewsArticles.Route",
        type: "type",
        data: {
          label: "Route · 120",
          hue: 2,
        },
      },
      {
        id: "Twitter.Account",
        type: "type",
        data: {
          label: "Account · 802",
          hue: 3,
        },
      },
      {
        id: "Twitter.Tweet",
        type: "type",
        data: {
          label: "Tweet · 1,500",
          hue: 3,
        },
      },
    ],
    edges: [
      {
        id: "AirRoutes.contains",
        type: "edge",
        source: "AirRoutes.continent",
        target: "AirRoutes.airport",
        data: {
          label: "contains · 3,504",
        },
      },
      {
        id: "AirRoutes.IN_COUNTRY",
        type: "edge",
        source: "AirRoutes.airport",
        target: "AirRoutes.country",
        data: {
          label: "IN_COUNTRY · 3,503",
        },
      },
      {
        id: "AirRoutes.route",
        type: "edge",
        source: "AirRoutes.airport",
        target: "AirRoutes.airport",
        data: {
          label: "route · 50,637",
        },
      },
      {
        id: "Deals.SPONSORED_BY",
        type: "edge",
        source: "Deals.Deal",
        target: "Deals.Sponsor",
        data: {
          label: "SPONSORED_BY · 600",
        },
      },
      {
        id: "NewsArticles.ABOUT",
        type: "edge",
        source: "NewsArticles.Article",
        target: "NewsArticles.City",
        data: {
          label: "ABOUT · 480",
        },
      },
      {
        id: "NewsArticles.FLOWN_BY",
        type: "edge",
        source: "NewsArticles.Route",
        target: "NewsArticles.Airline",
        data: {
          label: "FLOWN_BY · 120",
        },
      },
      {
        id: "NewsArticles.IN",
        type: "edge",
        source: "NewsArticles.City",
        target: "NewsArticles.Country",
        data: {
          label: "IN · 94",
        },
      },
      {
        id: "NewsArticles.MENTIONS",
        type: "edge",
        source: "NewsArticles.Article",
        target: "NewsArticles.Airline",
        data: {
          label: "MENTIONS · 480",
        },
      },
      {
        id: "NewsArticles.PUBLISHED_BY",
        type: "edge",
        source: "NewsArticles.Article",
        target: "NewsArticles.Publisher",
        data: {
          label: "PUBLISHED_BY · 480",
        },
      },
      {
        id: "Twitter.POSTED",
        type: "edge",
        source: "Twitter.Account",
        target: "Twitter.Tweet",
        data: {
          label: "POSTED · 1,500",
        },
      },
      {
        id: "stitch:01a288d5-386c-7452-b2c0-ef8293cb675c",
        type: "edge",
        source: "AirRoutes.country",
        target: "NewsArticles.Country",
        data: {
          label: "code = iso_code",
        },
      },
      {
        id: "stitch:01a288d5-38b0-7322-8b5d-af0dc6a2155c",
        type: "edge",
        source: "NewsArticles.City",
        target: "AirRoutes.airport",
        data: {
          label: "SERVED_BY",
        },
      },
      {
        id: "stitch:01a288d5-38f4-73d4-831a-f83e4f075822",
        type: "edge",
        source: "NewsArticles.Route",
        target: "AirRoutes.airport",
        data: {
          label: "ARRIVES_AT",
        },
      },
      {
        id: "stitch:01a288d5-3929-7317-a7f3-0ccda84c9597",
        type: "edge",
        source: "NewsArticles.Airline",
        target: "AirRoutes.airport",
        data: {
          label: "HUBS_AT",
        },
      },
      {
        id: "stitch:01a288d5-3959-7515-96eb-ae431ef78572",
        type: "edge",
        source: "Twitter.Tweet",
        target: "AirRoutes.airport",
        data: {
          label: "POSTED_NEAR",
        },
      },
      {
        id: "stitch:01a288d5-3988-70df-a767-44201cae1b2a",
        type: "edge",
        source: "Deals.Deal",
        target: "NewsArticles.Airline",
        data: {
          label: "FOR_CARRIER",
        },
      },
    ],
  } as unknown as GraphData;
}
