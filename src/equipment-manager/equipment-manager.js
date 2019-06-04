import { html, PolymerElement } from "@polymer/polymer/polymer-element.js";
import "@polymer/polymer/lib/elements/dom-repeat.js";
import "@polymer/polymer/lib/elements/dom-if.js";
import "@polymer/polymer/lib/elements/array-selector.js";
import "@polymer/polymer/lib/utils/path.js";

import { RuxStatus } from "@astrouxds/rux-status/rux-status.js";
import { RuxIcon } from "@astrouxds/rux-icon/rux-icon.js";

import template from "./equipment-manager.html";
import css from "./equipment-manager.css";

/**
 * @polymer
 * @extends HTMLElement
 */
export class EquipmentManager extends PolymerElement {
    static get properties() {
        return {
            potentialStatuses: {
                type: Array,
                value: [
                    {statusName: "all"},
                    {statusName: "alert"},
                    {statusName: "caution"},
                    {statusName: "serious"},
                ]
            },
            equipmentManagerdata: {
                type: Object
            },
            initialStatus: {
                type: Array,
                value: [
                    {statusName: "Busy"},
                    {statusName: "Idle"},
                    {statusName: "Inoperable"}
                ]
            },
            consideredStatus: {
                type: Array,
                value: [
                    {statusName: "Considered"},
                    {statusName: "Deconsidered"}
                ]
            },
            onlineStatus: {
                type: Array,
                value: [
                    {statusName: "Online"},
                    {statusName: "Offline"}
                ]
            },
            AllocationStatus: {
                type: Array,
                value: [
                    {statusName: "Allocated"},
                    {statusName: "Unallocated"}
                ]
            },
            statusFilterValue: {
                type: String,
                value: "Busy"
            },
            consideredStatusValue:{
                type: String,
                value: "Considered"
            },
            onlineStatusValue:{
                type: String,
                value: "Considered"
            },
            AllocationStatusValue:{
                type: String,
                value: "Considered"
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

    is(a, b) {
        return a === b;
    }

    IsconsideredStatusEnable(value){
        if(value == "Idle")
            return true;
        return false;
    }
    IsonlineStatusEnable(value){
        if(value == "Idle" || value == "Inoperable")
            return true;
        return false;
    }
    IsAllocationStatusEnable(value){
        if(value == "Idle" || value == "Inoperable")
            return true;
        return false;
    }

}


customElements.define("equipment-manager", EquipmentManager);