import * as Location from "expo-location";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";

export default function Tracking() {
  const { bus } = useLocalSearchParams();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [tracking, setTracking] = useState(false);

  useEffect(() => {
    let subscriber: Location.LocationSubscription;

    const startLocationTracking = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission denied");
        return;
      }

      subscriber = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 5,
        },
        (loc) => {
          setLocation(loc);
          // TODO: Push loc.coords.latitude and loc.coords.longitude to backend / firebase
          console.log(`Bus ${bus} Location:`, loc.coords);
        }
      );
    };

    if (tracking) {
      startLocationTracking();
    }

    return () => {
      subscriber?.remove();
    };
  }, [tracking]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20 }}>Tracking Bus {bus}</Text>
      {location && (
        <Text>
          Latitude: {location.coords.latitude.toFixed(5)}{"\n"}
          Longitude: {location.coords.longitude.toFixed(5)}
        </Text>
      )}
      <Button
        title={tracking ? "Stop Tracking" : "Start Tracking"}
        onPress={() => setTracking(!tracking)}
      />
    </View>
  );
}
