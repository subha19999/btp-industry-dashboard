sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
  "use strict";

  return Controller.extend("dashboard.ui.controller.Main", {

    onInit: function () {
      // keep reference to selected industry
      this._sSelectedIndustryId = null;
    },

    /**
     * Fired when Industry dropdown value changes
     */
    onIndustryChange: function (oEvent) {
      const sIndustryId = oEvent.getSource().getSelectedKey();
      this._sSelectedIndustryId = sIndustryId;

      const oView = this.getView();

      // Apply filter to Services tiles
      this._applyIndustryFilter(
        oView.byId("servicesBox"),
        sIndustryId
      );

      // Apply filter to Products tiles
      this._applyIndustryFilter(
        oView.byId("productsBox"),
        sIndustryId
      );
    },

    /**
     * Apply Industry filter to a tile container
     */
    _applyIndustryFilter: function (oContainer, sIndustryId) {
      if (!oContainer || !sIndustryId) {
        return;
      }

      const oBinding = oContainer.getBinding("items");
      if (!oBinding) {
        return;
      }

      const aFilters = [
        new Filter("industry_ID", FilterOperator.EQ, sIndustryId)
      ];

      oBinding.filter(aFilters);
    },

    /**
     * Fired when a tile is clicked
     */
    onTilePress: function (oEvent) {
      const oTile = oEvent.getSource();
      const oContext = oTile.getBindingContext();

      if (!oContext) {
        return;
      }

      const oData = oContext.getObject();

      // For now just log – next step will navigate to details page
      console.log("Tile pressed:", {
        offering: oData.offering?.name,
        type: oData.offering?.type,
        active: oData.isActive
      });

      // Future (Phase 6):
      // this.getOwnerComponent().getRouter().navTo("details", {
      //   id: oData.ID
      // });
    }

  });
});
