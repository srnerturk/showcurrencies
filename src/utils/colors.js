const enabled = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;

const wrap =
  (open, close) =>
  (text) =>
    enabled ? `\x1b[${open}m${text}\x1b[${close}m` : String(text);

export const c = {
  bold: wrap(1, 22),
  dim: wrap(2, 22),
  cyan: wrap(36, 39),
  blue: wrap(34, 39),
  green: wrap(32, 39),
  yellow: wrap(33, 39),
  magenta: wrap(35, 39),
  red: wrap(31, 39),
  white: wrap(37, 39),
  gold: wrap("38;5;220", 39),
  soft: wrap("38;5;245", 39),
  title: wrap("38;5;81", 39),
};
