import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { strona, TRENINGI } from "../src/index.js";

test("strona pokazuje każdy trening", () => {
  const html = strona(TRENINGI);
  assert.match(html, /2026-12-08 · bieg · 32 min/);
  assert.match(html, /2026-12-10 · rower · 55 min/);
});

test("GET / z obejściem ochrony daje 200 i listę treningów", async () => {
  const sekret = "sekret-testu";
  const odpowiedz = await worker.fetch(
    new Request("https://przyklad.invalid/", { headers: { "x-obejscie": sekret } }),
    { OBEJSCIE: sekret },
  );
  assert.equal(odpowiedz.status, 200);
  const tekst = await odpowiedz.text();
  for (const t of TRENINGI) assert.match(tekst, new RegExp(`${t.data} · ${t.rodzaj} · ${t.minuty} min`));
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"));
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});
