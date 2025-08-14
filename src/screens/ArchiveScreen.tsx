// src/screens/ArchiveScreen.js
import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Image,
    Platform, // For shadow consistency if needed
    Vibration // Import Vibration API
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import {clearArchive} from "../redux/slices/archiveSlice"; // Import settingsSlice if needed for global setting

const ArchiveScreen = () => {
    const navigation = useNavigation();
    const archivedResults = useSelector(state => state.archive); // Get archived results from Redux
    const isVibrationEnabled = useSelector(state => state.settings.isVibrationEnabled); // Get vibration setting
    const dispatch = useDispatch();

    // Function to handle vibration conditionally
    const handlePressWithVibration = (action) => {
        if (isVibrationEnabled) {
            Vibration.vibrate(50);
        }
        action(); // Execute the original action
    };

    const handleClearArchive = () => {
        // Optional: Add a confirmation alert before clearing
        handlePressWithVibration(() => dispatch(clearArchive()));
    };

    // The result button doesn't have an action, so we can define a simple one
    const handleResultButtonPress = () => {
        handlePressWithVibration(() => {
            // No specific action for result button on archive, maybe show details?
            console.log("Result button pressed");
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
                <Text style={styles.headerTitle}>Archive</Text>
                {/* Optional: Clear All button */}
                <TouchableOpacity onPress={handleClearArchive} style={styles.clearButton}>
                    <Text style={styles.clearButtonText}>Clear All</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {archivedResults.length === 0 ? (
                    <Text style={styles.noResultsText}>No archived decisions yet.</Text>
                ) : (
                    // Render results in reverse order to show newest first
                    [...archivedResults].reverse().map((item) => (
                        <View key={item.id} style={styles.archiveCard}>
                            <Text style={styles.archiveTitle}>{item.title}</Text>
                            <View style={styles.archiveOptionsContainer}>
                                {item.options.map((option, index) => (
                                    <Text key={index} style={styles.archiveOptionText}>{option}</Text>
                                ))}
                            </View>
                            {/* Apply vibration to the result button */}
                            <TouchableOpacity style={styles.resultButton} onPress={handleResultButtonPress}>
                                <Text style={styles.resultButtonText}>Result: {item.result}</Text>
                            </TouchableOpacity>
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
        fontWeight: 'bold',
        color: '#fff',
    },
    clearButton: {
        padding: 10,
    },
    clearButtonText: {
        fontSize: 16,
        color: '#fff',
    },
    scrollContent: {
        flexGrow: 1,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    noResultsText: {
        fontSize: 18,
        color: '#fff',
        marginTop: 50,
    },
    archiveCard: {
        backgroundColor: '#95b8d2', // Card background color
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
    },
    archiveTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    archiveOptionsContainer: {
        width: '100%',
        marginBottom: 20,
    },
    archiveOptionText: {
        fontSize: 16,
        color: '#333',
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        paddingVertical: 8,
        paddingHorizontal: 5,
    },
    resultButton: {
        backgroundColor: '#ffa500', // Orange button
        borderRadius: 30,
        paddingVertical: 15,
        width: '80%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 10,
    },
    resultButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
});

export default ArchiveScreen;
