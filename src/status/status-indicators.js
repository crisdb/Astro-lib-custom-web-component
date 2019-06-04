import { html, PolymerElement } from "@polymer/polymer/polymer-element.js";

import { RuxStatus } from "@astrouxds/rux-status/rux-status.js";
import { AstroApp } from "../astro-app";

import template from "./status-indicators.html";
import css from "./status-indicators.css";

/**
 * @polymer
 * @extends HTMLElement
 */
export class StatusIndicators extends PolymerElement {
  static get properties() {
    return {
      potentialStatuses: {
        type: Array,
        value: [
          { statusName: "all" },
          { statusName: "alert" },
          { statusName: "caution" },
          { statusName: "serious" }
        ]
      },
      status: {
        type: Object
      }
    };
  }

  static get template() {
    return html([
      `
        <style include="astro-css">
          ${css}
        </style> 
        ${template}`
    ]);
  }
// No websocket connection currently

  constructor() {
    super();
  }

  connectedCallback() {
    super.connectedCallback();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
  }

  ready() {
    super.ready();
  }
}

customElements.define("status-indicators", StatusIndicators);
