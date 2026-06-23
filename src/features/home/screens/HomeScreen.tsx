import { useCallback, useState } from "react";
import {
  Alert,
  Button,
  Image,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import NativeMapView from "@/native/map_view/NativeMapView";
import { ScreenContainer } from "@/shared/components/screen-container";
import { scanImage } from "@/native/native_vision_scanner/NativeVisionScanner";
import { Double } from "react-native/Libraries/Types/CodegenTypes";

type VisionBoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type VisionBarcode = {
  payload: string;
  symbology: string;
  confidence: number;
  boundingBox: VisionBoundingBox;
};

type VisionText = {
  text: string;
  confidence: number;
  boundingBox: VisionBoundingBox;
};

export function HomeScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [barcodes, setBarcodes] = useState<VisionBarcode[]>([]);
  const [texts, setTexts] = useState<VisionText[]>([]);
  const [loading, setLoading] = useState(false);

  const handlePickAndScan = useCallback(async () => {
    if (Platform.OS !== "ios") {
      Alert.alert("Chưa hỗ trợ", "NativeVisionScanner hiện chỉ có trên iOS.");
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 1,
        allowsMultipleSelection: false,
      });

      if (result.canceled) {
        return;
      }

      const uri = result.assets[0]?.uri;

      if (!uri) {
        Alert.alert("Lỗi", "Không lấy được URI của ảnh");
        return;
      }

      setImageUri(uri);
      setBarcodes([]);
      setTexts([]);
      setLoading(true);

      const scanResult = await scanImage(uri);

      setBarcodes(scanResult.barcodes);
      setTexts(scanResult.texts);

      if (scanResult.barcodes.length === 0 && scanResult.texts.length === 0) {
        Alert.alert("Kết quả", "Không tìm thấy barcode hoặc text trong ảnh");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Scan lỗi", String(error));
    } finally {
      setLoading(false);
    }
  }, []);

  const latitude = 10.7769;

  const longitude = 106.7009;

  const latitudeDelta = 0.05;

  const longitudeDelta = 0.05;

  const markerTitle = "Ho Chi Minh City";

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Button
          title={loading ? "Đang scan..." : "Upload ảnh và scan bằng Vision"}
          onPress={handlePickAndScan}
          disabled={loading}
        />

        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={{
              width: "100%",
              height: 260,
              borderRadius: 12,
              backgroundColor: "#eee",
            }}
            resizeMode="contain"
          />
        ) : null}

        {barcodes.length > 0 ? (
          <Text style={{ fontSize: 18, fontWeight: "700" }}>Barcodes</Text>
        ) : null}

        {barcodes.map((barcode, index) => (
          <View
            key={`${barcode.payload}-${barcode.symbology}-${index}`}
            style={{
              padding: 12,
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 8,
              gap: 4,
            }}
          >
            <Text>Payload: {barcode.payload}</Text>
            <Text>Type: {barcode.symbology}</Text>
            <Text>Confidence: {barcode.confidence.toFixed(2)}</Text>
          </View>
        ))}

        {texts.length > 0 ? (
          <Text style={{ fontSize: 18, fontWeight: "700" }}>Texts</Text>
        ) : null}

        {texts.map((item, index) => (
          <View
            key={`${item.text}-${index}`}
            style={{
              padding: 12,
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 8,
              gap: 4,
            }}
          >
            <Text selectable>{item.text}</Text>
            <Text>Confidence: {item.confidence.toFixed(2)}</Text>
          </View>
        ))}
        <NativeMapView
          style={{
            width: "100%",

            height: 300,

            borderRadius: 12,

            overflow: "hidden",
          }}
          latitude={latitude}
          longitude={longitude}
          latitudeDelta={latitudeDelta}
          longitudeDelta={longitudeDelta}
          markerTitle={markerTitle}
          showsUserLocation={false}
          onRegionChange={(event) => {
            console.log("Map region:", event.nativeEvent);
          }}
        />
      </ScrollView>
    </ScreenContainer>
  );
}
