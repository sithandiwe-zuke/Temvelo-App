// This file has been cleared to remove all routing code.
import { Picker } from "@react-native-picker/picker";
import { Camera } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ReportViolation() {
  const [selectedType, setSelectedType] = useState("");
  const [title, setTitle] = useState("");
  const [severity, setSeverity] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [reporterName, setReporterName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");

  const violationTypes = [
    { id: "illegalDumping", label: "Illegal Dumping" },
    { id: "airPollution", label: "Air Pollution" },
    { id: "waterPollution", label: "Water Pollution" },
    { id: "wastePollution", label: "Waste Pollution" },
    { id: "deforestation", label: "Deforestation" },
    { id: "noisePollution", label: "Noise Pollution" },
    { id: "chemicalSpill", label: "Chemical Spill" },
  ];

  return (
    <ScrollView className="flex-1 bg-white px-4 py-6">
      {/* Header */}
      <Text className="text-xl font-bold text-black mb-4">Report Violation</Text>

      {/* Report Details */}
      <Text className="text-lg font-semibold text-black mb-3">Report Details</Text>

      {/* Type */}
      <Text className="text-base font-medium text-gray-800 mb-2">Type</Text>
      <Text className="text-sm text-gray-500 mb-3">
        What type of environmental violation are you reporting?
      </Text>

      {/* Fix: Replaced 'justify-between' with 'justify-start' and added 'gap-3' for correct spacing */}
      <View className="flex-row flex-wrap justify-start gap-3 mb-3">
        {violationTypes.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => setSelectedType(item.id)}
            // Fix: Replaced 'w-[31%]' with a fixed width class 'w-24' for better visual consistency on different screens
            className={`w-24 h-24 p-2 mb-3 rounded-xl border items-center justify-center text-center
              ${selectedType === item.id ? "bg-green-600 border-green-600" : "bg-gray-100 border-gray-300"}`}
          >
            <Text
              className={`text-center font-semibold text-sm ${
                selectedType === item.id ? "text-white" : "text-gray-700"
              }`}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text className="text-xs text-gray-500 mb-4">
        Don’t know which category to choose?{" "}
        <Text className="text-blue-600">Learn More</Text>
      </Text>

      {/* Title */}
      <Text className="text-base font-medium text-gray-800 mb-1">Title</Text>
      <TextInput
        placeholder="Enter title"
        className="border border-gray-300 rounded-lg px-3 py-2 mb-4"
        value={title}
        onChangeText={setTitle}
      />

      {/* Severity Level - Fix: Picker cannot be styled directly, so we use a container View */}
      <Text className="text-base font-medium text-gray-800 mb-1">Severity Level</Text>
      <View className="border border-gray-300 rounded-lg mb-4">
        <Picker
          selectedValue={severity}
          onValueChange={(value: string) => setSeverity(value)}
        >
          <Picker.Item label="Select case" value="" />
          <Picker.Item label="Low" value="low" />
          <Picker.Item label="Medium" value="medium" />
          <Picker.Item label="High" value="high" />
        </Picker>
      </View>

      {/* Date - Fix: Same as Severity, use a container View */}
      <Text className="text-base font-medium text-gray-800 mb-1">Date</Text>
      <View className="border border-gray-300 rounded-lg mb-4">
        <Picker
          selectedValue={date}
          onValueChange={(value: string) => setDate(value)}
        >
          <Picker.Item label="Select date" value="" />
          <Picker.Item label="Today" value="today" />
          <Picker.Item label="Yesterday" value="yesterday" />
        </Picker>
      </View>

      {/* Description */}
      <Text className="text-base font-medium text-gray-800 mb-1">Description</Text>
      <TextInput
        placeholder="Describe what you observed..."
        multiline
        numberOfLines={4}
        className="border border-gray-300 rounded-lg px-3 py-2 mb-4"
        value={description}
        onChangeText={setDescription}
      />
      <Text className="text-xs text-gray-500 mb-4">
        Be specific about types of waste, size, and any health/safety concerns.
      </Text>

      {/* Evidence */}
      <Text className="text-base font-medium text-gray-800 mb-2">Evidence</Text>
      <TouchableOpacity className="border-2 border-dashed border-gray-400 rounded-xl p-6 items-center mb-4">
        <Camera size={28} color="gray" />
        <Text className="text-gray-500 mt-2">Tap to add evidence</Text>
        <Text className="text-xs text-gray-400">Photos and videos strengthen your report</Text>
      </TouchableOpacity>
      
      {/* Fix: Replaced 'gap-3' with a valid flexbox gap utility on the container */}
      <View className="flex-row gap-3 mb-8">
        <View className="w-20 h-20 bg-gray-200 rounded-xl items-center justify-center">
          <Text className="text-red-500 font-bold">X</Text>
        </View>
        <View className="w-20 h-20 bg-gray-200 rounded-xl items-center justify-center">
          <Text className="text-red-500 font-bold">X</Text>
        </View>
      </View>

      {/* Reporter’s Details */}
      <Text className="text-lg font-semibold text-black mb-3">Reporter’s Details</Text>

      {/* Report Anonymously Switch */}
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-base font-medium text-gray-800">Report Anonymously</Text>
        <Switch
          value={isAnonymous}
          onValueChange={setIsAnonymous}
          trackColor={{ false: "#d1d5db", true: "#22c55e" }}
          thumbColor={isAnonymous ? "#ffffff" : "#f4f4f5"}
        />
      </View>
      <Text className="text-xs text-gray-500 mb-4">
        Anonymous Reports are accepted but may limit follow-up communication.
      </Text>

      {!isAnonymous && (
        <>
          {/* Your Name */}
          <TextInput
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            value={reporterName}
            onChangeText={setReporterName}
          />

          {/* Phone Number */}
          <TextInput
            placeholder="Phone Number"
            keyboardType="phone-pad"
            className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />

          {/* Email */}
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            value={email}
            onChangeText={setEmail}
          />

          <Text className="text-xs text-gray-500 mb-4">
            Contact details are for updates and follow-up questions only.
          </Text>
        </>
      )}

      {/* Submit Button */}
      <TouchableOpacity className="bg-green-600 rounded-full py-4 items-center mb-12">
        <Text className="text-white font-semibold text-lg">Submit Report</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}