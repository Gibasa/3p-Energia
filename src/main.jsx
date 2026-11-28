import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";
import "./index.css";

// basename = pasta base do build ("/" na Locaweb, "/3p-Energia/" na prévia
// do GitHub Pages), para os links internos funcionarem nos dois casos.
export const createRoot = ViteReactSSG({ routes, basename: import.meta.env.BASE_URL });
