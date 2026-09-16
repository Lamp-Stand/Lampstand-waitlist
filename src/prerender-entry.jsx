import { renderToString } from "react-dom/server";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import App from "./App.jsx";

const convex = new ConvexReactClient("https://placeholder.convex.cloud");

export function render() {
  return renderToString(
    <ConvexProvider client={convex}>
      <App prerender />
    </ConvexProvider>
  );
}
