import { writeFileSync } from "node:fs";
import { defineConfig } from "vite";

// Lets the note editor save into src/notes.json while you run `npm run dev`.
// This does not exist on the published website.
export default defineConfig({
  plugins: [
    {
      name: "save-notes",
      configureServer(server) {
        server.middlewares.use("/save-notes", (req, res) => {
          if (req.method !== "POST" || req.headers["content-type"] !== "application/json") {
            res.statusCode = 400;
            return res.end();
          }
          let body = "";
          req.setEncoding("utf8");
          req.on("data", (chunk) => (body += chunk));
          req.on("end", () => {
            try {
              const notes = JSON.parse(body);
              writeFileSync("src/notes.json", JSON.stringify(notes, null, 2) + "\n");
              res.end("saved");
            } catch {
              res.statusCode = 500;
              res.end();
            }
          });
        });
      },
      // don't reload the page (and lock the book again) after saving
      handleHotUpdate({ file }) {
        if (file.endsWith("notes.json")) return [];
      },
    },
  ],
});