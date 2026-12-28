import MarkdownIt = require("markdown-it");

declare function checkbox(md: MarkdownIt, options?: checkbox.Options): void;

declare namespace checkbox {
  interface Options {
    divWrap?: boolean;
    divClass?: string;
    idPrefix?: string;
  }
}

export = checkbox;
