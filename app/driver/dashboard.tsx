import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Text, View } from "react-native";
import BusSelector from "../components/BusSelector";

export default function DriverDashboard() {
  const router = useRouter();
  const [selectedBus, setSelectedBus] = useState<string>("");

  const startTracking = () => {
    if (selectedBus) {
      router.push(`/driver/tracking?bus=${selectedBus}`);
    } else {
      alert("Please select a bus first");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Driver Dashboard</Text>
      <BusSelector selectedBus={selectedBus} setSelectedBus={setSelectedBus} />
      <Button title="Start Tracking" onPress={startTracking} />
    </View>
  );
}
