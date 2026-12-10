
// components/ItineraryMap.js
import React, { useState, useMemo, useEffect } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  Polyline,
  DirectionsRenderer,
  InfoWindow,
} from "@react-google-maps/api";

// Define coordinates for each location
const locationCoords = {
  Delhi: { lat: 28.7041, lng: 77.1025 },
  Leh: { lat: 34.1526, lng: 77.577 },
  Ulley: { lat: 34.3333, lng: 77.1312 },
};

const ItineraryMap = ({ days }) => {
  // State for the selected day (for hover info), map instance, and driving directions
  const [selectedDay, setSelectedDay] = useState(null);
  const [map, setMap] = useState(null);
  const [directionsMap, setDirectionsMap] = useState({});

  // Process days to determine ending locations and assign correct coordinates
  const processedDays = useMemo(() => {
    return days.map((day) => {
      const parts = day.location.split("/").map((s) => s.trim());
      // If last part is "Departure", take the previous location; otherwise, take the last location
      const endingLocation =
        parts[parts.length - 1] === "Departure"
          ? parts[parts.length - 2]
          : parts[parts.length - 1];
      const markerPosition = locationCoords[endingLocation];
      return { ...day, endingLocation, markerPosition };
    });
  }, [days]);

  // Identify route segments between consecutive days with different locations
  const segments = useMemo(() => {
    const segs = [];
    for (let i = 0; i < processedDays.length - 1; i++) {
      const day1 = processedDays[i];
      const day2 = processedDays[i + 1];
      if (day1.endingLocation !== day2.endingLocation) {
        const type =
          (day1.endingLocation === "Leh" && day2.endingLocation === "Ulley") ||
          (day1.endingLocation === "Ulley" && day2.endingLocation === "Leh")
            ? "driving"
            : "flying";
        segs.push({
          startLocation: day1.endingLocation,
          endLocation: day2.endingLocation,
          startPosition: day1.markerPosition,
          endPosition: day2.markerPosition,
          type,
        });
      }
    }
    return segs;
  }, [processedDays]);

  // Filter driving segments for Directions API requests
  const drivingSegments = useMemo(
    () => segments.filter((seg) => seg.type === "driving"),
    [segments]
  );

  // Fetch driving directions asynchronously
  useEffect(() => {
    const fetchDirections = async () => {
      const directionsService = new google.maps.DirectionsService();
      const promises = drivingSegments.map(async (seg) => {
        const key = `${seg.startLocation}-${seg.endLocation}`;
        const result = await directionsService.route({
          origin: seg.startPosition,
          destination: seg.endPosition,
          travelMode: google.maps.TravelMode.DRIVING,
        });
        return { key, result };
      });
      const directionsResults = await Promise.all(promises);
      const newDirectionsMap = {};
      directionsResults.forEach(({ key, result }) => {
        newDirectionsMap[key] = result;
      });
      setDirectionsMap(newDirectionsMap);
    };
    if (drivingSegments.length > 0) {
      fetchDirections();
    }
  }, [drivingSegments]);

  // Adjust map bounds to fit all markers
  useEffect(() => {
    if (map && processedDays.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      processedDays.forEach((day) => {
        bounds.extend(day.markerPosition);
      });
      map.fitBounds(bounds);
    }
  }, [map, processedDays]);

  return (
    <LoadScript googleMapsApiKey="AIzaSyB8Y0OCEO9HOW_SfT67tRKEHB9LW8APe5w">
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "600px" }}
        onLoad={setMap}
      >
        {/* Render markers for each day */}
        {processedDays.map((day) => (
          <Marker
            key={day.id}
            position={day.markerPosition}
            label={`Day ${day.day}`}
            onMouseOver={() => setSelectedDay(day)}
            onMouseOut={() => setSelectedDay(null)}
          />
        ))}

        {/* Render route segments */}
        {segments.map((segment, index) => {
          if (segment.type === "flying") {
            return (
              <Polyline
                key={index}
                path={[segment.startPosition, segment.endPosition]}
                options={{
                  strokeColor: "#FF0000",
                  strokeOpacity: 0.8,
                  strokeWeight: 2,
                }}
              />
            );
          } else {
            const key = `${segment.startLocation}-${segment.endLocation}`;
            if (directionsMap[key]) {
              return (
                <DirectionsRenderer key={index} directions={directionsMap[key]} />
              );
            }
          }
        })}

        {/* Show info window on hover */}
        {selectedDay && (
          <InfoWindow
            position={selectedDay.markerPosition}
            onCloseClick={() => setSelectedDay(null)}
          >
            <div dangerouslySetInnerHTML={{ __html: selectedDay.day_description }} />
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default ItineraryMap;