import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { TREE, LEGAL, CASE } from "./content.js";
const k = typeof __KERF_PAGE__ !== "undefined" ? __KERF_PAGE__ : "index";
const posts = typeof __KERF_POSTS__ !== "undefined" ? __KERF_POSTS__ : [];
const base = typeof __KERF_BASE__ !== "undefined" ? __KERF_BASE__ : "";
const pricing = typeof __KERF_PRICING__ !== "undefined" ? __KERF_PRICING__ : null;
createRoot(document.getElementById("root")).render(<App page={TREE} legal={LEGAL[k]} view={k.startsWith("guides") ? "guides" : k} posts={posts} post={k.startsWith("guides/") ? posts.find((p) => "guides/" + p.slug === k) : null} base={base} pricing={pricing} caseStudy={k === "case" ? CASE : null} />);
