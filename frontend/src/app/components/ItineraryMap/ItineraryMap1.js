"use client";

import { useCallback, useState, useMemo } from "react";
import {
  GoogleMap,
  Marker,
  Polyline,
  InfoWindow,
  useLoadScript,
} from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "500px",
};

const defaultCenter = { lat: 22.973423, lng: 78.656891 };

const mapOptions = {
  zoom: 5,
  mapTypeId: "terrain",
  styles: [
    {
      featureType: "all",
      elementType: "labels.text.fill",
      stylers: [{ color: "#ce730f" }],
    },
    {
      featureType: "landscape",
      elementType: "all",
      stylers: [{ saturation: -100 }, { lightness: 65 }, { visibility: "on" }],
    },
  ],
};

const ItineraryMap1 = ({ locations }) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyB8Y0OCEO9HOW_SfT67tRKEHB9LW8APe5w",
  });
  const [map, setMap] = useState(null);
  const [activeMarker, setActiveMarker] = useState(null);

  // Group itinerary days by unique coordinate pair.
  // Each group aggregates the day numbers and location names.
  const groupedMarkers = useMemo(() => {
    const groups = {};
    locations.forEach((loc) => {
      const key = `${loc.latitude}_${loc.longitude}`;
      if (!groups[key]) {
        groups[key] = {
          latitude: loc.latitude,
          longitude: loc.longitude,
          days: [],
          locationNames: new Set(),
        };
      }
      groups[key].days.push(loc.day);
      groups[key].locationNames.add(loc.location);
    });
    // Convert sets to a string and sort the days array.
    return Object.values(groups).map((group) => ({
      ...group,
      days: group.days.sort((a, b) => a - b),
      locationName: Array.from(group.locationNames).join(" / "),
    }));
  }, [locations]);

  const onLoad = useCallback((mapInstance) => {
    setMap(mapInstance);
    mapInstance.setZoom(5);
  }, []);

  const handleMarkerClick = (group) => {
    setActiveMarker(group);
    if (map) {
      map.panTo({ lat: group.latitude, lng: group.longitude });
      map.setZoom(8); // Zoom in on the selected marker.
    }
  };

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading Maps...</div>;

  // Use the first itinerary location to center the map, if available.
  const center =
    locations && locations.length
      ? { lat: locations[0].latitude, lng: locations[0].longitude }
      : defaultCenter;

  // Create a polyline that connects all the itinerary points (in order).
  const polylinePath = locations.map((loc) => ({
    lat: loc.latitude,
    lng: loc.longitude,
  }));

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      options={mapOptions}
      onLoad={onLoad}
    >
      {groupedMarkers.map((group, index) => (
        <Marker
          key={index}
          position={{ lat: group.latitude, lng: group.longitude }}
          icon={{
            url: "http://maps.google.com/mapfiles/ms/icons/orange-dot.png",
          }}
          onClick={() => handleMarkerClick(group)}
        />
      ))}

      {activeMarker && (
        <InfoWindow
          position={{ lat: activeMarker.latitude, lng: activeMarker.longitude }}
          onCloseClick={() => {
            setActiveMarker(null);
            if (map) map.setZoom(5);
          }}
        >
          <div
            style={{
              padding: "10px",
              borderRadius: "8px",
              minWidth: "200px",
              background: "#fff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                color: "#555",
                whiteSpace: "pre-wrap",
              }}
            >
              Day {activeMarker.days.join(", ")}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "16px",
                color: "#333",
                fontWeight: "bold",
              }}
            >
              {activeMarker.locationName}
            </p>
          </div>
        </InfoWindow>
      )}

      <Polyline
        path={polylinePath}
        options={{
          strokeColor: "#000000",
          strokeOpacity: 0.5,
          strokeWeight: 2,
        }}
      />
    </GoogleMap>
  );
};

export default ItineraryMap1;
