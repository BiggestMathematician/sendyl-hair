import client from "./client";
import pages from "./pages";

const fr = { ...client, pages };

export default fr;
export type Dictionary = typeof fr;
