import type { Dictionary } from "@/i18n/fr";
import type { Shape } from "@/i18n/shape";
import client from "./client";
import pages from "./pages";

const en: Shape<Dictionary> = { ...client, pages };

export default en;
