"use client";

import React from "react";
import { ReactLenis } from "lenis/react";

/**
 * Root-level Lenis provider. Smooths wheel scrolling for the whole page
 * (navbar, footer, and every route) while leaving native touch scrolling
 * on mobile untouched.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // `anchors: true` keeps in-page hash links (e.g. /#skills) working smoothly.
  return <ReactLenis root options={{ anchors: true }}>{children}</ReactLenis>;
}
