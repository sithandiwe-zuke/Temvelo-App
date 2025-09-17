import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
// If using nativewind, no other imports are needed for styling.
// If using tailwind-rn, you would import { tailwind } from 'tailwind-rn' and use it as `tw('...')`.

const ReportScreen = ({ status = 'submitted' }) => {
  // Determine status-specific styling based on the 'status' prop
  const isSubmitted = status === 'submitted';
  const statusBgColor = isSubmitted ? 'bg-statusSubmitted' : 'bg-statusReview';

  const statusText = isSubmitted ? 'Submitted' : 'Received & Under Review';
  const statusDescription = isSubmitted
    ? 'Report successfully submitted to EEA'
    : 'Thank you for reporting, we are reviewing it';
  
  // Conditionally render the status history based on the report's status
  const submittedHistory = (
    <View className="flex-row items-start mb-4">
      <View className="w-4 h-4 rounded-full bg-success mt-1 mr-3"></View>
      <View className="flex-1">
        <Text className="text-sm text-gray-600">June 25, 2025, 09:15</Text>
        <Text className="text-base font-semibold text-success">Report Submitted</Text>
        <Text className="text-sm text-gray-700">Report successfully submitted to EEA</Text>
      </View>
    </View>
  );

  const reviewHistory = (
    <View className="flex-row items-start mb-4">
      <View className="w-4 h-4 rounded-full bg-info mt-1 mr-3"></View>
      <View className="flex-1">
        <Text className="text-sm text-gray-600">June 25, 2025, 09:16</Text>
        <Text className="text-base font-semibold text-info">Recieved & Under Review</Text>
        <Text className="text-sm text-gray-700">Thank you for reporting, we are reviewing it</Text>
      </View>
    </View>
  );
 
  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center p-4 bg-white border-b border-gray-200">
        <TouchableOpacity className="mr-4">
          <Text className="text-2xl text-gray-700">{'<'}</Text>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-800">Report</Text>
        <TouchableOpacity className="ml-auto w-10 h-10 rounded-full bg-statusSubmitted"></TouchableOpacity>
      </View>

      {/* Report Summary Section */}
      <View className={`p-4 ${statusBgColor} h-28 flex-col justify-center`}>
        <Text className="text-xl font-bold text-white">Illegal Dumping at Sidwashini</Text>
        <Text className="text-sm text-white mt-1">Report ID: GC202S-0001</Text>
        <View className="flex-row items-center mt-2">
          <View className={`px-3 py-1 rounded-full ${isSubmitted ? 'bg-white' : 'bg-transparent border border-white'}`}>
            <Text className={`text-xs font-semibold ${isSubmitted ? 'text-statusSubmitted' : 'text-white'}`}>
              {statusText}
            </Text>
          </View>
          <Text className="text-xs text-white ml-2">{statusDescription}</Text>
        </View>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* Report Details */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-success mb-2">Report Details</Text>
          <Text className="text-base text-gray-800 mb-1">Type: <Text className="font-semibold">Illegal Dumping</Text></Text>
          <Text className="text-base text-gray-800 mb-1">Threat Level: <Text className="font-semibold">High</Text></Text>
          <Text className="text-base text-gray-800 mb-1">Reported: <Text className="font-semibold">John Doe</Text></Text>
          <Text className="text-base text-gray-800 mb-1">Submitted: <Text className="font-semibold">June 25, 2025</Text></Text>
        </View>

        {/* Description */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-success mb-2">Description</Text>
          <Text className="text-base text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </Text>
        </View>

        {/* Location */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-success mb-2">Location</Text>
          <Text className="text-base text-gray-700 mb-2">Latest issues reported by Community</Text>
          <View className="h-24 bg-gray-100 rounded-md border border-gray-300"></View>
        </View>

        {/* Evidence */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-success mb-2">Evidence</Text>
          <View className="flex-row flex-wrap -m-1">
            <View className="w-1/3 p-1">
              <View className="aspect-square bg-gray-200 rounded-md"></View>
            </View>
            <View className="w-1/3 p-1">
              <View className="aspect-square bg-gray-200 rounded-md"></View>
            </View>
            <View className="w-1/3 p-1">
              <View className="aspect-square bg-gray-200 rounded-md"></View>
            </View>
            <View className="w-1/3 p-1">
              <View className="aspect-square bg-gray-200 rounded-md"></View>
            </View>
            <View className="w-1/3 p-1">
              <View className="aspect-square bg-gray-200 rounded-md"></View>
            </View>
          </View>
        </View>

        {/* Status History */}
        <View className="mb-20">
          <Text className="text-lg font-bold text-success mb-4">Status History</Text>
          {submittedHistory}
          {!isSubmitted && reviewHistory}
        </View>
      </ScrollView>

      {/* Bottom Navigation / Action Buttons */}
      <View className="flex-row justify-around p-4 bg-white border-t border-gray-200">
        <TouchableOpacity className="flex-1 mx-2 py-3 rounded-full bg-info">
          <Text className="text-white text-center font-semibold text-lg">Action 1</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 mx-2 py-3 rounded-full bg-success">
          <Text className="text-white text-center font-semibold text-lg">Action 2</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ReportScreen;