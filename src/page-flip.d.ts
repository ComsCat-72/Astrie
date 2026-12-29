// page-flip ships without type definitions, so we describe what we use
declare module "page-flip" {
  export class PageFlip {
    constructor(el: HTMLElement, settings: Record<string, unknown>);
    loadFromHTML(pages: NodeListOf<HTMLElement>): void;
    flipNext(): void;
    flipPrev(): void;
    on(event: string, cb: () => void): void;
    getCurrentPageIndex(): number;
    getPageCount(): number;
    getOrientation(): string;
  }
}