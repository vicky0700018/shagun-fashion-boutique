import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const EXPECTED_ROUTES = [
  "/",
  "/new-arrivals",
  "/ethnic-wear",
  "/western-wear",
  "/dress-materials",
  "/collections",
  "/about",
  "/contact",
  "/product/p1",
  "/admin/login",
  "/admin/dashboard",
];

describe("App routing", () => {
  it.each(EXPECTED_ROUTES)("matches a route for %s instead of falling back to root", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
