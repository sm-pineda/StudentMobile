import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";


const ConfirmationScreen = ({ route, navigation }) => {
  const { studentId, fullName, course, yearLevel, dateRegistered } = route.params;


  return (
    <View style={styles.container}>
      <Text style={styles.header}>Confirmation</Text>
      <Text style={styles.title}>Student ID:  {studentId}</Text>
      <Text style={styles.title}>Full Name:  {fullName}</Text>
      <Text style={styles.title}>Course:  {course}</Text>
      <Text style={styles.title}>Year Level:  {yearLevel}</Text>
      <Text style={styles.title}>Date Registered:  {dateRegistered}</Text>


      <View style={styles.buttonContainer}>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
};


export default ConfirmationScreen;


const styles = StyleSheet.create({
  container: { flex: 1, padding: 100, paddingLeft: "20%", paddingRight: "20%", backgroundColor: "#0f2061ff" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#fff", textAlign: "center" },
  title: { fontSize: 18, marginBottom: 10, color: "#fff", borderWidth: 1, borderColor: "#ccc", padding: 10 },
  buttonContainer: { marginTop: 10 },
});


