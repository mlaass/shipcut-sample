export const font =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif';
export const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
// Scale everything from the short side so one scene works in 16:9, 9:16 and 1:1.
export const unit = (w: number, h: number) => Math.min(w, h) / 100;
