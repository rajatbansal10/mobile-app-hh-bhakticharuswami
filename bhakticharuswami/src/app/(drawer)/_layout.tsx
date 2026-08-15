import { DrawerToggleButton } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout(){
    return (
        <>
        
        
        <Drawer>
            <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: 'Home',
            title: '',
            headerShown: true,

            headerLeft: () => (
              <DrawerToggleButton />
            ),
          }}
        />
            <Drawer.Screen 
                name = "profile"
                options = {{
                    title: "Profile"
                }}
            />
            <Drawer.Screen 
                name = "settings"
                options = {{
                    title: "Settings"
                }}
            />
            
        </Drawer>
        
        </>
    )
}