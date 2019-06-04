import { html, PolymerElement } from "@polymer/polymer/polymer-element.js";

/*

  To make use of external HTML templates and CSS import them
  via standard ES6 import statements.

  Note: This is not a true import Webpack will copy the
  content of each file when it generates its build bundle

*/
import template from "./status-indicators.html";
import css from "./status-indicators.css";
import astroCSS from "../astro-css.js";

/**
 * @polymer
 * @extends HTMLElement
 */
export class StatusIndicators extends PolymerElement {
  // Properties in HTML should be hyphenated, when referenced
  // in Javascript use camelCase and remove the hyphen
  static get properties() {
    return {
      genericProperty: {
        type: String
      }
    };
  }

  // get template will be the samee for every element used
  static get template() {
    return html([
      `
        <style include="astro-css">
          ${css}
        </style> 
        ${template}`
    ]);
  }

  constructor() {
    super();
  }

  /*

    See: https://polymer-library.polymer-project.org/3.0/docs/devguide/custom-elements#element-lifecycle

  */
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
