import { Picker as RNPicker } from "@react-native-picker/picker";
import { View } from "react-native";

interface BusSelectorProps {
  selectedBus: string;
  setSelectedBus: (bus: string) => void;
}

export default function BusSelector({ selectedBus, setSelectedBus }: BusSelectorProps) {
  return (
    <View style={{ marginBottom: 20 }}>
      <RNPicker
        selectedValue={selectedBus}
        onValueChange={(itemValue) => setSelectedBus(itemValue)}
      >
        <RNPicker.Item label="Select a Bus" value={null} />
        <RNPicker.Item label="Bus 101" value="101" />
        <RNPicker.Item label="Bus 102" value="102" />
        <RNPicker.Item label="Bus 103" value="103" />
      </RNPicker>
    </View>
  );
}
