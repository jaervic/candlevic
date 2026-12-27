import { describe, expect, it } from "vitest";
import { getDocs, getLessons } from "./content";
import { getModules } from "@/content/modulos";
import { getGlossary } from "@/content/glosario";
import { getBooks } from "@/content/biblioteca";
import { getStrategies } from "@/content/estrategias";
import { getLearningPaths } from "@/content/rutas";
import { getMarketEvents } from "@/content/eventos";
import { buildSearchIndex } from "./search";

function slugs<T>(items: T[], key: (item: T) => string) {
  return items.map(key).sort();
}

describe("i18n setup", () => {
  it("tiene las mismas lecciones y documentos en español e inglés", () => {
    expect(slugs(getLessons("en"), (l) => l.meta.slug)).toEqual(slugs(getLessons("es"), (l) => l.meta.slug));
    expect(slugs(getDocs("estudios", "en"), (d) => d.meta.slug)).toEqual(slugs(getDocs("estudios", "es"), (d) => d.meta.slug));
    expect(slugs(getDocs("radar", "en"), (d) => d.meta.slug)).toEqual(slugs(getDocs("radar", "es"), (d) => d.meta.slug));
    expect(getLessons("en")).toHaveLength(44);
    expect(getDocs("estudios", "en")).toHaveLength(12);
    expect(getDocs("radar", "en")).toHaveLength(8);
    expect(getLessons("en").every((lesson) => lesson.translated)).toBe(true);
  });

  it("traduce los datos editoriales sin perder entradas", () => {
    expect(getModules("en").map((m) => m.id)).toEqual(getModules("es").map((m) => m.id));
    expect(getGlossary("en")).toHaveLength(getGlossary("es").length);
    expect(getBooks("en")).toHaveLength(getBooks("es").length);
    expect(slugs(getStrategies("en"), (s) => s.slug)).toEqual(slugs(getStrategies("es"), (s) => s.slug));
    expect(getLearningPaths("en")).toHaveLength(getLearningPaths("es").length);
    expect(getMarketEvents("en")).toHaveLength(getMarketEvents("es").length);
  });

  it("genera índices de búsqueda equivalentes en ambos idiomas", () => {
    const es = buildSearchIndex("es");
    const en = buildSearchIndex("en");
    expect(en).toHaveLength(es.length);
    expect(en.filter((item) => item.type === "leccion")).toHaveLength(44);
    expect(en.find((item) => item.type === "leccion")?.href).toMatch(/^\/aprender\//);
  });
});
