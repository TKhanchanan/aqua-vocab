export type LyricsSearchResult = { id: string; title: string; artist: string; attribution: string };
export type LyricsDocument = LyricsSearchResult & { lines: string[] };

export interface LyricsProvider {
  search(query: string): Promise<LyricsSearchResult[]>;
  get(id: string): Promise<LyricsDocument>;
}

export class LicensedLyricsProvider implements LyricsProvider {
  constructor(private readonly endpoint: string, private readonly apiKey: string) {}
  private async request<T>(path: string): Promise<T> {
    const response = await fetch(`${this.endpoint}${path}`, { headers: { Authorization: `Bearer ${this.apiKey}` }, cache: "no-store" });
    if (!response.ok) throw new Error("Lyrics provider unavailable");
    return response.json() as Promise<T>;
  }
  search(query: string) { return this.request<LyricsSearchResult[]>(`/search?q=${encodeURIComponent(query)}`); }
  get(id: string) { return this.request<LyricsDocument>(`/lyrics/${encodeURIComponent(id)}`); }
}
