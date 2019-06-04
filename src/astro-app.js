import { html, PolymerElement } from "@polymer/polymer/polymer-element.js";

/* Astro Components */
import { RuxClock } from "@astrouxds/rux-clock/rux-clock.js";
import { RuxGlobalStatusBar } from "@astrouxds/rux-global-status-bar/rux-global-status-bar.js";
import { RuxIcon } from "@astrouxds/rux-icon/rux-icon.js";
import { RuxPopUpMenu } from "@astrouxds/rux-pop-up-menu/rux-pop-up-menu.js";
import { RuxStatus } from "@astrouxds/rux-status/rux-status.js";
import { RuxTabs } from "@astrouxds/rux-tabs/rux-tabs.js";


/* Services Components */
import { StatusIndicators } from "./status/status-indicators";
import { EquipmentManager } from "./equipment-manager/equipment-manager.js";

/* Templates and Styles */
import template from "./astro-app.html";
import css from "./astro-app.css";

import astroCSS from "./astro-css.js";

/**
 * @polymer
 * @extends HTMLElement
 */
export class AstroApp extends PolymerElement {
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

        /*
          Sets up menu items and an action
        */
        this._popMenuItems = [
            {
                label: "Menu Item 1",
                action: "doSomething"
            },
            {
                label: "Menu Item 2",
                action: "doSomethingElse"
            }
        ];
    }

    is(a, b) {
        return a === b;
    }

    capitalize(word) {
        if (!word) return;
        return word.charAt(0).toUpperCase() + word.substring(1);
    }

    /* Handles the */
    _showPopUp(e) {
        this._popMenuTarget = e.currentTarget;
    }
    // Not currently running
    _startStatusIndicatorsWebsocket(val) {
        var statusws = new WebSocket("ws://egs-data-statuses.astrouxds.com");
        statusws.onmessage = function(event) {
            var obj = JSON.parse(event.data);
            val.statusdata = obj;
        };
    }



}
customElements.define("astro-app", AstroApp);
