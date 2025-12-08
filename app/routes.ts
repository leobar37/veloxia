import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  {
    path: "llms.txt",
    loader: "routes/llms.txt.tsx",
  },
] satisfies RouteConfig;
