import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";


const FormScreen = ({ navigation }) => {
  const [studentId, setStudentId] = useState("");
  const [fullName, setFullName] = useState("");
  const [course, setCourse] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [dateRegistered, setDateRegistered] = useState("");


  const handleSubmit = () => {
    navigation.navigate("Confirmation", {
      studentId,
      fullName,
      course,
      yearLevel,
      dateRegistered,
    });
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Record Form</Text>


      <TextInput
        style={styles.input}
        placeholder="Student ID"
        value={studentId}
        onChangeText={setStudentId}
      />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={styles.input}
        placeholder="Course"
        value={course}
        onChangeText={setCourse}
      />
      <TextInput
        style={styles.input}
        placeholder="Year Level"
        value={yearLevel}
        onChangeText={setYearLevel}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Date Registered (YYYY-MM-DD)"
        value={dateRegistered}
        onChangeText={setDateRegistered}
      />


      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
};


export default FormScreen;


const styles = StyleSheet.create({
  container: { flex: 1, padding: 100, paddingLeft: "20%", paddingRight: "20%", backgroundColor: "#0f2061ff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#fff", textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
  },
});


