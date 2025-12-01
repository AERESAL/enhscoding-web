import { View, Text, TouchableOpacity, Linking } from "react-native";

export default function Navbar() {
  const openExternal = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={{ flexDirection: "row", padding: 16, backgroundColor: "#eee" }}>
      
      <Text style={{ marginHorizontal: 10 }}>Elkhorn North Coding Club</Text>

      <TouchableOpacity onPress={() => openExternal("https://example.com")}>
        <Text style={{ marginHorizontal: 10 }}>Example</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => openExternal("https://google.com")}>
        <Text style={{ marginHorizontal: 10 }}>Google</Text>
      </TouchableOpacity>
    </View>
  );
}
