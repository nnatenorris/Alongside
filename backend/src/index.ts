import "dotenv/config";
import express from "express";
import { sharesRouter } from "./routes/shares";
import { linksRouter } from "./routes/links";

const app = express();
app.use(express.json());
app.get("/healthz", (_req, res) => res.json({ ok: true }));
app.use("/shares", sharesRouter);
app.use(linksRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Alongside API listening on :${port}`));
