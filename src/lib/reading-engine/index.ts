/**
 * lib/reading-engine — barrel export for all engine helpers.
 *
 * Import engine helpers from this file or directly from the individual module:
 *   import { getLevelById } from "@/lib/reading-engine";
 *   import { getLevelById } from "@/lib/reading-engine/levels";
 */

export * from "./levels";
export * from "./placement";
export * from "./scoring";
export * from "./recommendations";

