
// const GOOGLE_MAPS_API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";

// const PLOT_FIELD = "plot_id";
// const COORDINATE_TABLE = "boundary_coordinates";
// const LATITUDE_FIELD = "latitude";
// const LONGITUDE_FIELD = "longitude";

// // =====================================================
// // FORM EVENTS
// // =====================================================

// frappe.ui.form.on("Crown  Property Registration", {
// // refresh(frm) {

// //     console.log("Crown Property Registration loaded");

// //     const field = frm.fields_dict["plot_id"];

// //     if (!field) {
// //         console.error("Plot ID field not found");
// //         return;
// //     }

// //     console.log("Plot ID field found");
// //     console.log("Field type:", field.df.fieldtype);

// //     const wrapper = field.$wrapper;

// //     console.log("Wrapper HTML:", wrapper.html());

// //     // Remove previous handlers
// //     wrapper.off(".google_map");

// //     // Attach click event directly to the wrapper
// //     wrapper.on("click.google_map", function(event) {

// //         if (!$(event.target).is("input")) {
// //             return;
// //         }

// //         console.log("SUCCESS: PLOT_ID INPUT CLICKED!");

// //         open_google_land_map(frm);
// //     });

// //     wrapper.find("input").css("cursor", "pointer");

// //     console.log("Plot ID click event attached");
// // }
// refresh(frm) {

//     console.log("Crown Property Registration loaded");

//     const field = frm.fields_dict["plot_id"];

//     if (!field) {
//         console.error("Plot ID field not found");
//         return;
//     }

//     console.log("Plot ID field found");
//     console.log("Plot ID:", frm.doc.plot_id);

//     // Remove previous click events
//     field.$wrapper.off(".google_map");

//     // Attach click event to displayed Plot ID value
//     field.$wrapper.on(
//         "click.google_map",
//         ".control-value",
//         function() {

//             console.log("SUCCESS: PLOT ID CLICKED!");

//             console.log("Selected Plot:", frm.doc.plot_id);

//             open_google_land_map(frm);

//         }
//     );

//     // Make Plot ID look clickable
//     field.$wrapper.find(".control-value").css({
//         cursor: "pointer",
//         color: "#2490ef",
//         textDecoration: "underline"
//     });

//     console.log("Plot ID click event attached successfully");
// }
// });


// // =====================================================
// // LOAD GOOGLE MAPS API
// // =====================================================

// function load_google_maps_api() {

//     return new Promise((resolve, reject) => {

//         if (window.google && window.google.maps) {
//             resolve();
//             return;
//         }

//         if (window.googleMapsPromise) {
//             window.googleMapsPromise.then(resolve).catch(reject);
//             return;
//         }

//         if (!GOOGLE_MAPS_API_KEY ||
//             GOOGLE_MAPS_API_KEY === "YOUR_GOOGLE_MAPS_API_KEY") {

//             reject("Please configure your Google Maps API key.");
//             return;
//         }

//         window.googleMapsPromise = new Promise((res, rej) => {

//             const script = document.createElement("script");

//             script.src =
//                 "https://maps.googleapis.com/maps/api/js?key=" +
//                 encodeURIComponent(GOOGLE_MAPS_API_KEY) +
//                 "&v=weekly";

//             script.async = true;
//             script.defer = true;

//             script.onload = () => {
//                 if (window.google && window.google.maps) {
//                     res();
//                 } else {
//                     rej("Google Maps API did not initialize.");
//                 }
//             };

//             script.onerror = () => {
//                 rej("Google Maps API request failed.");
//             };

//             document.head.appendChild(script);
//         });

//         window.googleMapsPromise.then(resolve).catch(reject);
//     });
// }


// // =====================================================
// // GET LAND COORDINATES
// // =====================================================

// function get_land_boundary_coordinates(frm) {

//     const rows = frm.doc[COORDINATE_TABLE] || [];

//     const coordinates = [];

//     rows.forEach(row => {

//         const lat = parseFloat(row[LATITUDE_FIELD]);
//         const lng = parseFloat(row[LONGITUDE_FIELD]);

//         if (
//             Number.isFinite(lat) &&
//             Number.isFinite(lng) &&
//             lat >= -90 && lat <= 90 &&
//             lng >= -180 && lng <= 180
//         ) {

//             coordinates.push({
//                 lat: lat,
//                 lng: lng
//             });

//         }

//     });

//     return coordinates;
// }


// // =====================================================
// // OPEN GOOGLE MAP
// // =====================================================

// async function open_google_land_map(frm) {

//     // const coordinates = get_land_boundary_coordinates(frm);
//     coordinates = [
// {lat:464354.852,lng:197704.744},
// {lat:464352.648	,lng:197703.041},
// {lat:464316.989	,lng:197696.636},
// {lat:464304.453	,lng:197720.995},
// {lat:464302.04	,lng:197730.453},
// {lat:464300.194	,lng:197743.734},
// {lat:464297.793	,lng:197770.981},
// {lat:464297.793	,lng:197770.983},
// {lat:464297.793	,lng:197770.985},
// {lat:464296.432	,lng:197786.379},
// {lat:464297.289	,lng:197792.834},
// {lat:464298.411	,lng:197796.414},
// {lat:464304.883	,lng:197794.975},
// {lat:464307.477	,lng:197792.426},
// {lat:464312.05	,lng:197783.894},
// {lat:464318.893	,lng:197770.56},
// {lat:464329.965	,lng:197767.155},
// {lat:464339.449	,lng:197756.223},
// {lat:464342.399	,lng:197752.674},
// {lat:464345.034	,lng:197747.753},
// {lat:464346.911	,lng:197740.826},
// {lat:464346.911	,lng:197740.824},
// {lat:464346.912	,lng:197740.822},
// {lat:464346.912	,lng:197740.821},
// {lat:464346.912	,lng:197740.819},
// {lat:464354.852	,lng:197704.744}
// ];

//     if (coordinates.length < 3) {

//         frappe.msgprint(
//             "At least three valid boundary coordinates are required."
//         );

//         console.error("Coordinates found:", coordinates);

//         return;
//     }

//     try {

//         frappe.show_alert({
//             message: "Connecting to Google Maps...",
//             indicator: "blue"
//         });

//         await load_google_maps_api();

//         console.log("Google Maps API successfully loaded");

//         display_google_land_map(frm, coordinates);

//     } catch (error) {

//         console.error("Google Maps error:", error);

//         frappe.msgprint({
//             title: "Google Maps Error",
//             indicator: "red",
//             message: String(error)
//         });

//     }
// }


// // =====================================================
// // DISPLAY SATELLITE MAP AND LAND BOUNDARY
// // =====================================================

// function display_google_land_map(frm, coordinates) {

//     const dialog = new frappe.ui.Dialog({

//         title: "Land Map - " + (frm.doc[PLOT_FIELD] || frm.doc.name),

//         size: "extra-large",

//         fields: [
//             {
//                 fieldtype: "HTML",
//                 fieldname: "map_html"
//             }
//         ]

//     });

//     dialog.show();

//     dialog.fields_dict.map_html.$wrapper.html(`
//         <div id="google-land-map"
//              style="width:100%; height:650px;">
//         </div>
//     `);

//     setTimeout(() => {

//         const mapElement = document.getElementById("google-land-map");

//         if (!mapElement) {
//             console.error("Map container not found");
//             return;
//         }

//         const map = new google.maps.Map(mapElement, {

//             center: coordinates[0],

//             zoom: 18,

//             mapTypeId: google.maps.MapTypeId.SATELLITE,

//             mapTypeControl: true,

//             streetViewControl: true,

//             fullscreenControl: true,

//             zoomControl: true

//         });


//         // Create land boundary
//         const polygon = new google.maps.Polygon({

//             paths: coordinates,

//             strokeColor: "#FF0000",

//             strokeOpacity: 1,

//             strokeWeight: 3,

//             fillColor: "#FF0000",

//             fillOpacity: 0.20

//         });

//         polygon.setMap(map);


//         // Add markers for each coordinate
//         const bounds = new google.maps.LatLngBounds();

//         coordinates.forEach((point, index) => {

//             bounds.extend(point);

//             new google.maps.Marker({

//                 position: point,

//                 map: map,

//                 title: "Boundary Point " + (index + 1),

//                 label: String(index + 1)

//             });

//         });

//         map.fitBounds(bounds);

//         google.maps.event.trigger(map, "resize");

//         map.fitBounds(bounds);

//         console.log("Land boundary displayed:", coordinates);

//     }, 300);

// }

const GOOGLE_MAPS_API_KEY = "AIzaSyCICaZYO3rygR-wAvK5X3puAeckDFUzmng";

const PLOT_FIELD = "plot_id";

// Bhutan National Grid 2023
const SOURCE_CRS = "EPSG:11341";
const TARGET_CRS = "EPSG:4326";

// =====================================================
// FORM EVENTS
// =====================================================

frappe.ui.form.on("Crown  Property Registration", {

    refresh(frm) {

        const field = frm.fields_dict[PLOT_FIELD];

        if (!field) {
            console.error("Plot ID field not found");
            return;
        }

        field.$wrapper.off(".google_map");

        field.$wrapper.on(
            "click.google_map",
            ".control-value",
            function() {

                console.log("Plot ID clicked:", frm.doc.plot_id);

                open_google_land_map(frm);
            }
        );

        field.$wrapper.find(".control-value").css({
            cursor: "pointer",
            color: "#2490ef",
            textDecoration: "underline"
        });
    }
});


// =====================================================
// LOAD EXTERNAL JAVASCRIPT LIBRARIES
// =====================================================

function load_external_script(url, checkFunction) {

    return new Promise((resolve, reject) => {

        if (checkFunction()) {
            resolve();
            return;
        }

        const existing = document.querySelector(
            'script[src="' + url + '"]'
        );

        if (existing) {
            existing.addEventListener("load", resolve, { once: true });
            existing.addEventListener(
                "error",
                () => reject("Unable to load " + url),
                { once: true }
            );
            return;
        }

        const script = document.createElement("script");

        script.src = url;
        script.async = true;
        script.defer = true;

        script.onload = () => {
            if (checkFunction()) {
                resolve();
            } else {
                reject("Library did not initialize: " + url);
            }
        };

        script.onerror = () => {
            reject("Failed to load: " + url);
        };

        document.head.appendChild(script);
    });
}


// =====================================================
// LOAD PROJ4 AND GOOGLE MAPS
// =====================================================

async function load_map_libraries() {

    await load_external_script(
        "https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.12.1/proj4.js",
        () => typeof window.proj4 === "function"
    );

    // Define Bhutan National Grid 2023
    proj4.defs(
        "EPSG:11341",
        "+proj=lcc " +
        "+lat_0=27.5 " +
        "+lon_0=90 " +
        "+lat_1=27.65 " +
        "+lat_2=26.9 " +
        "+x_0=500000 " +
        "+y_0=200000 " +
        "+ellps=GRS80 " +
        "+towgs84=0,0,0,0,0,0,0 " +
        "+units=m +no_defs +type=crs"
    );

    if (!GOOGLE_MAPS_API_KEY ||
        GOOGLE_MAPS_API_KEY === "YOUR_GOOGLE_MAPS_API_KEY") {

        throw new Error("Configure your Google Maps API key.");
    }

    await load_external_script(
        "https://maps.googleapis.com/maps/api/js?key=" +
        encodeURIComponent(GOOGLE_MAPS_API_KEY) +
        "&v=weekly",
        () => !!(window.google && window.google.maps)
    );
}


// =====================================================
// LAND SURVEY COORDINATES
// EASTING AND NORTHING (METRES)
// =====================================================

function get_land_boundary_coordinates(frm) {

    // Temporary test coordinates.
    // Replace these with the child table data when ready.

    const land_coordinates = [

        [464354.852, 197704.744],
        [464352.648, 197703.041],
        [464316.989, 197696.636],
        [464304.453, 197720.995],
        [464302.040, 197730.453],
        [464300.194, 197743.734],
        [464297.793, 197770.981],
        [464297.793, 197770.983],
        [464297.793, 197770.985],
        [464296.432, 197786.379],
        [464297.289, 197792.834],
        [464298.411, 197796.414],
        [464304.883, 197794.975],
        [464307.477, 197792.426],
        [464312.050, 197783.894],
        [464318.893, 197770.560],
        [464329.965, 197767.155],
        [464339.449, 197756.223],
        [464342.399, 197752.674],
        [464345.034, 197747.753],
        [464346.911, 197740.826],
        [464346.911, 197740.824],
        [464346.912, 197740.822],
        [464346.912, 197740.821],
        [464346.912, 197740.819],
        [464354.852, 197704.744]

    ];

    return land_coordinates.map(point => {

        const easting = point[0];
        const northing = point[1];

        // Convert Bhutan National Grid to WGS84
        const result = proj4(
            SOURCE_CRS,
            TARGET_CRS,
            [easting, northing]
        );

        // Proj4js returns [longitude, latitude]
        const longitude = result[0];
        const latitude = result[1];

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < 26 || latitude > 29 ||
            longitude < 88 || longitude > 93
        ) {
            throw new Error(
                "Converted coordinate is outside Bhutan: " +
                latitude + ", " + longitude
            );
        }

        return {
            lat: latitude,
            lng: longitude
        };

    });

}


// =====================================================
// OPEN GOOGLE LAND MAP
// =====================================================

async function open_google_land_map(frm) {

    try {

        frappe.show_alert({
            message: "Converting land coordinates...",
            indicator: "blue"
        });

        await load_map_libraries();

        const coordinates = get_land_boundary_coordinates(frm);

        if (coordinates.length < 3) {
            frappe.msgprint(
                "At least three valid boundary points are required."
            );
            return;
        }

        console.log("Converted WGS84 coordinates:", coordinates);

        display_google_land_map(frm, coordinates);

    } catch (error) {

        console.error("Land map error:", error);

        frappe.msgprint({
            title: "Google Maps Error",
            indicator: "red",
            message: String(error.message || error)
        });
    }
}


// =====================================================
// DISPLAY GOOGLE SATELLITE MAP
// =====================================================

function display_google_land_map(frm, coordinates) {

    const map_id = "google-land-map-" + Date.now();

    const dialog = new frappe.ui.Dialog({

        title: "Land Map - " +
            (frm.doc[PLOT_FIELD] || frm.doc.name),

        size: "extra-large",

        fields: [
            {
                fieldtype: "HTML",
                fieldname: "map_html"
            }
        ]

    });

    dialog.show();

    dialog.fields_dict.map_html.$wrapper.html(
        '<div id="' + map_id +
        '" style="width:100%;height:650px;"></div>'
    );

    setTimeout(() => {

        const mapElement = document.getElementById(map_id);

        if (!mapElement) {
            console.error("Map container not found");
            return;
        }

        // Create map
        const map = new google.maps.Map(mapElement, {

            center: coordinates[0],

            zoom: 18,

            mapTypeId: google.maps.MapTypeId.SATELLITE,

            mapTypeControl: true,

            streetViewControl: true,

            fullscreenControl: true,

            zoomControl: true

        });

        // Draw land boundary
        const polygon = new google.maps.Polygon({

            paths: coordinates,

            strokeColor: "#FF0000",

            strokeOpacity: 1,

            strokeWeight: 3,

            fillColor: "#FF0000",

            fillOpacity: 0.20,

            clickable: true

        });

        polygon.setMap(map);

        // Calculate map bounds
        const bounds = new google.maps.LatLngBounds();

        coordinates.forEach((point, index) => {

            bounds.extend(point);

            new google.maps.Marker({

                position: point,

                map: map,

                title: "Boundary Point " + (index + 1),

                label: String(index + 1)

            });

        });

        map.fitBounds(bounds);

        // Show parcel information when polygon is clicked
        polygon.addListener("click", () => {

            frappe.msgprint({
                title: "Land Information",
                message:
                    "<b>Plot ID:</b> " +
                    frappe.utils.escape_html(
                        String(frm.doc[PLOT_FIELD] || "")
                    ) +
                    "<br><b>Boundary Points:</b> " +
                    coordinates.length
            });

        });

        console.log("Google land map displayed successfully");

    }, 500);

}

