import React, { useState, useEffect } from 'react';
import { View, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

const MapScreen = ({ route }) => {
  const { locationName } = route.params || {};

  const [region, setRegion] = useState({
    latitude: 65.0137,
    longitude: 25.4720,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  useEffect(() => {
    if (locationName) {
      (async () => {
        try {
          let geoResults = await Location.geocodeAsync(locationName);

          if (geoResults.length > 0) {
            const { latitude, longitude } = geoResults[0];

            setRegion({
              latitude,
              longitude,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            });

          } else {
            Alert.alert("Location Not Found");
          }

        } catch (error) {
          console.error(error);
        }
      })();
    }
  }, [locationName]);

  return (
    <View style={{ flex: 1 }}>
      <MapView style={{ flex: 1 }} region={region}>
        <Marker
          coordinate={{
            latitude: region.latitude,
            longitude: region.longitude
          }}
          title={locationName}
        />
      </MapView>
    </View>
  );
};

export default MapScreen;