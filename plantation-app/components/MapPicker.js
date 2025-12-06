import React, { useEffect, useState } from "react";
import MapView, { Marker } from "react-native-maps";
import { View, ActivityIndicator, StyleSheet } from "react-native";

export default function MapPicker({ onLocationSelect, initialLocation }) {
  const [region, setRegion] = useState(null);
  const [marker, setMarker] = useState(initialLocation);

  useEffect(() => {
    if (initialLocation) {
      setRegion({
        latitude: initialLocation.latitude,
        longitude: initialLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    } else {
      // Local padrão (Recife)
      setRegion({
        latitude: -8.05,
        longitude: -34.9,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  }, []);

  if (!region) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={region}
        onPress={(e) => {
          const coord = e.nativeEvent.coordinate;
          setMarker(coord);
          onLocationSelect(coord); // devolve a latitude/longitude para o formulário
        }}
      >
        {marker && <Marker coordinate={marker} />}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
