/*
 * Copyright (C) 2015, 2027 Green Screens Ltd.
 */

/**
 * A module loading GSAccordion class
 * @module components/GSAccordion
 */

import { GSElement, GSAttr } from '/webcomponents/release/esm/io.greenscreens.components.all.esm.min.js';

/**
 * <gs-admin-shell-view header="Configuration view">
 *  <div slot="toolbar" ></div>
 *  <div slot="view" ></div>
 * </gs-admin-shell-view>
 * @class
 * @extends {GSElement}
 */
export default class ViewUI extends GSElement {

  static {
    customElements.define('gs-admin-shell-view', ViewUI);
    Object.seal(ViewUI);
  }

  static get observedAttributes() {    
    return GSElement.observeAttributes([]);
  }

  async getTemplate(val = '') {
    const me = this;
    return `<div class="container-fluid -vh-100 d-flex flex-column ms-4 pb-4">

        <div class="row -border shadow-sm rounded-3 ms-4 ps-4 py-4 bg-light mb-4 flex-shrink-0">
            <div class="col">
                <h4 class="text-muted user-select-none">${me.header}</h4>
            </div>
            <div class="col-auto">
               <div class="d-flex flex-row gap-2">
                <slot name="header"></slot>
                </div>
            </div>        
        </div>

        <div class="row border shadow-sm rounded ms-4 pb-4 bg-light flex-grow-1 overflow-hidden">        
       
            <div class="col-12 border-bottom d-flex flex-column">
              <div class="d-flex justify-content-end align-items-center p-1">
                <slot name="toolbar"></slot>
              </div>
            </div>

            <div class="col-12 mt-2 p-0 d-flex flex-column h-100">
                <div class="table-responsive flex-grow-1 overflow-y-auto" style="min-height: 0;">
                  <slot></slot>
                </div>
            </div>

        </div>
    </div>`;
  }


  get header() {
    return GSAttr.get(this, 'header');
  }

  set header(val = '') {
    return GSAttr.set(this, 'header', val);
  }

}
