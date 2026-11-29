import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/style-script/latin-400.css";
import "@fontsource/gochi-hand/latin-400.css";
import "./index.css";
import { hasConfig } from "./config";
import App from "./App";

function Problem() {
  return (
    <div className="problem" role="alert">
      <h1>Something in config.js needs a fix</h1>
      <p>The site couldn't read your settings. Usually a quote mark or a comma is missing near the last thing you changed.</p>
      <p>Undo your last edit, save, and refresh this page.</p>
    </div>
  );
}
class Guard extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  render() { return this.state.broken ? <Problem /> : this.props.children; }
}

createRoot(document.getElementById("root")!).render(
  hasConfig ? <StrictMode><Guard><App /></Guard></StrictMode> : <Problem />,
);
