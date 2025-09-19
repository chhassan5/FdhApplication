import React, { useState, useRef } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  PanResponder,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function OcrCorrectionScreen() {
  const [ocrTexts, setOcrTexts] = useState(
    `BUCH INTERNATIONAL HOSPITAL BIH0165485
Patient: MUHAMMAD ZAHID
Age/Sex: 37 Y / Male
Visit Date: 09/08/2024 18:28 PM

VITALS
Pulse Rate/HR: 56 bpm
Oxygen Saturation: 98 %
Blood Pressure: 110/80
Respiratory Rate: -
Temperature: 37.0 °C
Height: 160.6 cm
Weight: 62.0 kg
Body Mass Index: 23 BMI
Blood Glucose: 100 mg/dL
Blood Group: B+   
Allergies: No known allergies`
      .split("\n")
      .map((line, idx) => ({
        text: line,
        x: 20,
        y: 350 + idx * 25,
      }))
  );

  const [selectedImage, setSelectedImage] = useState("Background.png");
  const [addedTexts, setAddedTexts] = useState([]);
  const [newTextVisible, setNewTextVisible] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [textPos, setTextPos] = useState({ x: 50, y: 50 });
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [selectedOcrIndex, setSelectedOcrIndex] = useState(null);

  const [editingIndex, setEditingIndex] = useState(null);
  const [editingOcrIndex, setEditingOcrIndex] = useState(null);

  const dragOffset = useRef({ x: 0, y: 0 }).current;
  const tapTimeout = useRef(null);

  const onAddTextPress = () => {
    setCurrentText("");
    setTextPos({ x: 50, y: 50 });
    setNewTextVisible(true);
    setSelectedIndex(null);
    setSelectedOcrIndex(null);
  };

  const onSaveText = () => {
    if (currentText.trim().length > 0) {
      setAddedTexts([
        ...addedTexts,
        { text: currentText, x: textPos.x, y: textPos.y },
      ]);
    }
    setNewTextVisible(false);
  };

  const onRemoveText = () => {
    if (selectedIndex !== null) {
      const updated = [...addedTexts];
      updated.splice(selectedIndex, 1);
      setAddedTexts(updated);
      setSelectedIndex(null);
    } else if (selectedOcrIndex !== null) {
      const updated = [...ocrTexts];
      updated.splice(selectedOcrIndex, 1);
      setOcrTexts(updated);
      setSelectedOcrIndex(null);
    }
  };

  const handleDoubleTap = (cb) => {
    if (tapTimeout.current) {
      clearTimeout(tapTimeout.current);
      tapTimeout.current = null;
      cb(); // double tap detected
    } else {
      tapTimeout.current = setTimeout(() => {
        tapTimeout.current = null;
      }, 300);
    }
  };

  const createPanResponder = (index) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (_, gesture) => {
        handleDoubleTap(() => {
          setEditingIndex(index);
          setCurrentText(addedTexts[index].text);
        });
        if (selectedIndex === index) {
          setSelectedIndex(null);
        } else {
          dragOffset.x = gesture.x0 - addedTexts[index].x;
          dragOffset.y = gesture.y0 - addedTexts[index].y;
          setSelectedIndex(index);
          setSelectedOcrIndex(null);
        }
      },
      onPanResponderMove: (_, gesture) => {
        if (selectedIndex === index && editingIndex === null) {
          const updated = [...addedTexts];
          updated[index] = {
            ...updated[index],
            x: gesture.moveX - dragOffset.x,
            y: gesture.moveY - dragOffset.y,
          };
          setAddedTexts(updated);
        }
      },
    });

  const createOcrPanResponder = (index) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (_, gesture) => {
        handleDoubleTap(() => {
          setEditingOcrIndex(index);
          setCurrentText(ocrTexts[index].text);
        });
        if (selectedOcrIndex === index) {
          setSelectedOcrIndex(null);
        } else {
          dragOffset.x = gesture.x0 - ocrTexts[index].x;
          dragOffset.y = gesture.y0 - ocrTexts[index].y;
          setSelectedOcrIndex(index);
          setSelectedIndex(null);
        }
      },
      onPanResponderMove: (_, gesture) => {
        if (selectedOcrIndex === index && editingOcrIndex === null) {
          const updated = [...ocrTexts];
          updated[index] = {
            ...updated[index],
            x: gesture.moveX - dragOffset.x,
            y: gesture.moveY - dragOffset.y,
          };
          setOcrTexts(updated);
        }
      },
    });

  const saveEditedText = () => {
    if (editingIndex !== null) {
      const updated = [...addedTexts];
      updated[editingIndex].text = currentText;
      setAddedTexts(updated);
      setEditingIndex(null);
    } else if (editingOcrIndex !== null) {
      const updated = [...ocrTexts];
      updated[editingOcrIndex].text = currentText;
      setOcrTexts(updated);
      setEditingOcrIndex(null);
    }
    setCurrentText("");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Controls */}
      <View style={styles.topControls}>
        <View style={styles.imageSelector}>
          <Picker
            selectedValue={selectedImage}
            style={styles.picker}
            onValueChange={(itemValue) => setSelectedImage(itemValue)}
            mode="dropdown"
          >
            <Picker.Item
              label="Background Image"
              value="Background.png"
              key="Background.png"
            />
          </Picker>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.roundButton, styles.addButton]}
            onPress={onAddTextPress}
          >
            <Text style={styles.buttonSymbol}>＋</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roundButton, styles.removeButton]}
            onPress={onRemoveText}
          >
            <Text style={styles.buttonSymbol}>−</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable Area */}
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.scrollContent}>
          <View style={styles.imageContainer}>
            <Text style={styles.sectionTitle}>Original Image</Text>
            <Image
              source={require("../../Images/Background.png")}
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          {/* OCR texts */}
          {ocrTexts.map((item, index) => {
            const responder = createOcrPanResponder(index);
            const isSelected = index === selectedOcrIndex;
            const isEditing = index === editingOcrIndex;
            return (
              <View
                key={`ocr-${index}`}
                {...responder.panHandlers}
                style={{
                  position: "absolute",
                  left: item.x,
                  top: item.y,
                  backgroundColor: isSelected
                    ? "rgba(0,255,255,0.5)"
                    : "rgba(255,255,255,0.6)",
                  padding: 2,
                  borderWidth: isSelected ? 1 : 0,
                  borderColor: isSelected ? "blue" : "transparent",
                }}
              >
                {isEditing ? (
                  <TextInput
                    style={styles.textInputSmall}
                    value={currentText}
                    onChangeText={setCurrentText}
                    autoFocus
                    onSubmitEditing={saveEditedText}
                    onBlur={saveEditedText}
                  />
                ) : (
                  <Text style={{ color: "black", fontWeight: "bold" }}>
                    {item.text}
                  </Text>
                )}
              </View>
            );
          })}

          {/* Added texts */}
          {addedTexts.map((item, index) => {
            const responder = createPanResponder(index);
            const isSelected = index === selectedIndex;
            const isEditing = index === editingIndex;
            return (
              <View
                key={`added-${index}`}
                {...responder.panHandlers}
                style={{
                  position: "absolute",
                  left: item.x,
                  top: item.y,
                  backgroundColor: isSelected
                    ? "rgba(255,255,0,0.6)"
                    : "rgba(255,255,255,0.6)",
                  padding: 2,
                  borderWidth: isSelected ? 1 : 0,
                  borderColor: isSelected ? "red" : "transparent",
                }}
              >
                {isEditing ? (
                  <TextInput
                    style={styles.textInputSmall}
                    value={currentText}
                    onChangeText={setCurrentText}
                    autoFocus
                    onSubmitEditing={saveEditedText}
                    onBlur={saveEditedText}
                  />
                ) : (
                  <Text style={{ color: "black", fontWeight: "bold" }}>
                    {item.text}
                  </Text>
                )}
              </View>
            );
          })}

          {/* New Text Field */}
          {newTextVisible && (
            <View
              style={[
                styles.newTextField,
                { left: textPos.x, top: textPos.y, position: "absolute" },
              ]}
            >
              <TextInput
                style={styles.textInputSmall}
                placeholder="Enter text"
                placeholderTextColor="#999"
                value={currentText}
                onChangeText={setCurrentText}
                autoFocus
                onSubmitEditing={onSaveText}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const BUTTON_HEIGHT = 40;
const BORDER_RADIUS = 8;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f0f3f7",
  },
  topControls: {
    flexDirection: "row",
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "space-between",
  },
  picker: {
    height: BUTTON_HEIGHT,
    width: "100%",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  addButton: {
    backgroundColor: "#3b7d2d",
  },
  removeButton: {
    backgroundColor: "#d94040",
  },
  buttonSymbol: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  imageContainer: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: BORDER_RADIUS,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
    height: 300,
  },
  sectionTitle: {
    fontWeight: "600",
    marginBottom: 8,
    fontSize: 16,
    color: "#222",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: BORDER_RADIUS,
  },
  newTextField: {
    backgroundColor: "rgba(255,255,255,0.8)",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 4,
    padding: 2,
  },
  textInputSmall: {
    width: 140,
    height: 32,
    padding: 4,
    fontSize: 14,
    color: "black",
    fontWeight: "bold",
    backgroundColor: "white",
    borderRadius: 4,
  },
  scrollContent: {
    flex: 1,
    minHeight: 1200,
  },
});
