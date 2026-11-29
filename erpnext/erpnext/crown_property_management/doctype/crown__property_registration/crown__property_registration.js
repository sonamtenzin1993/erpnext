// /* ============================================================
//    CROWN PROPERTY REGISTRATION - GOOGLE LAND BOUNDARY MAP
//    ERPNext 15

//    Source coordinates : Bhutan BNG (projected metres)
//    Target coordinates: WGS84 (Google Maps)

//    Parent DocType    : Crown  Property Registration
//    Plot field        : plot_id
//    Child DocType     : Geo Coordinate
//    Child table       : Automatically detected
//    Child fields      : lat, lng
//    ============================================================ */

// // ============================================================
// // CONFIGURATION
// // ============================================================

// window.CrownLandMap = window.CrownLandMap || {};

// window.CrownLandMap.config = {

//     googleApiKey: "AIzaSyCICaZYO3rygR-wAvK5X3puAeckDFUzmng",

//     plotField: "plot_id",

//     childDoctype: "Geo Coordinate",

//     latitudeField: "lat",

//     longitudeField: "lng",

//     sourceCRS: "EPSG:11341",

//     targetCRS: "EPSG:4326"

// };

// // ============================================================
// // BNG PROJECTION DEFINITION
// // ============================================================

// window.CrownLandMap.projection =

//     "+proj=lcc " +
//     "+lat_0=27.5 " +
//     "+lon_0=90 " +
//     "+lat_1=27.65 " +
//     "+lat_2=26.9 " +
//     "+x_0=500000 " +
//     "+y_0=200000 " +
//     "+ellps=GRS80 " +
//     "+towgs84=0,0,0,0,0,0,0 " +
//     "+units=m " +
//     "+no_defs " +
//     "+type=crs";

// // ============================================================
// // FORM EVENT
// // ============================================================

// frappe.ui.form.on("Crown  Property Registration", {

//     refresh(frm) {

//         const config = window.CrownLandMap.config;

//         if (!frm.fields_dict[config.plotField]) {

//             console.error(
//                 "Plot field not found:",
//                 config.plotField
//             );

//             return;
//         }

//         const wrapper =
//             frm.fields_dict[config.plotField].$wrapper;

//         // Remove previous event to prevent duplicates
//         wrapper.off(".crown_land_map");

//         // Styling
//         wrapper.css("cursor", "pointer");

//         wrapper.find(".control-value").css({

//             cursor: "pointer",

//             color: "#1677ff",

//             textDecoration: "underline"

//         });

//         // Plot ID click
//         wrapper.on(
//             "click.crown_land_map",
//             ".control-value",
//             function (event) {

//                 event.preventDefault();

//                 event.stopPropagation();

//                 console.log(
//                     "Plot ID clicked:",
//                     frm.doc[config.plotField]
//                 );

//                 // Call global function
//                 window.CrownLandMap.openMap(frm);

//             }
//         );

//     }

// });

// // ============================================================
// // LOAD EXTERNAL SCRIPT
// // ============================================================

// window.CrownLandMap.loadScript = function (
//     url,
//     testFunction
// ) {

//     return new Promise((resolve, reject) => {

//         // Library already loaded
//         if (testFunction()) {

//             resolve();

//             return;

//         }

//         // Existing script
//         let existingScript =
//             document.querySelector(
//                 'script[src="' + url + '"]'
//             );

//         if (existingScript) {

//             if (existingScript.dataset.loaded === "true") {

//                 if (testFunction()) {

//                     resolve();

//                     return;

//                 }

//             }

//             existingScript.addEventListener(
//                 "load",
//                 function () {

//                     existingScript.dataset.loaded = "true";

//                     if (testFunction()) {

//                         resolve();

//                     } else {

//                         reject(
//                             new Error(
//                                 "Script loaded, but library is unavailable."
//                             )
//                         );

//                     }

//                 },
//                 { once: true }
//             );

//             existingScript.addEventListener(
//                 "error",
//                 function () {

//                     reject(
//                         new Error(
//                             "Failed to load external script."
//                         )
//                     );

//                 },
//                 { once: true }
//             );

//             return;

//         }

//         // Create script
//         const script = document.createElement("script");

//         script.src = url;

//         script.async = true;

//         script.defer = true;

//         script.onload = function () {

//             script.dataset.loaded = "true";

//             if (testFunction()) {

//                 resolve();

//             } else {

//                 reject(
//                     new Error(
//                         "External library is unavailable."
//                     )
//                 );

//             }

//         };

//         script.onerror = function () {

//             reject(
//                 new Error(
//                     "Failed loading script: " + url
//                 )
//             );

//         };

//         document.head.appendChild(script);

//     });

// };

// // ============================================================
// // LOAD PROJ4
// // ============================================================

// window.CrownLandMap.loadProj4 = async function () {

//     await window.CrownLandMap.loadScript(

//         "https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.12.1/proj4.js",

//         function () {

//             return typeof window.proj4 === "function";

//         }

//     );

//     window.proj4.defs(

//         window.CrownLandMap.config.sourceCRS,

//         window.CrownLandMap.projection

//     );

//     console.log("Proj4 loaded.");

// };

// // ============================================================
// // LOAD GOOGLE MAPS
// // ============================================================

// window.CrownLandMap.loadGoogleMaps = async function () {

//     if (
//         window.google &&
//         window.google.maps &&
//         window.google.maps.Map
//     ) {

//         console.log("Google Maps already loaded.");

//         return;

//     }

//     const apiKey =
//         window.CrownLandMap.config.googleApiKey;

//     if (
//         !apiKey ||
//         apiKey === "YOUR_RESTRICTED_GOOGLE_MAPS_API_KEY"
//     ) {

//         throw new Error(
//             "Please configure your Google Maps API key."
//         );

//     }

//     const url =

//         "https://maps.googleapis.com/maps/api/js" +

//         "?key=" + encodeURIComponent(apiKey) +

//         "&v=weekly";

//     await window.CrownLandMap.loadScript(

//         url,

//         function () {

//             return (
//                 window.google &&
//                 window.google.maps &&
//                 window.google.maps.Map
//             );

//         }

//     );

//     console.log("Google Maps loaded.");

// };

// // ============================================================
// // AUTOMATIC CHILD TABLE DETECTION
// // ============================================================

// window.CrownLandMap.getChildRows = function (frm) {

//     const childDoctype =
//         window.CrownLandMap.config.childDoctype;

//     const parentMeta =
//         frappe.get_meta(frm.doctype);

//     const tableField =
//         parentMeta.fields.find(function (field) {

//             return (
//                 field.fieldtype === "Table" &&
//                 field.options === childDoctype
//             );

//         });

//     if (!tableField) {

//         throw new Error(
//             "Child table '" +
//             childDoctype +
//             "' was not found in " +
//             frm.doctype
//         );

//     }

//     console.log(
//         "Automatically detected child table field:",
//         tableField.fieldname
//     );

//     const rows =
//         frm.doc[tableField.fieldname] || [];

//     console.log(
//         "Total coordinate rows:",
//         rows.length
//     );

//     return rows;

// };

// // ============================================================
// // CONVERT BNG TO WGS84
// // ============================================================

// window.CrownLandMap.convertCoordinates = function (frm) {

//     const config =
//         window.CrownLandMap.config;

//     const rows =
//         window.CrownLandMap.getChildRows(frm);

//     if (!rows.length) {

//         frappe.msgprint({

//             title: "No Coordinates",

//             indicator: "orange",

//             message:
//                 "No land boundary coordinates found."

//         });

//         return [];

//     }

//     // Register projection
//     window.proj4.defs(
//         config.sourceCRS,
//         window.CrownLandMap.projection
//     );

//     const converted = [];

//     rows.forEach(function (row, index) {

//         const storedLat =
//             Number(row[config.latitudeField]);

//         const storedLng =
//             Number(row[config.longitudeField]);

//         if (
//             row[config.latitudeField] === null ||
//             row[config.longitudeField] === null ||
//             row[config.latitudeField] === undefined ||
//             row[config.longitudeField] === undefined ||
//             row[config.latitudeField] === "" ||
//             row[config.longitudeField] === ""
//         ) {

//             console.warn(
//                 "Empty coordinate skipped at row:",
//                 index + 1
//             );

//             return;

//         }

//         if (
//             !Number.isFinite(storedLat) ||
//             !Number.isFinite(storedLng)
//         ) {

//             console.warn(
//                 "Invalid coordinate skipped:",
//                 index + 1
//             );

//             return;

//         }

//         /*
//          * BNG STORED VALUES:
//          *
//          * lat = 129562.987
//          * lng = 438628.054
//          *
//          * Based on your diagnostic:
//          *
//          * proj4([438628.054,129562.987])
//          *
//          * produces a location in Bhutan.
//          *
//          * Therefore the input order is [lng, lat]
//          */

//         const result = window.proj4(

//             config.sourceCRS,

//             config.targetCRS,

//             [
//                 storedLng,
//                 storedLat
//             ]

//         );

//         // Proj4 output = [longitude, latitude]
//         const longitude = result[0];

//         const latitude = result[1];

//         console.log(
//             "Point " + (index + 1),
//             {
//                 BNG_1: storedLat,
//                 BNG_2: storedLng,
//                 latitude: latitude,
//                 longitude: longitude
//             }
//         );

//         // Validate coordinates
//         if (
//             !Number.isFinite(latitude) ||
//             !Number.isFinite(longitude)
//         ) {

//             console.warn(
//                 "Invalid converted point:",
//                 index + 1
//             );

//             return;

//         }

//         // Broad Bhutan region check
//         if (
//             latitude < 25 ||
//             latitude > 31 ||
//             longitude < 85 ||
//             longitude > 95
//         ) {

//             console.warn(
//                 "Outside Bhutan region:",
//                 index + 1,
//                 latitude,
//                 longitude
//             );

//             return;

//         }

//         converted.push({

//             lat: latitude,

//             lng: longitude

//         });

//     });

//     console.log(
//         "Successfully converted points:",
//         converted.length
//     );

//     console.table(converted);

//     return converted;

// };

// // ============================================================
// // OPEN MAP
// // ============================================================

// window.CrownLandMap.openMap = async function (frm) {

//     try {

//         console.log("Opening land map...");

//         // Load Proj4
//         await window.CrownLandMap.loadProj4();

//         // Load Google Maps
//         await window.CrownLandMap.loadGoogleMaps();

//         // Convert BNG coordinates
//         const coordinates =
//             window.CrownLandMap.convertCoordinates(frm);

//         // Validate
//         if (!coordinates || coordinates.length === 0) {

//             frappe.msgprint({

//                 title: "No Valid Coordinates",

//                 indicator: "red",

//                 message:
//                     "No coordinates could be converted. " +
//                     "Please verify your BNG data."

//             });

//             return;

//         }

//         if (coordinates.length < 3) {

//             frappe.msgprint({

//                 title: "Insufficient Boundary Points",

//                 indicator: "orange",

//                 message:
//                     "At least three valid boundary points " +
//                     "are required to draw a land boundary." +
//                     "<br><br>" +
//                     "Converted points: " +
//                     coordinates.length

//             });

//             return;

//         }

//         // Display map
//         window.CrownLandMap.displayMap(
//             frm,
//             coordinates
//         );

//     } catch (error) {

//         console.error(
//             "Land map error:",
//             error
//         );

//         frappe.msgprint({

//             title: "Land Map Error",

//             indicator: "red",

//             message:
//                 error.message ||
//                 "Unable to open land map."

//         });

//     }

// };

// // ============================================================
// // DISPLAY SATELLITE MAP
// // ============================================================

// window.CrownLandMap.displayMap = function (
//     frm,
//     coordinates
// ) {

//     const plotId =
//         frm.doc[
//             window.CrownLandMap.config.plotField
//         ] || "Unknown";

//     const dialog = new frappe.ui.Dialog({

//         title:
//             "Land Boundary - " + plotId,

//         size: "extra-large",

//         fields: [

//             {
//                 fieldtype: "HTML",
//                 fieldname: "map_html"
//             }

//         ],

//         primary_action_label: "Close",

//         primary_action: function () {

//             dialog.hide();

//         }

//     });

//     dialog.fields_dict.map_html.$wrapper.html(

//         '<div style="margin-bottom:10px;">' +

//         '<b>Plot ID:</b> ' +
//         frappe.utils.escape_html(String(plotId)) +

//         ' &nbsp; | &nbsp; ' +

//         '<b>Boundary Points:</b> ' +
//         coordinates.length +

//         '</div>' +

//         '<div id="crown_land_google_map" ' +

//         'style="' +

//         'width:100%;' +

//         'height:650px;' +

//         'border:1px solid #ccc;' +

//         'border-radius:8px;' +

//         '"></div>'

//     );

//     dialog.show();

//     // Wait for HTML dialog rendering
//     setTimeout(function () {

//         const mapContainer =
//             document.getElementById(
//                 "crown_land_google_map"
//             );

//         if (!mapContainer) {

//             console.error(
//                 "Google Map container missing."
//             );

//             return;

//         }

//         // Create map
//         const map = new google.maps.Map(

//             mapContainer,

//             {

//                 center: coordinates[0],

//                 zoom: 18,

//                 mapTypeId:
//                     google.maps.MapTypeId.SATELLITE,

//                 mapTypeControl: true,

//                 fullscreenControl: true,

//                 streetViewControl: true,

//                 zoomControl: true,

//                 gestureHandling: "greedy"

//             }

//         );

//         // Boundary path
//         const path =
//             coordinates.map(function (point) {

//                 return {

//                     lat: point.lat,

//                     lng: point.lng

//                 };

//             });

//         // Create polygon
//         const polygon = new google.maps.Polygon({

//             paths: path,

//             strokeColor: "#FF0000",

//             strokeOpacity: 1,

//             strokeWeight: 3,

//             fillColor: "#FF0000",

//             fillOpacity: 0.15,

//             clickable: true

//         });

//         polygon.setMap(map);

//         // Fit boundary
//         const bounds =
//             new google.maps.LatLngBounds();

//         // Add numbered markers
//         coordinates.forEach(function (point, index) {

//             bounds.extend(point);

//             new google.maps.Marker({

//                 map: map,

//                 position: point,

//                 title:
//                     "Boundary Point " +
//                     (index + 1),

//                 label: {

//                     text:
//                         String(index + 1),

//                     color: "white",

//                     fontWeight: "bold"

//                 },

//                 icon: {

//                     path:
//                         google.maps.SymbolPath.CIRCLE,

//                     scale: 8,

//                     fillColor: "#EA4335",

//                     fillOpacity: 1,

//                     strokeColor: "#FFFFFF",

//                     strokeWeight: 2

//                 }

//             });

//         });

//         map.fitBounds(bounds);

//         // Limit maximum zoom
//         google.maps.event.addListenerOnce(

//             map,

//             "bounds_changed",

//             function () {

//                 if (map.getZoom() > 21) {

//                     map.setZoom(21);

//                 }

//             }

//         );

//         // Click polygon
//         const infoWindow =
//             new google.maps.InfoWindow();

//         polygon.addListener(
//             "click",
//             function (event) {

//                 const content =

//                     "<div style='padding:8px'>" +

//                     "<h4>Land Boundary</h4>" +

//                     "<b>Plot ID:</b> " +
//                     frappe.utils.escape_html(String(plotId)) +

//                     "<br>" +

//                     "<b>Document:</b> " +
//                     frappe.utils.escape_html(String(frm.doc.name)) +

//                     "<br>" +

//                     "<b>Boundary points:</b> " +
//                     coordinates.length +

//                     "<br><br>" +

//                     "<b>Latitude:</b> " +
//                     event.latLng.lat().toFixed(7) +

//                     "<br>" +

//                     "<b>Longitude:</b> " +
//                     event.latLng.lng().toFixed(7) +

//                     "</div>";

//                 infoWindow.setContent(content);

//                 infoWindow.setPosition(event.latLng);

//                 infoWindow.open({

//                     map: map

//                 });

//             }

//         );

//         console.log(
//             "Satellite map and polygon successfully displayed."
//         );

//     }, 500);

// };

// // ============================================================
// // END OF CLIENT SCRIPT
// // ============================================================





// ============================================================
// CROWN LAND MAP - ERPNext v15
// Google Satellite Map with BNG -> WGS84 conversion
// ============================================================

// ============================================================
// CROWN PROPERTY REGISTRATION - GOOGLE LAND BOUNDARY MAP
// ERPNext v15
//
// Plot ID click -> Opens map in new tab
// Coordinate source -> Bhutan BNG
// Target -> WGS84 / Google Maps
//
// Parent DocType: Crown  Property Registration
// Plot field:     plot_id
// Child DocType:  Geo Coordinate
// Child fields:   lat = Northing
//                 lng = Easting
// ============================================================
// ============================================================
// CROWN PROPERTY REGISTRATION - LAND BOUNDARY MAP
// ERPNext v15
//
// Features:
//   1. Click Plot ID to open map in new tab
//   2. Automatically detects Geo Coordinate child table
//   3. Bhutan BNG -> WGS84 conversion
//   4. Google Satellite Map
//   5. Red land boundary polygon
//   6. Numbered boundary markers
//   7. Marker information windows
//   8. Automatic map fitting
//
// Parent DocType:
//   Crown  Property Registration
//
// Plot ID:
//   plot_id
//
// Child DocType:
//   Geo Coordinate
//
// Child fields:
//   lat = Northing
//   lng = Easting
// ============================================================

// window.CrownLandMap = window.CrownLandMap || {};

// (function () {

//     "use strict";

//     // ========================================================
//     // CONFIGURATION
//     // ========================================================

//     const CONFIG = {

//         parent_doctype: "Crown  Property Registration",

//         plot_field: "plot_id",

//         child_doctype: "Geo Coordinate",

//         northing_field: "lat",

//         easting_field: "lng",

//         api_method:
//             "erpnext.erpnext.api_setting.get_google_maps_api_key",

//         source_crs:
//             "+proj=lcc +lat_0=27.5 +lon_0=90 " +
//             "+lat_1=27.65 +lat_2=26.9 " +
//             "+x_0=500000 +y_0=200000 " +
//             "+ellps=GRS80 " +
//             "+towgs84=0,0,0,0,0,0,0 " +
//             "+units=m +no_defs +type=crs",

//         destination_crs: "EPSG:4326"

//     };


//     // ========================================================
//     // LOAD PROJ4 - ROBUST LOADER
//     // ========================================================

//     let proj4_loading_promise = null;

//     function load_proj4() {

//         // Already available
//         if (typeof window.proj4 === "function") {

//             console.log("Proj4 already available.");

//             return Promise.resolve(window.proj4);

//         }

//         // Prevent multiple simultaneous loading attempts
//         if (proj4_loading_promise) {

//             return proj4_loading_promise;

//         }

//         proj4_loading_promise = new Promise(
//             function (resolve, reject) {

//                 const urls = [

//                     "https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.12.1/proj4.js",

//                     "https://cdn.jsdelivr.net/npm/proj4@2.12.1/dist/proj4.js"

//                 ];

//                 let url_index = 0;

//                 function load_next_url() {

//                     if (
//                         typeof window.proj4 === "function"
//                     ) {

//                         resolve(window.proj4);

//                         return;

//                     }

//                     if (url_index >= urls.length) {

//                         proj4_loading_promise = null;

//                         reject(
//                             new Error(
//                                 "Unable to load Proj4. " +
//                                 "Both CDN sources failed."
//                             )
//                         );

//                         return;

//                     }

//                     const url = urls[url_index++];

//                     console.log(
//                         "Loading Proj4:",
//                         url
//                     );

//                     // Check if same script already exists
//                     const existing_script =
//                         Array.from(document.scripts).find(
//                             function (script) {

//                                 return script.src &&
//                                     script.src.indexOf(
//                                         "proj4"
//                                     ) !== -1;

//                             }
//                         );

//                     // Existing script may be loading or broken
//                     if (existing_script) {

//                         if (
//                             existing_script.dataset.proj4Loaded === "true" &&
//                             typeof window.proj4 === "function"
//                         ) {

//                             resolve(window.proj4);

//                             return;

//                         }

//                         // Remove an old/broken script to retry
//                         if (
//                             typeof window.proj4 !== "function"
//                         ) {

//                             existing_script.remove();

//                         }

//                     }

//                     const script =
//                         document.createElement("script");

//                     script.src = url;

//                     script.async = true;

//                     script.crossOrigin = "anonymous";

//                     let completed = false;

//                     const timeout = setTimeout(
//                         function () {

//                             if (completed) {
//                                 return;
//                             }

//                             completed = true;

//                             script.remove();

//                             console.warn(
//                                 "Proj4 loading timeout:",
//                                 url
//                             );

//                             load_next_url();

//                         },
//                         15000
//                     );

//                     script.onload = function () {

//                         if (completed) {
//                             return;
//                         }

//                         completed = true;

//                         clearTimeout(timeout);

//                         script.dataset.proj4Loaded =
//                             "true";

//                         console.log(
//                             "Proj4 script loaded:",
//                             url
//                         );

//                         if (
//                             typeof window.proj4 === "function"
//                         ) {

//                             console.log(
//                                 "Proj4 verified:",
//                                 typeof window.proj4
//                             );

//                             resolve(window.proj4);

//                         } else {

//                             console.error(
//                                 "Proj4 loaded but function is unavailable."
//                             );

//                             script.remove();

//                             load_next_url();

//                         }

//                     };

//                     script.onerror = function () {

//                         if (completed) {
//                             return;
//                         }

//                         completed = true;

//                         clearTimeout(timeout);

//                         script.remove();

//                         console.error(
//                             "Proj4 CDN failed:",
//                             url
//                         );

//                         load_next_url();

//                     };

//                     document.head.appendChild(script);

//                 }

//                 load_next_url();

//             }
//         );

//         return proj4_loading_promise;

//     }


//     // ========================================================
//     // DETECT GEO COORDINATE CHILD TABLE
//     // ========================================================

//     function get_coordinate_table_field(frm) {

//         const meta = frappe.get_meta(
//             CONFIG.parent_doctype
//         );

//         const table_field = meta.fields.find(
//             function (field) {

//                 return (
//                     field.fieldtype === "Table" &&
//                     field.options === CONFIG.child_doctype
//                 );

//             }
//         );

//         if (!table_field) {

//             throw new Error(
//                 "Child table '" +
//                 CONFIG.child_doctype +
//                 "' was not found in " +
//                 CONFIG.parent_doctype
//             );

//         }

//         console.log(
//             "Automatically detected child table field:",
//             table_field.fieldname
//         );

//         return table_field.fieldname;

//     }


//     // ========================================================
//     // BNG TO WGS84 CONVERSION
//     // ========================================================

//     function convert_coordinates(
//         northing,
//         easting
//     ) {

//         // Ensure Proj4 is actually loaded
//         if (
//             typeof window.proj4 !== "function"
//         ) {

//             throw new Error(
//                 "Proj4 is not loaded. " +
//                 "Coordinate conversion cannot continue."
//             );

//         }

//         northing = Number(northing);

//         easting = Number(easting);

//         if (
//             !Number.isFinite(northing) ||
//             !Number.isFinite(easting)
//         ) {

//             console.warn(
//                 "Invalid Northing/Easting:",
//                 northing,
//                 easting
//             );

//             return null;

//         }

//         // Bhutan BNG
//         const source_crs =
//             CONFIG.source_crs;

//         // WGS84
//         const destination_crs =
//             CONFIG.destination_crs;

//         // IMPORTANT:
//         // Proj4 input order:
//         // [EASTING, NORTHING]
//         //
//         // Your ERPNext fields:
//         // lat = Northing
//         // lng = Easting

//         const result = window.proj4(
//             source_crs,
//             destination_crs,
//             [
//                 easting,
//                 northing
//             ]
//         );

//         // Proj4 output:
//         // [Longitude, Latitude]

//         const longitude = Number(result[0]);

//         const latitude = Number(result[1]);

//         if (
//             !Number.isFinite(latitude) ||
//             !Number.isFinite(longitude)
//         ) {

//             console.error(
//                 "Invalid converted coordinate:",
//                 result
//             );

//             return null;

//         }

//         // Valid geographic range
//         if (
//             latitude < -90 ||
//             latitude > 90 ||
//             longitude < -180 ||
//             longitude > 180
//         ) {

//             console.warn(
//                 "Coordinate outside valid geographic range:",
//                 latitude,
//                 longitude
//             );

//             return null;

//         }

//         // Bhutan validation
//         if (
//             latitude < 25 ||
//             latitude > 31 ||
//             longitude < 85 ||
//             longitude > 95
//         ) {

//             console.warn(
//                 "Converted coordinate is outside Bhutan:",
//                 latitude,
//                 longitude
//             );

//         }

//         console.log(
//             "BNG converted:",
//             {
//                 northing: northing,
//                 easting: easting,
//                 latitude: latitude,
//                 longitude: longitude
//             }
//         );

//         return {

//             lat: latitude,

//             lng: longitude

//         };

//     }


//     // ========================================================
//     // GET BOUNDARY COORDINATES
//     // ========================================================

//     function get_boundary_points(frm) {

//         // Safety check
//         if (
//             typeof window.proj4 !== "function"
//         ) {

//             throw new Error(
//                 "Proj4 is not ready. " +
//                 "Please load Proj4 before converting coordinates."
//             );

//         }

//         const table_field =
//             get_coordinate_table_field(frm);

//         const rows =
//             frm.doc[table_field] || [];

//         console.log(
//             "Child table field:",
//             table_field
//         );

//         console.log(
//             "Total coordinate rows:",
//             rows.length
//         );

//         console.table(rows);

//         const points = [];

//         rows.forEach(
//             function (row, index) {

//                 const northing =
//                     row[CONFIG.northing_field];

//                 const easting =
//                     row[CONFIG.easting_field];

//                 console.log(
//                     "Processing point:",
//                     index + 1,
//                     {
//                         northing: northing,
//                         easting: easting
//                     }
//                 );

//                 // Skip blank values
//                 if (
//                     northing === null ||
//                     northing === undefined ||
//                     northing === "" ||
//                     easting === null ||
//                     easting === undefined ||
//                     easting === ""
//                 ) {

//                     console.warn(
//                         "Empty coordinate skipped:",
//                         index + 1
//                     );

//                     return;

//                 }

//                 const converted =
//                     convert_coordinates(
//                         northing,
//                         easting
//                     );

//                 if (!converted) {

//                     console.warn(
//                         "Coordinate conversion failed:",
//                         index + 1
//                     );

//                     return;

//                 }

//                 points.push({

//                     lat: converted.lat,

//                     lng: converted.lng,

//                     point_number: index + 1,

//                     northing: northing,

//                     easting: easting

//                 });

//             }
//         );


//         // ====================================================
//         // REMOVE DUPLICATE COORDINATES
//         // ====================================================

//         const unique_points = [];

//         points.forEach(
//             function (point) {

//                 const duplicate =
//                     unique_points.some(
//                         function (existing) {

//                             return (

//                                 Math.abs(
//                                     existing.lat -
//                                     point.lat
//                                 ) < 0.0000001

//                                 &&

//                                 Math.abs(
//                                     existing.lng -
//                                     point.lng
//                                 ) < 0.0000001

//                             );

//                         }
//                     );

//                 if (!duplicate) {

//                     unique_points.push(point);

//                 }

//             }
//         );

//         console.log(
//             "Valid boundary points:",
//             unique_points.length
//         );

//         console.table(unique_points);

//         return unique_points;

//     }


//     // ========================================================
//     // GET GOOGLE MAPS API KEY FROM SERVER
//     // ========================================================

//     function get_api_key() {

//         return new Promise(
//             function (resolve, reject) {

//                 frappe.call({

//                     method: CONFIG.api_method,

//                     callback: function (response) {

//                         const key =
//                             response.message;

//                         if (
//                             key &&
//                             typeof key === "string"
//                         ) {

//                             resolve(key.trim());

//                         } else {

//                             reject(
//                                 new Error(
//                                     "Google Maps API key was not returned by the server."
//                                 )
//                             );

//                         }

//                     },

//                     error: function (error) {

//                         console.error(
//                             "API key request failed:",
//                             error
//                         );

//                         reject(
//                             new Error(
//                                 "Unable to retrieve Google Maps API key. " +
//                                 "Check your Python API method."
//                             )
//                         );

//                     }

//                 });

//             }
//         );

//     }


//     // ========================================================
//     // ESCAPE HTML
//     // ========================================================

//     function escape_html(value) {

//         return String(value || "")
//             .replace(/&/g, "&amp;")
//             .replace(/</g, "&lt;")
//             .replace(/>/g, "&gt;")
//             .replace(/"/g, "&quot;")
//             .replace(/'/g, "&#039;");

//     }


//     // ========================================================
//     // SAFE JSON
//     // ========================================================

//     function safe_json(value) {

//         return JSON.stringify(value)
//             .replace(/</g, "\\u003c")
//             .replace(/>/g, "\\u003e")
//             .replace(/&/g, "\\u0026");

//     }


//     // ========================================================
//     // BUILD MAP HTML
//     // ========================================================

//     function build_map_html(
//         api_key,
//         plot_id,
//         docname,
//         points
//     ) {

//         const payload = safe_json({

//             plot_id: plot_id,

//             docname: docname,

//             points: points

//         });

//         const escaped_api_key =
//             encodeURIComponent(api_key);

//         const escaped_title =
//             escape_html(plot_id);

//         return `<!DOCTYPE html>

// <html>

// <head>

// <meta charset="UTF-8">

// <meta name="viewport"
//       content="width=device-width, initial-scale=1">

// <title>Land Boundary - ${escaped_title}</title>

// <style>

// html,
// body {
//     height: 100%;
//     margin: 0;
//     padding: 0;
//     font-family: Arial, sans-serif;
// }

// #map {
//     height: 100%;
//     width: 100%;
// }

// #error {
//     padding: 30px;
//     font-family: Arial, sans-serif;
//     color: #b00020;
// }

// .map-info {
//     font-size: 14px;
//     line-height: 1.7;
//     min-width: 220px;
// }

// .map-info h3 {
//     margin-top: 0;
// }

// </style>

// </head>

// <body>

// <div id="map"></div>

// <script>

// const LAND_DATA = ${payload};


// // ========================================================
// // INITIALIZE GOOGLE MAP
// // ========================================================

// function initMap() {

//     const points = LAND_DATA.points;

//     if (!points || points.length < 3) {

//         document.getElementById("map").innerHTML =
//             "<div id='error'>" +
//             "At least three valid boundary points are required." +
//             "</div>";

//         return;

//     }

//     // ====================================================
//     // MAP
//     // ====================================================

//     const map = new google.maps.Map(
//         document.getElementById("map"),
//         {

//             center: points[0],

//             zoom: 18,

//             mapTypeId:
//                 google.maps.MapTypeId.SATELLITE,

//             tilt: 0,

//             mapTypeControl: true,

//             mapTypeControlOptions: {

//                 mapTypeIds: [
//                     google.maps.MapTypeId.ROADMAP,
//                     google.maps.MapTypeId.SATELLITE,
//                     google.maps.MapTypeId.HYBRID,
//                     google.maps.MapTypeId.TERRAIN
//                 ]

//             },

//             streetViewControl: true,

//             fullscreenControl: true,

//             zoomControl: true,

//             gestureHandling: "greedy"

//         }
//     );


//     // ====================================================
//     // BOUNDARY
//     // ====================================================

//     const bounds =
//         new google.maps.LatLngBounds();

//     const polygon_path = [];

//     const info_window =
//         new google.maps.InfoWindow();


//     // ====================================================
//     // NUMBERED MARKERS
//     // ====================================================

//     points.forEach(
//         function (point, index) {

//             const position = {

//                 lat: Number(point.lat),

//                 lng: Number(point.lng)

//             };

//             bounds.extend(position);

//             polygon_path.push(position);

//             const marker =
//                 new google.maps.Marker({

//                     position: position,

//                     map: map,

//                     title:
//                         "Boundary Point " +
//                         (index + 1),

//                     label: {

//                         text:
//                             String(index + 1),

//                         color: "#FFFFFF",

//                         fontWeight: "bold"

//                     },

//                     icon: {

//                         path:
//                             google.maps.SymbolPath.CIRCLE,

//                         scale: 8,

//                         fillColor: "#EA4335",

//                         fillOpacity: 1,

//                         strokeColor: "#FFFFFF",

//                         strokeWeight: 2

//                     }

//                 });


//             // --------------------------------------------
//             // MARKER CLICK
//             // --------------------------------------------

//             marker.addListener(
//                 "click",
//                 function () {

//                     const content =

//                         "<div class='map-info'>" +

//                         "<h3>Boundary Point " +
//                         (index + 1) +
//                         "</h3>" +

//                         "<strong>Plot ID:</strong> " +
//                         LAND_DATA.plot_id +

//                         "<br><strong>Document:</strong> " +
//                         LAND_DATA.docname +

//                         "<br><strong>Latitude:</strong> " +
//                         position.lat.toFixed(8) +

//                         "<br><strong>Longitude:</strong> " +
//                         position.lng.toFixed(8) +

//                         "<br><strong>Northing:</strong> " +
//                         point.northing +

//                         "<br><strong>Easting:</strong> " +
//                         point.easting +

//                         "</div>";

//                     info_window.setContent(content);

//                     info_window.open({

//                         map: map,

//                         anchor: marker

//                     });

//                 }
//             );

//         }
//     );


//     // ====================================================
//     // POLYGON
//     // ====================================================

//     const polygon =
//         new google.maps.Polygon({

//             paths: polygon_path,

//             strokeColor: "#FF0000",

//             strokeOpacity: 1,

//             strokeWeight: 3,

//             fillColor: "#FF0000",

//             fillOpacity: 0.20,

//             clickable: true,

//             map: map

//         });


//     // ====================================================
//     // POLYGON CLICK
//     // ====================================================

//     polygon.addListener(
//         "click",
//         function (event) {

//             const content =

//                 "<div class='map-info'>" +

//                 "<h3>Land Boundary</h3>" +

//                 "<strong>Plot ID:</strong> " +
//                 LAND_DATA.plot_id +

//                 "<br><strong>Document:</strong> " +
//                 LAND_DATA.docname +

//                 "<br><strong>Boundary Points:</strong> " +
//                 points.length +

//                 "<br><strong>Latitude:</strong> " +
//                 event.latLng.lat().toFixed(8) +

//                 "<br><strong>Longitude:</strong> " +
//                 event.latLng.lng().toFixed(8) +

//                 "</div>";

//             info_window.setContent(content);

//             info_window.setPosition(event.latLng);

//             info_window.open({

//                 map: map

//             });

//         }
//     );


//     // ====================================================
//     // FIT MAP TO BOUNDARY
//     // ====================================================

//     map.fitBounds(bounds);

//     google.maps.event.addListenerOnce(
//         map,
//         "bounds_changed",
//         function () {

//             if (map.getZoom() > 21) {

//                 map.setZoom(21);

//             }

//         }
//     );


//     console.log(
//         "Land boundary map loaded successfully.",
//         points
//     );

// }


// // ========================================================
// // GOOGLE MAPS CALLBACK
// // ========================================================

// window.initMap = initMap;

// window.gm_authFailure = function () {

//     document.getElementById("map").innerHTML =

//         "<div id='error'>" +

//         "<h2>Google Maps Authentication Error</h2>" +

//         "<p>Check your Google Maps API key, " +
//         "billing, API restrictions and domain restrictions.</p>" +

//         "</div>";

// };

// </script>


// <script
//     async
//     defer
//     src="https://maps.googleapis.com/maps/api/js?key=${escaped_api_key}&callback=initMap&loading=async">
// </script>

// </body>

// </html>`;

//     }


//     // ========================================================
//     // OPEN MAP IN NEW TAB
//     // ========================================================

//     async function open_map(frm) {

//         console.log(
//             "Plot ID clicked:",
//             frm.doc[CONFIG.plot_field]
//         );

//         const plot_id =
//             frm.doc[CONFIG.plot_field];

//         if (!plot_id) {

//             frappe.msgprint({

//                 title: "Missing Plot ID",

//                 message:
//                     "Please enter a Plot ID first.",

//                 indicator: "orange"

//             });

//             return;

//         }


//         // ====================================================
//         // OPEN TAB IMMEDIATELY
//         // ====================================================

//         const map_window =
//             window.open(
//                 "about:blank",
//                 "_blank"
//             );

//         if (!map_window) {

//             frappe.msgprint({

//                 title: "Popup Blocked",

//                 message:
//                     "Please allow popups for ERPNext " +
//                     "to open the land map.",

//                 indicator: "orange"

//             });

//             return;

//         }

//         map_window.document.open();

//         map_window.document.write(

//             "<!DOCTYPE html>" +

//             "<html><head>" +

//             "<title>Loading Land Map</title>" +

//             "</head><body>" +

//             "<h2 style='font-family:Arial;padding:25px'>" +

//             "Loading land boundary map..." +

//             "</h2>" +

//             "<p style='font-family:Arial;padding:25px'>" +

//             "Please wait while coordinates are converted " +
//             "and Google Maps is loaded." +

//             "</p>" +

//             "</body></html>"

//         );

//         map_window.document.close();


//         // ====================================================
//         // LOAD PROJ4 FIRST
//         // ====================================================

//         try {

//             console.log(
//                 "Step 1: Loading Proj4..."
//             );

//             await load_proj4();

//             if (
//                 typeof window.proj4 !== "function"
//             ) {

//                 throw new Error(
//                     "Proj4 loaded but is not callable."
//                 );

//             }

//             console.log(
//                 "Proj4 ready:",
//                 typeof window.proj4
//             );


//             // =================================================
//             // CONVERT COORDINATES AFTER PROJ4 LOAD
//             // =================================================

//             console.log(
//                 "Step 2: Converting coordinates..."
//             );

//             const points =
//                 get_boundary_points(frm);


//             // =================================================
//             // VALIDATE POINTS
//             // =================================================

//             if (points.length < 3) {

//                 throw new Error(

//                     "At least three valid boundary points " +
//                     "are required to draw a land boundary." +

//                     "\n\nValid converted points: " +

//                     points.length

//                 );

//             }


//             // =================================================
//             // GET GOOGLE MAPS KEY
//             // =================================================

//             console.log(
//                 "Step 3: Retrieving Google Maps API key..."
//             );

//             const api_key =
//                 await get_api_key();


//             if (!api_key) {

//                 throw new Error(
//                     "Google Maps API key is empty."
//                 );

//             }


//             // =================================================
//             // BUILD MAP
//             // =================================================

//             console.log(
//                 "Step 4: Building map..."
//             );

//             const html =
//                 build_map_html(

//                     api_key,

//                     plot_id,

//                     frm.doc.name,

//                     points

//                 );


//             // =================================================
//             // DISPLAY IN NEW TAB
//             // =================================================

//             if (map_window.closed) {

//                 throw new Error(
//                     "The map window was closed."
//                 );

//             }

//             map_window.document.open();

//             map_window.document.write(html);

//             map_window.document.close();


//             console.log(
//                 "Land map opened successfully."
//             );


//         } catch (error) {

//             console.error(
//                 "Land Map Error:",
//                 error
//             );

//             // Show error in new tab
//             if (!map_window.closed) {

//                 map_window.document.open();

//                 map_window.document.write(

//                     "<!DOCTYPE html>" +

//                     "<html><body>" +

//                     "<div style='font-family:Arial;padding:30px'>" +

//                     "<h2 style='color:red'>Map Error</h2>" +

//                     "<pre style='white-space:pre-wrap'>" +

//                     escape_html(
//                         error.message ||
//                         String(error)
//                     ) +

//                     "</pre>" +

//                     "</div>" +

//                     "</body></html>"

//                 );

//                 map_window.document.close();

//             }


//             // ERPNext error dialog
//             frappe.msgprint({

//                 title: "Land Map Error",

//                 message:
//                     escape_html(
//                         error.message ||
//                         String(error)
//                     ),

//                 indicator: "red"

//             });

//         }

//     }


//     // ========================================================
//     // CLICK PLOT ID DIRECTLY
//     // ========================================================

//     function attach_plot_click(frm) {

//         const field =
//             frm.fields_dict[CONFIG.plot_field];

//         if (!field) {

//             console.error(
//                 "Plot ID field not found:",
//                 CONFIG.plot_field
//             );

//             return;

//         }

//         const wrapper =
//             field.$wrapper;

//         // Remove old handlers
//         wrapper.off(".crown_land_map");

//         // Styling
//         wrapper.css(
//             "cursor",
//             "pointer"
//         );

//         wrapper.find(
//             ".control-value"
//         ).css({

//             cursor: "pointer",

//             color: "#1677ff",

//             textDecoration: "underline",

//             fontWeight: "600"

//         });


//         // ====================================================
//         // CLICK EVENT
//         // ====================================================

//         wrapper.on(
//             "click.crown_land_map",
//             ".control-value",
//             function (event) {

//                 event.preventDefault();

//                 event.stopPropagation();

//                 console.log(
//                     "Plot ID clicked:",
//                     frm.doc[CONFIG.plot_field]
//                 );

//                 open_map(frm);

//             }
//         );


//         console.log(
//             "Plot ID click handler attached."
//         );

//     }


//     // ========================================================
//     // ERPNext FORM EVENT
//     // ========================================================

//     frappe.ui.form.on(
//         CONFIG.parent_doctype,
//         {

//             refresh: function (frm) {

//                 attach_plot_click(frm);

//             }

//         }
//     );


//     // ========================================================
//     // GLOBAL FUNCTIONS FOR DEBUGGING
//     // ========================================================

//     window.CrownLandMap.config = CONFIG;

//     window.CrownLandMap.load_proj4 =
//         load_proj4;

//     window.CrownLandMap.convert_coordinates =
//         convert_coordinates;

//     window.CrownLandMap.get_boundary_points =
//         get_boundary_points;

//     window.CrownLandMap.open_map =
//         open_map;

//     window.CrownLandMap.attach_plot_click =
//         attach_plot_click;


//     console.log(
//         "Crown Land Map Client Script initialized."
//     );

// })();

// ============================================================
// CROWN PROPERTY REGISTRATION - LAND BOUNDARY GOOGLE MAP
// ERPNext v15
// ============================================================

window.CrownLandMap = window.CrownLandMap || {};

(function () {

    "use strict";

    // ========================================================
    // CONFIGURATION
    // ========================================================

    const CONFIG = {

        parent_doctype: "Crown  Property Registration",

        plot_field: "plot_id",

        child_doctype: "Geo Coordinate",

        northing_field: "lat",

        easting_field: "lng",

        api_method:
            "erpnext.api_setting.get_google_maps_api_key",

        source_crs:
            "+proj=lcc +lat_0=27.5 +lon_0=90 " +
            "+lat_1=27.65 +lat_2=26.9 " +
            "+x_0=500000 +y_0=200000 " +
            "+ellps=GRS80 " +
            "+towgs84=0,0,0,0,0,0,0 " +
            "+units=m +no_defs +type=crs",

        destination_crs: "EPSG:4326"

    };


    // ========================================================
    // LOAD PROJ4.JS
    // ========================================================

    let proj4_loading_promise = null;

    function load_proj4() {

        if (typeof window.proj4 === "function") {

            return Promise.resolve(window.proj4);

        }

        if (proj4_loading_promise) {

            return proj4_loading_promise;

        }

        proj4_loading_promise = new Promise(
            function (resolve, reject) {

                const urls = [

                    "https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.12.1/proj4.js",

                    "https://cdn.jsdelivr.net/npm/proj4@2.12.1/dist/proj4.js"

                ];

                let url_index = 0;

                function load_next_url() {

                    if (typeof window.proj4 === "function") {

                        resolve(window.proj4);

                        return;

                    }

                    if (url_index >= urls.length) {

                        proj4_loading_promise = null;

                        reject(
                            new Error(
                                "Unable to load Proj4.js. " +
                                "Both CDN sources failed."
                            )
                        );

                        return;

                    }

                    const url = urls[url_index++];

                    console.log("Loading Proj4:", url);

                    const script = document.createElement("script");

                    script.src = url;

                    script.async = true;

                    script.crossOrigin = "anonymous";

                    let completed = false;

                    const timeout = setTimeout(
                        function () {

                            if (completed) {
                                return;
                            }

                            completed = true;

                            script.remove();

                            console.warn(
                                "Proj4 loading timeout:",
                                url
                            );

                            load_next_url();

                        },
                        15000
                    );

                    script.onload = function () {

                        if (completed) {
                            return;
                        }

                        completed = true;

                        clearTimeout(timeout);

                        if (typeof window.proj4 === "function") {

                            console.log(
                                "Proj4 successfully loaded."
                            );

                            resolve(window.proj4);

                        } else {

                            script.remove();

                            load_next_url();

                        }

                    };

                    script.onerror = function () {

                        if (completed) {
                            return;
                        }

                        completed = true;

                        clearTimeout(timeout);

                        script.remove();

                        console.error(
                            "Proj4 CDN failed:",
                            url
                        );

                        load_next_url();

                    };

                    document.head.appendChild(script);

                }

                load_next_url();

            }
        );

        return proj4_loading_promise;

    }


    // ========================================================
    // FIND GEO COORDINATE CHILD TABLE
    // ========================================================

    function get_coordinate_table_field(frm) {

        const meta = frappe.get_meta(
            CONFIG.parent_doctype
        );

        const table_field = meta.fields.find(
            function (field) {

                return (
                    field.fieldtype === "Table" &&
                    field.options === CONFIG.child_doctype
                );

            }
        );

        if (!table_field) {

            throw new Error(
                "Child table '" +
                CONFIG.child_doctype +
                "' was not found in " +
                CONFIG.parent_doctype
            );

        }

        console.log(
            "Automatically detected child table field:",
            table_field.fieldname
        );

        return table_field.fieldname;

    }


    // ========================================================
    // CONVERT BHUTAN BNG TO WGS84
    // ========================================================

    function convert_coordinates(
        northing,
        easting
    ) {

        if (typeof window.proj4 !== "function") {

            throw new Error(
                "Proj4 is not loaded. Coordinate conversion failed."
            );

        }

        northing = Number(northing);

        easting = Number(easting);

        if (
            !Number.isFinite(northing) ||
            !Number.isFinite(easting)
        ) {

            return null;

        }

        // Proj4 input order is:
        // [Easting, Northing]

        const result = window.proj4(
            CONFIG.source_crs,
            CONFIG.destination_crs,
            [
                easting,
                northing
            ]
        );

        // Proj4 output order:
        // [Longitude, Latitude]

        const longitude = Number(result[0]);

        const latitude = Number(result[1]);

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude)
        ) {

            return null;

        }

        if (
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {

            console.warn(
                "Invalid geographical coordinate:",
                latitude,
                longitude
            );

            return null;

        }

        if (
            latitude < 25 ||
            latitude > 31 ||
            longitude < 85 ||
            longitude > 95
        ) {

            console.warn(
                "Converted coordinate is outside Bhutan:",
                latitude,
                longitude
            );

        }

        console.log("BNG conversion:", {

            northing: northing,

            easting: easting,

            latitude: latitude,

            longitude: longitude

        });

        return {

            lat: latitude,

            lng: longitude

        };

    }


    // ========================================================
    // GET BOUNDARY POINTS
    // ========================================================

    function get_boundary_points(frm) {

        if (typeof window.proj4 !== "function") {

            throw new Error(
                "Proj4 is not loaded. Load it before converting coordinates."
            );

        }

        const table_field =
            get_coordinate_table_field(frm);

        const rows =
            frm.doc[table_field] || [];

        console.log("Child table field:", table_field);

        console.log("Coordinate rows:", rows);

        const points = [];

        rows.forEach(
            function (row, index) {

                const northing =
                    row[CONFIG.northing_field];

                const easting =
                    row[CONFIG.easting_field];

                // Skip empty rows
                if (
                    northing === null ||
                    northing === undefined ||
                    northing === "" ||
                    easting === null ||
                    easting === undefined ||
                    easting === ""
                ) {

                    console.warn(
                        "Empty coordinate skipped:",
                        index + 1
                    );

                    return;

                }

                const converted =
                    convert_coordinates(
                        northing,
                        easting
                    );

                if (!converted) {

                    console.warn(
                        "Coordinate conversion failed:",
                        index + 1
                    );

                    return;

                }

                points.push({

                    lat: converted.lat,

                    lng: converted.lng,

                    point_number: index + 1,

                    northing: Number(northing),

                    easting: Number(easting)

                });

            }
        );


        // ====================================================
        // REMOVE DUPLICATE POINTS
        // ====================================================

        const unique_points = [];

        points.forEach(
            function (point) {

                const duplicate =
                    unique_points.some(
                        function (existing) {

                            return (
                                Math.abs(
                                    existing.lat - point.lat
                                ) < 0.0000001
                                &&
                                Math.abs(
                                    existing.lng - point.lng
                                ) < 0.0000001
                            );

                        }
                    );

                if (!duplicate) {

                    unique_points.push(point);

                }

            }
        );

        console.log(
            "Unique boundary points:",
            unique_points.length
        );

        console.table(unique_points);

        return unique_points;

    }


    // ========================================================
    // GET GOOGLE MAPS API KEY
    // ========================================================

    function get_api_key() {

        return new Promise(
            function (resolve, reject) {

                frappe.call({

                    method: CONFIG.api_method,

                    callback: function (response) {

                        const key = response.message;

                        if (
                            key &&
                            typeof key === "string"
                        ) {

                            resolve(key.trim());

                        } else {

                            reject(
                                new Error(
                                    "Google Maps API key was not returned."
                                )
                            );

                        }

                    },

                    error: function (error) {

                        console.error(
                            "API key request failed:",
                            error
                        );

                        reject(
                            new Error(
                                "Unable to retrieve Google Maps API key."
                            )
                        );

                    }

                });

            }
        );

    }


    // ========================================================
    // ESCAPE HTML
    // ========================================================

    function escape_html(value) {

        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    // ========================================================
    // SAFE JSON
    // ========================================================

    function safe_json(value) {

        return JSON.stringify(value)
            .replace(/</g, "\\u003c")
            .replace(/>/g, "\\u003e")
            .replace(/&/g, "\\u0026");

    }


    // ========================================================
    // BUILD GOOGLE MAP HTML
    // ========================================================

    function build_map_html(
        api_key,
        plot_id,
        docname,
        points
    ) {

        const payload = safe_json({

            plot_id: plot_id,

            docname: docname,

            points: points

        });

        const escaped_api_key =
            encodeURIComponent(api_key);

        const escaped_title =
            escape_html(plot_id);

        return `<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<meta name="viewport"
      content="width=device-width, initial-scale=1">

<title>Land Boundary - ${escaped_title}</title>

<style>

html,
body {
    height: 100%;
    margin: 0;
    padding: 0;
    font-family: Arial, sans-serif;
}

#map {
    height: 100%;
    width: 100%;
}

#error {
    padding: 30px;
    font-family: Arial, sans-serif;
    color: #b00020;
}

.map-info {
    font-size: 14px;
    line-height: 1.7;
    min-width: 220px;
}

.map-info h3 {
    margin-top: 0;
}

</style>

</head>

<body>

<div id="map"></div>

<script>

const LAND_DATA = ${payload};


// ========================================================
// INITIALIZE GOOGLE MAP
// ========================================================

function initMap() {

    const points = LAND_DATA.points;

    if (!points || points.length < 3) {

        document.getElementById("map").innerHTML =
            "<div id='error'>" +
            "At least three valid boundary points are required." +
            "</div>";

        return;

    }


    // ====================================================
    // MAP
    // ====================================================

    const map = new google.maps.Map(
        document.getElementById("map"),
        {

            center: points[0],

            zoom: 18,

            mapTypeId:
                google.maps.MapTypeId.SATELLITE,

            tilt: 0,

            mapTypeControl: true,

            mapTypeControlOptions: {

                mapTypeIds: [
                    google.maps.MapTypeId.ROADMAP,
                    google.maps.MapTypeId.SATELLITE,
                    google.maps.MapTypeId.HYBRID,
                    google.maps.MapTypeId.TERRAIN
                ]

            },

            streetViewControl: true,

            fullscreenControl: true,

            zoomControl: true,

            gestureHandling: "greedy"

        }
    );


    // ====================================================
    // BOUNDARY
    // ====================================================

    const bounds =
        new google.maps.LatLngBounds();

    const polygon_path = [];

    const info_window =
        new google.maps.InfoWindow();


    // ====================================================
    // NUMBERED MARKERS
    // ====================================================

    // points.forEach(
    //     function (point, index) {

    //         const position = {

    //             lat: Number(point.lat),

    //             lng: Number(point.lng)

    //         };

    //         bounds.extend(position);

    //         polygon_path.push(position);

    //         const marker =
    //             new google.maps.Marker({

    //                 position: position,

    //                 map: map,

    //                 title:
    //                     "Boundary Point " +
    //                     (index + 1),

    //                 label: {

    //                     text: String(index + 1),

    //                     color: "#FFFFFF",

    //                     fontWeight: "bold",

    //                     fontSize: "13px"

    //                 },

    //                 icon: {

    //                     path:
    //                         google.maps.SymbolPath.CIRCLE,

    //                     scale: 8,

    //                     fillColor: "#EA4335",

    //                     fillOpacity: 1,

    //                     strokeColor: "#FFFFFF",

    //                     strokeWeight: 2

    //                 }

    //             });


    //         // --------------------------------------------
    //         // MARKER CLICK
    //         // --------------------------------------------

    //         marker.addListener(
    //             "click",
    //             function () {

    //                 const content =

    //                     "<div class='map-info'>" +

    //                     "<h3>Boundary Point " +
    //                     (index + 1) +
    //                     "</h3>" +

    //                     "<strong>Plot ID:</strong> " +
    //                     escapeHTML(LAND_DATA.plot_id) +

    //                     "<br><strong>Document:</strong> " +
    //                     escapeHTML(LAND_DATA.docname) +

    //                     "<br><strong>Latitude:</strong> " +
    //                     position.lat.toFixed(8) +

    //                     "<br><strong>Longitude:</strong> " +
    //                     position.lng.toFixed(8) +

    //                     "<br><strong>Northing:</strong> " +
    //                     escapeHTML(point.northing) +

    //                     "<br><strong>Easting:</strong> " +
    //                     escapeHTML(point.easting) +

    //                     "</div>";

    //                 info_window.setContent(content);

    //                 info_window.open({

    //                     map: map,

    //                     anchor: marker

    //                 });

    //             }
    //         );

    //     }
    // );

    // ====================================================
// BOUNDARY POINTS — NO MARKERS
// ====================================================

        points.forEach(function (point) {

            const position = {
                lat: Number(point.lat),
                lng: Number(point.lng)
            };

            // Add coordinate to boundary
            polygon_path.push(position);

            // Fit map to boundary
            bounds.extend(position);

        });

    // ====================================================
    // POLYGON
    // ====================================================

    const polygon =
        new google.maps.Polygon({

            paths: polygon_path,

            strokeColor: "#FF0000",

            strokeOpacity: 1,

            strokeWeight: 3,

            fillColor: "#FF0000",

            fillOpacity: 0.20,

            clickable: true,

            map: map

        });


    // ====================================================
    // POLYGON CLICK
    // ====================================================

    polygon.addListener(
        "click",
        function (event) {

            const content =

                "<div class='map-info'>" +

                "<h3>Land Boundary</h3>" +

                "<strong>Plot ID:</strong> " +
                escapeHTML(LAND_DATA.plot_id) +

                "<br><strong>Document:</strong> " +
                escapeHTML(LAND_DATA.docname) +

                "<br><strong>Boundary Points:</strong> " +
                points.length +

                "<br><strong>Latitude:</strong> " +
                event.latLng.lat().toFixed(8) +

                "<br><strong>Longitude:</strong> " +
                event.latLng.lng().toFixed(8) +

                "</div>";

            info_window.setContent(content);

            info_window.setPosition(event.latLng);

            info_window.open({

                map: map

            });

        }
    );


    // ====================================================
    // FIT MAP TO BOUNDARY
    // ====================================================

    map.fitBounds(bounds);

    google.maps.event.addListenerOnce(
        map,
        "bounds_changed",
        function () {

            if (map.getZoom() > 21) {

                map.setZoom(21);

            }

        }
    );


    console.log(
        "Land boundary map loaded successfully.",
        points
    );

}


// ========================================================
// GOOGLE MAPS CALLBACK
// ========================================================

window.initMap = initMap;

window.gm_authFailure = function () {

    document.getElementById("map").innerHTML =

        "<div id='error'>" +

        "<h2>Google Maps Authentication Error</h2>" +

        "<p>Check your Google Maps API key, " +
        "billing, API restrictions and domain restrictions.</p>" +

        "</div>";

};

</script>


<script
    async
    defer
    src="https://maps.googleapis.com/maps/api/js?key=${escaped_api_key}&callback=initMap&loading=async">
</script>

</body>

</html>`;

    }


    // ========================================================
    // OPEN MAP IN NEW TAB
    // ========================================================

    async function open_map(frm) {

        const plot_id =
            frm.doc[CONFIG.plot_field];

        console.log(
            "Plot ID clicked:",
            plot_id
        );

        if (!plot_id) {

            frappe.msgprint({

                title: "Missing Plot ID",

                message:
                    "Please enter a Plot ID first.",

                indicator: "orange"

            });

            return;

        }


        // ====================================================
        // OPEN TAB IMMEDIATELY
        // ====================================================

        const map_window =
            window.open(
                "about:blank",
                "_blank"
            );

        if (!map_window) {

            frappe.msgprint({

                title: "Popup Blocked",

                message:
                    "Please allow popups for ERPNext " +
                    "to open the land map.",

                indicator: "orange"

            });

            return;

        }

        map_window.document.open();

        map_window.document.write(

            "<!DOCTYPE html>" +

            "<html><head>" +

            "<title>Loading Land Map</title>" +

            "</head><body>" +

            "<h2 style='font-family:Arial;padding:25px'>" +

            "Loading land boundary map..." +

            "</h2>" +

            "<p style='font-family:Arial;padding:25px'>" +

            "Please wait while coordinates are converted " +
            "and Google Maps is loaded." +

            "</p>" +

            "</body></html>"

        );

        map_window.document.close();


        // ====================================================
        // LOAD PROJ4
        // ====================================================

        try {

            console.log("Step 1: Loading Proj4...");

            await load_proj4();

            if (
                typeof window.proj4 !== "function"
            ) {

                throw new Error(
                    "Proj4 loaded but is not callable."
                );

            }

            console.log(
                "Proj4 ready:",
                typeof window.proj4
            );


            // =================================================
            // CONVERT COORDINATES
            // =================================================

            console.log(
                "Step 2: Converting coordinates..."
            );

            const points =
                get_boundary_points(frm);


            // =================================================
            // VALIDATE POINTS
            // =================================================

            if (points.length < 3) {

                throw new Error(

                    "At least three valid boundary points " +
                    "are required to draw a land boundary." +

                    "\n\nValid converted points: " +

                    points.length

                );

            }


            // =================================================
            // GET API KEY
            // =================================================

            console.log(
                "Step 3: Retrieving Google Maps API key..."
            );

            const api_key =
                await get_api_key();

            if (!api_key) {

                throw new Error(
                    "Google Maps API key is empty."
                );

            }


            // =================================================
            // BUILD MAP
            // =================================================

            console.log("Step 4: Building map...");

            const html =
                build_map_html(

                    api_key,

                    plot_id,

                    frm.doc.name,

                    points

                );


            // =================================================
            // DISPLAY MAP
            // =================================================

            if (map_window.closed) {

                throw new Error(
                    "The map window was closed."
                );

            }

            map_window.document.open();

            map_window.document.write(html);

            map_window.document.close();


            console.log(
                "Land map opened successfully."
            );


        } catch (error) {

            console.error(
                "Land Map Error:",
                error
            );

            if (!map_window.closed) {

                map_window.document.open();

                map_window.document.write(

                    "<!DOCTYPE html>" +

                    "<html><body>" +

                    "<div style='font-family:Arial;padding:30px'>" +

                    "<h2 style='color:red'>Map Error</h2>" +

                    "<pre style='white-space:pre-wrap'>" +

                    escape_html(
                        error.message ||
                        String(error)
                    ) +

                    "</pre>" +

                    "</div>" +

                    "</body></html>"

                );

                map_window.document.close();

            }

            frappe.msgprint({

                title: "Land Map Error",

                message:
                    escape_html(
                        error.message ||
                        String(error)
                    ),

                indicator: "red"

            });

        }

    }


    // ========================================================
    // CLICK PLOT ID DIRECTLY
    // ========================================================

    function attach_plot_click(frm) {

        const field =
            frm.fields_dict[CONFIG.plot_field];

        if (!field) {

            console.error(
                "Plot ID field not found:",
                CONFIG.plot_field
            );

            return;

        }

        const wrapper =
            field.$wrapper;

        // Remove old handlers
        wrapper.off(".crown_land_map");

        // Styling
        wrapper.find(".control-value").css({

            cursor: "pointer",

            color: "#1677ff",

            textDecoration: "underline",

            fontWeight: "600"

        });

        wrapper.find(".control-value").attr(
            "title",
            "Click to view land boundary on Google Maps"
        );


        // ====================================================
        // CLICK EVENT
        // ====================================================

        wrapper.on(
            "click.crown_land_map",
            ".control-value",
            function (event) {

                event.preventDefault();

                event.stopPropagation();

                console.log(
                    "Plot ID clicked:",
                    frm.doc[CONFIG.plot_field]
                );

                open_map(frm);

            }
        );


        console.log(
            "Plot ID click handler attached."
        );

    }


    // ========================================================
    // ERPNext FORM EVENT
    // ========================================================

    frappe.ui.form.on(
        CONFIG.parent_doctype,
        {

            refresh: function (frm) {

                attach_plot_click(frm);

            }

        }
    );


    // ========================================================
    // GLOBAL FUNCTIONS FOR DEBUGGING
    // ========================================================

    window.CrownLandMap.config = CONFIG;

    window.CrownLandMap.load_proj4 =
        load_proj4;

    window.CrownLandMap.convert_coordinates =
        convert_coordinates;

    window.CrownLandMap.get_boundary_points =
        get_boundary_points;

    window.CrownLandMap.open_map =
        open_map;

    window.CrownLandMap.attach_plot_click =
        attach_plot_click;


    console.log(
        "Crown Land Map Client Script initialized."
    );

})();