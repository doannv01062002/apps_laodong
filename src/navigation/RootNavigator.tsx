import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StartupScreen from "../screens/StartupScreen";
import OnboardingScreen1 from "../screens/OnboardingScreen1";
import OnboardingScreen2 from "../screens/OnboardingScreen2";
import OnboardingScreen3 from "../screens/OnboardingScreen3";

import LoginScreen from "../screens/LoginScreen";
import OtpVerificationScreen from "../screens/OtpVerificationScreen";
import RoleSelectionScreen from "../screens/RoleSelectionScreen";
import WorkerHomeScreen from "../screens/WorkerHomeScreen";
import HirerHomeScreen from "../screens/HirerHomeScreen";
import JobDetailScreen from "../screens/JobDetailScreen";
import WalletScreen from "../screens/WalletScreen";
import PostJobStep1Screen from "../screens/PostJobStep1Screen";
import PostJobStep2Screen from "../screens/PostJobStep2Screen";
import PostJobStep3Screen from "../screens/PostJobStep3Screen";
import PostJobStep4Screen from "../screens/PostJobStep4Screen";
import JobManagementScreen from "../screens/JobManagementScreen";
import CandidateListScreen from "../screens/CandidateListScreen";
import ChatListScreen from "../screens/ChatListScreen";
import ChatDetailScreen from "../screens/ChatDetailScreen";
import NotificationCenterScreen from "../screens/NotificationCenterScreen";
import AccountSettingsScreen from "../screens/AccountSettingsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import EditProfileScreen from "../screens/EditProfileScreen";
import WorkScheduleScreen from "../screens/WorkScheduleScreen";
import JobLocationScreen from "../screens/JobLocationScreen";
import CheckInScreen from "../screens/CheckInScreen";
import CheckOutScreen from "../screens/CheckOutScreen";
import AwaitingApprovalScreen from "../screens/AwaitingApprovalScreen";
import WorkerManagementScreen from "../screens/WorkerManagementScreen";
import VerifyPaymentScreen from "../screens/VerifyPaymentScreen";
import EvaluateScreen from "../screens/EvaluateScreen";
import NoInternetScreen from "../screens/NoInternetScreen";
import ReferFriendScreen from "../screens/ReferFriendScreen";
import SystemUpgradeScreen from "../screens/SystemUpgradeScreen";

export type RootStackParamList = {
  Startup: undefined;
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Login: undefined;
  OtpVerification: { phone?: string } | undefined;
  RoleSelection: undefined;
  WorkerHome: undefined;
  HirerHome: undefined;
  JobDetail: { jobId?: string } | undefined;
  Wallet: undefined;
  PostJobStep1: undefined;
  PostJobStep2: undefined;
  PostJobStep3: undefined;
  PostJobStep4: undefined;
  JobManagement: undefined;
  CandidateList: { jobId: string } | undefined;
  ChatList: undefined;
  ChatDetail: { chatId: string } | undefined;
  NotificationCenter: undefined;
  AccountSettings: undefined;
  Profile: undefined;
  EditProfile: undefined;
  WorkSchedule: undefined;
  JobLocation: undefined;
  CheckIn: undefined;
  CheckOut: undefined;
  AwaitingApproval: undefined;
  WorkerManagement: undefined;
  VerifyPayment: undefined;
  Evaluate: undefined;
  NoInternet: undefined;
  ReferFriend: undefined;
  SystemUpgrade: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "default",
        }}
        initialRouteName="Startup"
      >
        <Stack.Screen name="Startup" component={StartupScreen} />
        <Stack.Screen name="Onboarding1" component={OnboardingScreen1} />
        <Stack.Screen name="Onboarding2" component={OnboardingScreen2} />
        <Stack.Screen name="Onboarding3" component={OnboardingScreen3} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen
          name="OtpVerification"
          component={OtpVerificationScreen}
        />
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="WorkerHome" component={WorkerHomeScreen} />
        <Stack.Screen name="HirerHome" component={HirerHomeScreen} />
        <Stack.Screen name="JobDetail" component={JobDetailScreen} />
        <Stack.Screen name="Wallet" component={WalletScreen} />
        <Stack.Screen name="PostJobStep1" component={PostJobStep1Screen} />
        <Stack.Screen name="PostJobStep2" component={PostJobStep2Screen} />
        <Stack.Screen name="PostJobStep3" component={PostJobStep3Screen} />
        <Stack.Screen name="PostJobStep4" component={PostJobStep4Screen} />
        <Stack.Screen name="JobManagement" component={JobManagementScreen} />
        <Stack.Screen name="CandidateList" component={CandidateListScreen} />
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />
        <Stack.Screen
          name="NotificationCenter"
          component={NotificationCenterScreen}
        />
        <Stack.Screen
          name="AccountSettings"
          component={AccountSettingsScreen}
        />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="WorkSchedule" component={WorkScheduleScreen} />
        <Stack.Screen name="JobLocation" component={JobLocationScreen} />
        <Stack.Screen name="CheckIn" component={CheckInScreen} />
        <Stack.Screen name="CheckOut" component={CheckOutScreen} />
        <Stack.Screen
          name="AwaitingApproval"
          component={AwaitingApprovalScreen}
        />
        <Stack.Screen
          name="WorkerManagement"
          component={WorkerManagementScreen}
        />
        <Stack.Screen name="VerifyPayment" component={VerifyPaymentScreen} />
        <Stack.Screen name="Evaluate" component={EvaluateScreen} />
        <Stack.Screen name="NoInternet" component={NoInternetScreen} />
        <Stack.Screen name="ReferFriend" component={ReferFriendScreen} />
        <Stack.Screen name="SystemUpgrade" component={SystemUpgradeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
