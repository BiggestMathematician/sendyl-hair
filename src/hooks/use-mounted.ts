"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

// Vrai uniquement côté client, après hydratation (évite les écarts SSR/localStorage)
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);
