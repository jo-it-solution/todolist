import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import CustomButton from "../components/Button";
import CustomText from "../components/Text";
import CustomInputText from "../components/InputText";

const categories = ["personal", "work", "shopping"];

export default function CreateTaskScreen() {
  const [taskName, setTaskName] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [date, setDate] = useState("05 April, Tuesday");
  const [startTime, setStartTime] = useState("09:00 AM");
  const [endTime, setEndTime] = useState("11:00 AM");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    const title = "Task submitted";
    const message = `Task: ${taskName}\nCategory: ${category}\nDate: ${date}\nStart: ${startTime}\nEnd: ${endTime}\nDescription: ${description}`;
    Alert.alert(title, message, [
      { text: "Cancel", style: "cancel" },
      {
        text: "OK",
        onPress: () => {
          setTaskName("");
          setCategory(categories[0]);
          setDate("05 April, Tuesday");
          setStartTime("09:00 AM");
          setEndTime("11:00 AM");
          setDescription("");
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <CustomText style={styles.label}>Task Name</CustomText>
      <CustomInputText
        value={taskName}
        onChangeText={setTaskName}
        placeholder="Task Name"
        style={styles.input}
      />
      <CustomText style={styles.label}>Category</CustomText>
      <View style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryBtn,
              category === cat && styles.categoryBtnActive,
            ]}
            onPress={() => setCategory(cat)}
          >
            <CustomText
              style={[
                styles.categoryText,
                category === cat && styles.categoryTextActive,
              ]}
            >
              {cat}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>
      <CustomText style={styles.label}>Date & Time</CustomText>
      <CustomInputText
        value={date}
        onChangeText={setDate}
        style={styles.input}
      />
      <View style={styles.timeRow}>
        <View style={{ flex: 1 }}>
          <CustomText style={styles.label}>Start time</CustomText>
          <CustomInputText
            value={startTime}
            onChangeText={setStartTime}
            style={styles.input}
          />
        </View>
        <View style={{ width: 16 }} />
        <View style={{ flex: 1 }}>
          <CustomText style={styles.label}>End time</CustomText>
          <CustomInputText
            value={endTime}
            onChangeText={setEndTime}
            style={styles.input}
          />
        </View>
      </View>
      <CustomText style={styles.label}>Description</CustomText>
      <CustomInputText
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        style={[styles.input, { height: 80 }]}
        multiline
      />
      <CustomButton
        title="Create Task"
        onPress={handleSubmit}
        style={styles.createBtn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#f7faff",
  },

  label: {
    fontSize: 15,
    color: "#333",
    marginBottom: 6,
    marginTop: 16,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e3e6ee",
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  categoryRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  categoryBtn: {
    backgroundColor: "#e3e6ee",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginRight: 10,
  },
  categoryBtnActive: {
    backgroundColor: "#2563eb",
  },
  categoryText: {
    color: "#333",
    fontWeight: "500",
  },
  categoryTextActive: {
    color: "#fff",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "left",
    marginBottom: 8,
  },
  createBtn: {
    marginTop: 32,
    backgroundColor: "#2563eb",
    borderRadius: 10,
    paddingVertical: 14,
  },
});
