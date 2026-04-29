import "../css/tailwind.css";
import { initSlider, initSearchTabs, initAccordion, initTabs } from "./components";
import { loadData } from "./api";
import { initQueryForm, initSubscribeForm } from "./form";

document.addEventListener("DOMContentLoaded", () => {
  initSlider("#hero");
  initSearchTabs();
  initTabs();
  initAccordion();
  loadData();
  initQueryForm();
  initSubscribeForm();
});