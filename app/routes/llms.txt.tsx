import { type ActionFunctionArgs, json } from "react-router";
import fs from "node:fs";
import path from "node:path";

export async function loader() {
  const llmsContent = fs.readFileSync(
    path.join(process.cwd(), "llms.txt"),
    "utf-8"
  );

  return new Response(llmsContent, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}