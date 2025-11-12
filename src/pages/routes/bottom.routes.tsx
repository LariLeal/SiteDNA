import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Inicio from "../inicio";
import User from "../user";
import CustomTabBar from "../../components/CustomTabBar";
import { MissignProvider } from "../../context/authContext_desa";

const Tab = createBottomTabNavigator();

export default function BottomRoutes() {
  return (
    <MissignProvider>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
        }}
        tabBar={props => <CustomTabBar {...props} />}
        initialRouteName="Inicio" // aba inicial
      >
        <Tab.Screen 
          name="Inicio"          // <- trocado aqui
          component={Inicio}       
        />
        <Tab.Screen
          name="User"
          component={User}
        />
      </Tab.Navigator>
    </MissignProvider>
  );
}
