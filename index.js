import express from "express";
import { exec } from "child_process";

const app = express();

app.get("/", (req, res) => {
  res.send("ANTI DARKTUBE — ONLINE");
});

app.get("/stream", (req, res) => {
  const videoURL = req.query.url;

  if (!videoURL) {
    return res.status(400).send("Missing ?url=");
  }

  const cmd = `yt-dlp -f mp4 -o - "${videoURL}"`;

  const stream = exec(cmd);

  res.setHeader("Content-Type", "video/mp4");
  res.setHeader("Content-Disposition", 'attachment; filename="anti.mp4"');

  stream.stdout.pipe(res);
  stream.stderr.on("data", d => console.log("ERROR:", d));
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("ANTI DarkTube running on port " + port);
});
