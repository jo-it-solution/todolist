import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import CustomButton from "../components/Button";
import CustomCard from "../components/Card";
import CustomInputText from "../components/InputText";
import CustomText from "../components/Text";

import {
  ArrowRight01Icon,
  Notification01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";

import { useFocusEffect } from "expo-router";

let taskStore = [
  {
    id: "1",
    title: "UI Design",
    time: "09:00 AM - 11:00 AM",
    category: "personal",
    description: "Designing UI for the new app.",
  },
  {
    id: "2",
    title: "Web Development",
    time: "11:30 AM - 12:30 PM",
    category: "work",
    description: "Developing the company website.",
  },
  {
    id: "3",
    title: "Office Meeting",
    time: "02:00 PM - 03:00 PM",
    category: "work",
    description: "Monthly team meeting.",
  },
  {
    id: "4",
    title: "Shopping",
    time: "03:30 PM - 05:00 PM",
    category: "shopping",
    description: "Buy groceries and supplies.",
  },
];

function Index() {
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Personal", "Work", "Shopping"];

  useEffect(() => {
    setTasks([...taskStore]);
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      setTasks([...taskStore]);
    }, [])
  );

  const filteredTasks =
    selectedCategory === "All"
      ? tasks
      : tasks.filter(
          (t) => t.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.topRow}>
          <View style={styles.iconCircle}>
            <HugeiconsIcon
              icon={Notification01Icon}
              size={22}
              color="#2563eb"
              strokeWidth={1.5}
            />
          </View>
        </View>

        <CustomText style={styles.greeting} variant="h1">
          Hello, Abebe
        </CustomText>

        <View style={styles.searchBar}>
          <HugeiconsIcon
            icon={Search01Icon}
            size={20}
            color="#b0b0b0"
            style={{ marginRight: 8 }}
          />
          <CustomInputText
            placeholder="Search task"
            value={search}
            onChangeText={setSearch}
            style={styles.searchText}
          />
        </View>
      </View>

      <View style={styles.progrescard2}>
        <View style={styles.taskHeaderRow}>
          <CustomText style={styles.taskHeader} variant="h2">
            All Activity
          </CustomText>
          <CustomButton
            title="See More"
            onPress={() => {}}
            style={{
              backgroundColor: "transparent",
              paddingVertical: 0,
              paddingHorizontal: 0,
              marginVertical: 0,
            }}
            textStyle={styles.seeAll}
          />
        </View>
        <View style={styles.filterBar}>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  selectedCategory === item && styles.filterChipSelected,
                ]}
                onPress={() => setSelectedCategory(item)}
                activeOpacity={0.7}
              >
                <CustomText
                  style={[
                    styles.filterChipText,
                    selectedCategory === item && styles.filterChipTextSelected,
                  ]}
                >
                  {item}
                </CustomText>
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
          />
        </View>

        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity activeOpacity={0.7} style={{ marginBottom: 12 }}>
              <CustomCard style={styles.taskCard}>
                <View style={{ flexDirection: "column", flex: 1 }}>
                  <View style={styles.taskTitleRow}>
                    <CustomText style={styles.taskTitle}>
                      {item.title}
                    </CustomText>
                    <CustomText style={styles.taskCategory}>
                      {item.category}
                    </CustomText>
                  </View>
                  <CustomText style={styles.taskTime}>{item.time}</CustomText>

                  <CustomText
                    style={{ color: "#888", fontSize: 13, marginTop: 2 }}
                  >
                    {item.description}
                  </CustomText>
                </View>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={22}
                  color="#2563eb"
                  strokeWidth={1.5}
                  style={{ marginLeft: 8 }}
                />
              </CustomCard>
            </TouchableOpacity>
          )}
          scrollEnabled={true}
          style={styles.taskList}
          ListFooterComponent={<View style={{ height: 12 }} />}
        />
      </View>
      <CustomButton
        title="+"
        onPress={() => router.push("/create-task")}
        style={styles.fab}
        textStyle={styles.fabPlus}
      />
    </View>
  );
}

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7faff",
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  topSection: {
    backgroundColor: "#2563eb",
    paddingTop: 20,
    paddingBottom: 32,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",

    marginBottom: 18,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },

  greeting: {
    marginBottom: 18,
    textAlign: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#e5e7eb",
    paddingHorizontal: 18,
    height: 48,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
    gap: 10,
    marginTop: -10,
    marginBottom: 20,
  },
  searchText: {
    color: "#6b7280",
    fontSize: 16,
    flex: 1,
    paddingVertical: 0,
    paddingLeft: 0,
  },
  progrescard2: {
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    marginTop: -40,
    backgroundColor: "#f7faff",
    paddingTop: 24,
  },
  taskHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  taskHeader: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
  },
  seeAll: {
    color: "#2563eb",
    fontWeight: "500",
    fontSize: 14,
  },
  filterBar: {
    flexDirection: "row",
    marginBottom: 8,
    marginTop: 2,
  },
  filterChip: {
    backgroundColor: "#f5f5f5ff",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginRight: 10,
    marginBottom: 2,
  },
  filterChipSelected: {
    backgroundColor: "#2563eb",
  },
  filterChipText: {
    color: "#2563eb",
    fontSize: 15,
    fontWeight: "500",
  },
  filterChipTextSelected: {
    color: "#fff",
    fontWeight: "700",
  },
  taskList: {
    flex: 1,
    minHeight: 400,
    maxHeight: 750,
  },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 24,
    paddingHorizontal: 16,
    marginHorizontal: 24,
    backgroundColor: "#fff",
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    minHeight: 90,
  },
  taskTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 60,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },
  taskCategory: {
    color: "#2563eb",
    fontSize: 13,
    marginLeft: 10,
    fontWeight: "500",
    marginTop: 2,
  },
  taskTime: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
  fab: {
    position: "absolute",
    right: 32,
    bottom: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2563eb",
    shadowColor: "#2563eb",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  fabPlus: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "bold",
    marginTop: -12,
    marginLeft: -3,
  },
});
