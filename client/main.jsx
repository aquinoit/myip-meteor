import { createRoot } from "react-dom/client";
import { Meteor } from "meteor/meteor";
import { App } from "/imports/ui/App";
import "/imports/ui/styles.css";

Meteor.startup(() => {
  // enable dark mode by default for the app
  try {
    document.body.classList.add("dark");
  } catch (e) {
    // ignore if DOM not available
  }
  const container = document.getElementById("react-target");
  const root = createRoot(container);
  root.render(<App />);
});
