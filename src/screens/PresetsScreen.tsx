// src/screens/PresetsScreen.js
import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Image,
    Alert,
    ImageBackground,
    Vibration, Share // Import Vibration API
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import {deletePreset} from "../redux/slices/presetsSlice";

const PresetsScreen = () => {
    const navigation = useNavigation();
    const presets = useSelector(state => state.presets); // Get presets from Redux store
    const isVibrationEnabled = useSelector(state => state.settings.isVibrationEnabled); // Get vibration setting
    const dispatch = useDispatch();

    // Function to handle vibration conditionally
    const handlePressWithVibration = (action) => {
        if (isVibrationEnabled) {
            Vibration.vibrate(50); // Vibrate for 50 milliseconds
        }
        action(); // Execute the original action
    };

    const handleDelete = (id) => {
        handlePressWithVibration(() => { // Wrap action with vibration
            Alert.alert(
                "Delete Preset",
                "Are you sure you want to delete this preset?",
                [
                    {
                        text: "Cancel",
                        style: "cancel"
                    },
                    {
                        text: "Delete",
                        onPress: () => dispatch(deletePreset(id)),
                        style: "destructive"
                    }
                ]
            );
        });
    };

    const handleSpinPreset = (preset) => {
        handlePressWithVibration(() => { // Wrap action with vibration
            navigation.navigate('SpinWheel', {
                decisionTitle: preset.title,
                options: preset.options
            });
        });
    };

    const handleEditPreset = (preset) => {
        handlePressWithVibration(() => { // Wrap action with vibration
            navigation.navigate('CreatePresetScreen', { // Changed to 'CreatePreset' as per App.js route name
                presetId: preset.id,
                presetTitle: preset.title,
                presetOptions: preset.options
            });
        });
    };

    const handleSharePreset = async (preset) => {
        handlePressWithVibration(async () => {
            try {
                const result = await Share.share({
                    title: `Preset: ${preset.title}`,
                    message: `Check out this preset "${preset.title}" with options:\n\n${preset.options.join(', ')}`,
                });

                // Optional: handle result if needed
                if (result.action === Share.sharedAction) {
                    if (result.activityType) {
                        // shared with activity type of result.activityType
                        console.log("Shared with activity type:", result.activityType);
                    } else {
                        // shared
                        console.log("Preset shared");
                    }
                } else if (result.action === Share.dismissedAction) {
                    // dismissed
                    console.log("Share dismissed");
                }
            } catch (error) {
                console.error("Error sharing preset:", error.message);
                Alert.alert("Error", "Failed to share preset. Please try again.");
            }
        });
    };


    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => handlePressWithVibration(() => navigation.goBack())} style={styles.backButton}>
                    <Image
                        source={require('../assets/img/Vector6.png')} // Your back arrow icon
                        style={styles.backIcon}
                    />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Presets</Text>
                <TouchableOpacity onPress={() => handlePressWithVibration(() => navigation.navigate('CreatePresetScreen'))} style={styles.addButton}> {/* Changed to 'CreatePreset' */}
                    <Image
                        source={require('../assets/img/Frame66.png')} // A plus icon for "create new preset"
                        style={styles.addIcon}
                    />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {presets.length === 0 ? (
                    <Text style={styles.noPresetsText}>No presets found. Create one!</Text>
                ) : (
                    presets.map((preset, index) => (
                        <View key={preset.id} style={styles.presetCard}>
                            <TouchableOpacity style={styles.deletePresetButton} onPress={() => handleDelete(preset.id)}>
                                <Image
                                    source={require('../assets/img/Frame64.png')} // Replace with your delete icon
                                    style={styles.deletePresetIcon}
                                />
                            </TouchableOpacity>
                            <Text style={styles.presetTitle}>Decision Maker:</Text>
                            <View style={styles.presetOptionsContainer}>
                                {preset.options.map((option, optIndex) => (
                                    <Text key={optIndex} style={styles.presetOptionText}>{option}</Text>
                                ))}
                            </View>

                            {/* Conditional rendering for "Spin" button vs. icons based on screenshot */}
                            {/* Uncommented the spin button logic */}
                            <TouchableOpacity style={styles.spinButton} onPress={() => handleSpinPreset(preset)}>
                                <Text style={styles.spinButtonText}>Spin</Text>
                            </TouchableOpacity>

                            <View style={styles.presetActionsRow}>
                                {/* Uncomment this if you have an edit button */}
                                {/*<TouchableOpacity style={styles.editButton} onPress={() => handleEditPreset(preset)}>*/}
                                {/*    <Image*/}
                                {/*        source={require('../assets/img/iconamoon_edit-fill.png')} // Replace with your edit icon*/}
                                {/*        style={styles.actionIcon}*/}
                                {/*    />*/}
                                {/*    <Text style={styles.actionText}>Edit</Text>*/}
                                {/*</TouchableOpacity>*/}
                                <TouchableOpacity style={styles.shareButton} onPress={() => handleSharePreset(preset)}>
                                    <Image
                                        source={require('../assets/img/majesticons_share.png')} // Replace with your share icon
                                        style={styles.actionIcon}
                                    />
                                    <Text style={styles.actionText}>Share</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))
                )}
            </ScrollView>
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
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 10,
        paddingTop: 10,
        marginBottom: 20,
    },
    backButton: {
        padding: 10,
    },
    backIcon: {
        width: 24,
        height: 24,
        tintColor: '#fff',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#F9E3A1',
    },
    addButton: {
        padding: 10,
    },
    addIcon: {
        width: 24,
        height: 24,
        // tintColor: '#fff', // Or green, depending on your icon
    },
    scrollContent: {
        flexGrow: 1,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 30, // Space at the bottom
    },
    noPresetsText: {
        fontSize: 18,
        color: '#fff',
        marginTop: 50,
    },
    presetCard: {
        backgroundColor: '#072B58', // Card background color
        borderRadius: 15,
        width: '100%',
        padding: 20,
        marginBottom: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 8,
        position: 'relative', // For absolute positioning of delete button
    },
    deletePresetButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        padding: 5,
        zIndex: 1,
    },
    deletePresetIcon: {
        width: 20,
        height: 20,
        // tintColor: 'red',
    },
    presetTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#F9E3A1',
        marginBottom: 10,
    },
    presetOptionsContainer: {
        width: '100%',
        marginBottom: 20,
    },
    presetOptionText: {
        fontSize: 16,
        fontWeight: '900',
        color: '#F9E3A1',
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        paddingVertical: 8,
        paddingHorizontal: 5,
    },
    spinButton: {
        backgroundColor: '#ffa500', // Orange button
        borderRadius: 30,
        paddingVertical: 15,
        width: '80%',
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 10,
    },
    spinButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    iconRowBackground: {
        width: '90%', // Adjust width to fit within card
        height: 60, // Adjust height as needed
        justifyContent: 'space-around',
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: 20,
        borderRadius: 15, // Match card's border radius
        overflow: 'hidden', // Clip content outside borderRadius
    },
    iconRowBackgroundImage: {
        resizeMode: 'stretch', // Or 'cover'
        borderRadius: 15,
    },
    smallIconButton: {
        padding: 8,
    },
    smallIcon: {
        width: 30,
        height: 30,
        tintColor: '#fff', // Or specific color for icons on card
    },
    presetActionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    editButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff', // White button
        borderRadius: 30,
        paddingVertical: 10,
        paddingHorizontal: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 4,
    },
    shareButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#28a745', // Green share button
        borderRadius: 30,
        paddingVertical: 10,
        paddingHorizontal: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 4,
    },
    actionIcon: {
        width: 20,
        height: 20,
        marginRight: 8,
        tintColor: '#333', // Default for edit
    },
    actionText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default PresetsScreen;
