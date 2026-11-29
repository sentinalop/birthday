import "react";
declare module "react" {
  interface CSSProperties { [key: `--${string}`]: string | number | undefined }
}
declare module "@fontsource/style-script/latin-400.css";
declare module "@fontsource/gochi-hand/latin-400.css";
