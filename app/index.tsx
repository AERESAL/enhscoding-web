import { Text, ScrollView } from "react-native";

export default function Home() {
  return (  
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 32, marginBottom: 16 }}>Welcome to My Website</Text>
      <Text style={{ fontSize: 18, marginBottom: 16 }}>
        This is the home page. You can add any components here, like cards, previews, etc.
      </Text>
      {/* Example components could go here */}
    </ScrollView>
  );
}




