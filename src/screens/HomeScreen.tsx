import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Vibration // Импортируем Vibration API
} from 'react-native';
import {useDispatch, useSelector} from "react-redux";
import {toggleSound, toggleVibration} from "../redux/slices/settingsSlice";

const HomeScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const isVibrationEnabled = useSelector(state => state.settings.isVibrationEnabled); // Получаем состояние вибрации

  // Функция для условной вибрации
  const handlePressWithVibration = (action) => {
    if (isVibrationEnabled) {
      Vibration.vibrate(50); // Вибрируем 50 миллисекунд
    }
    action(); // Выполняем исходное действие
  };

  return (
      <SafeAreaView style={styles.safeArea}>
        {/* Top Icons */}
        <View style={styles.topIconsContainer}>
          <TouchableOpacity
              style={styles.iconButton}
              onPress={() => handlePressWithVibration(() => dispatch(toggleVibration()))}
          >
            {/* Replace with your actual vibrate/haptics icon */}
            <Image
                source={require('../assets/img/Frame113.png')} // Example path: adjust as needed
                style={styles.icon}
                resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity
              style={styles.iconButton}
              onPress={() => handlePressWithVibration(() => dispatch(toggleSound()))}
          >
            {/* Replace with your actual speaker/sound icon */}
            <Image
                source={require('../assets/img/Frame114.png')} // Example path: adjust as needed
                style={styles.icon}
                resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Character and Logo Section */}
        <Image
            source={require('../assets/img/baad3f788e1f99716372b3e96905c1a7233f50ca.png')} // Your fish image
            style={styles.fishImage}
            resizeMode="contain"
        />

        {/* Call to Action */}
        <View style={styles.bottomSection}>
          <Text style={styles.callToActionTitle}>Create the decision</Text>
          <Text style={styles.callToActionSubtitle}>Tap button below</Text>

          <TouchableOpacity
              style={styles.createButton}
              onPress={() => handlePressWithVibration(() => navigation.navigate('CreateDecision'))}
          >
            <Text style={styles.createButtonText}>Create</Text>
          </TouchableOpacity>

          <TouchableOpacity
              onPress={() => handlePressWithVibration(() => navigation.navigate('PresetsScreen'))}
          >
            <Text style={styles.presetsText}>Or try <Text style={styles.presetsLink}>presets</Text></Text>
          </TouchableOpacity>
        </View>
        <View style={{marginBottom: 100}}/>
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    backgroundColor: '#4a90e2',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between', // Distribute content vertically
    paddingVertical: 20,
  },
  topIconsContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between', // Aligns icons to the right
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 20, // Add some space below icons
  },
  iconButton: {
    // backgroundColor: '#95b8d2', // A lighter blue for the icon background
    // borderRadius: 15,

    padding: 10,
    marginLeft: 10, // Space between icons
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  icon: {
    // width: 70,
    // height: 70,
    // tintColor: '#fff', // White color for the icons
  },
  middleSection: {
    alignItems: 'center',
    flex: 1, // Allows this section to grow and push other sections apart
    justifyContent: 'center', // Centers content vertically within this section
    position: 'relative', // Needed for absolute positioning of fish
  },
  fishImage: {
    width: 250, // Smaller fish to fit with fisherman
    height: 250,
    // position: 'absolute',
    // top: -50, // Adjust as needed to overlap fisherman
    left: '20%', // Adjust to position relative to middleSection
    transform: [{ translateX: -75 }], // Center fish based on its own width
    zIndex: 2, // Ensure fish is above fisherman
  },
  fishermanImage: {
    width: 200,
    height: 250,
    marginTop: 50, // Adjust to position relative to fish
    zIndex: 1, // Fisherman below fish
  },
  logoContainer: {
    backgroundColor: '#3b5998', // Blue shade for the logo background
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 15,
    marginTop: -70, // Overlap with fisherman image
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
    zIndex: 1, // Ensure logo is above fisherman
  },
  logoTextThe: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  logoTextFish: {
    fontSize: 48,
    fontWeight: '900',
    color: '#F9E3A1',
  },
  logoTextKnows: {
    fontSize: 36,
    fontWeight: '900',
    color: '#F9E3A1',
  },
  bottomSection: {
    alignItems: 'center',
    width: '100%',
    marginTop: 20, // Add some space above this section
  },
  callToActionTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#F9E3A1',
    marginBottom: 5,
  },
  callToActionSubtitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#F9E3A1',
    marginBottom: 20,
  },
  createButton: {
    backgroundColor: '#ffa500', // Orange color for the button
    borderRadius: 30,
    paddingVertical: 15,
    paddingHorizontal: 80,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  createButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  presetsText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#F9E3A1',
  },
  presetsLink: {
    textDecorationLine: 'underline',
  },
});

export default HomeScreen;
