import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    Alert,
    Image,
    Animated,
    Dimensions, // Import Dimensions to get screen width for responsive sizing
    Vibration // Import Vibration API
} from 'react-native';
// Removed LinearGradient import as requested
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import {addResultToArchive} from "../redux/slices/archiveSlice"; // Import useSelector
// Removed uuid imports as requested to keep Math.random() ID generation

const { width } = Dimensions.get('window'); // Get screen width for responsive wheel size
const WHEEL_SIZE = width * 0.8; // Make wheel 80% of screen width
const WHEEL_RADIUS = WHEEL_SIZE / 2;
const TEXT_OFFSET_FROM_CENTER = WHEEL_RADIUS * 0.6; // How far text is from the center of the wheel

const SpinWheelScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const { decisionTitle, options } = route.params;

    const [result, setResult] = useState(null);
    const [isSpinning, setIsSpinning] = useState(false);
    const [rotationValue] = useState(new Animated.Value(0)); // For potential wheel animation

    const dispatch = useDispatch();
    const isVibrationEnabled = useSelector(state => state.settings.isVibrationEnabled); // Get vibration setting

    // Function to handle vibration conditionally
    const handlePressWithVibration = (action) => {
        if (isVibrationEnabled) {
            Vibration.vibrate(50); // Vibrate for 50 milliseconds
        }
        action(); // Execute the original action
    };

    useEffect(() => {
        setResult(null);
    }, [options]);

    const handleSpin = () => {
        handlePressWithVibration(() => { // Wrap action with vibration
            if (isSpinning) return;

            setIsSpinning(true);
            setResult(null); // Clear previous result

            const spinDuration = 3000; // 3 seconds
            const finalAngle = Math.random() * 360 + 360 * 5; // Spin at least 5 full rotations + random degree

            rotationValue.setValue(0); // Reset rotation to 0 for a fresh spin
            Animated.timing(rotationValue, {
                toValue: finalAngle, // Animate to final angle
                duration: spinDuration,
                useNativeDriver: true,
            }).start(() => {
                // Calculate which segment it landed on
                const normalizedAngle = finalAngle % 360; // Get angle within 0-360
                const segmentAngle = 360 / options.length;

                // Determine the index of the segment it landed on
                let landedSegmentIndex = Math.floor((360 - normalizedAngle + segmentAngle / 2) % 360 / segmentAngle);
                if (landedSegmentIndex === options.length) landedSegmentIndex = 0; // Handle edge case for 360 degrees

                const selectedOption = options[landedSegmentIndex]; // Get the option at the calculated index

                setResult(selectedOption);
                setIsSpinning(false);

                // Save result to archive with Math.random() ID as requested
                dispatch(addResultToArchive({
                    id: Math.floor(Math.random() * 99) + 1, // Keeping this as requested
                    title: decisionTitle,
                    options: options,
                    result: selectedOption,
                    timestamp: Date.now(),
                }));

                Alert.alert('Decision Made!', `The fish has decided: ${selectedOption}`);
            });
        });
    };

    return (
        // Removed LinearGradient, using SafeAreaView's backgroundColor
        <SafeAreaView style={styles.safeArea}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => handlePressWithVibration(() => navigation.goBack())} style={styles.backButton}>
                    <Image
                        source={require('../assets/img/Vector6.png')} // Replace with your back arrow icon
                        style={styles.backIcon}
                    />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{decisionTitle || 'Decision Wheel'}</Text>
                <View style={styles.placeholderRight} /> {/* Placeholder for consistent spacing */}
            </View>

            {/* Wheel Area */}
            <View style={styles.wheelArea}>
                <Animated.View
                    style={[
                        styles.wheelPlaceholder,
                        {
                            transform: [{
                                rotate: rotationValue.interpolate({
                                    inputRange: [0, 360], // Map 0-360 degrees
                                    outputRange: ['0deg', '360deg'] // To 0-360 degrees for rotation
                                })
                            }]
                        }
                    ]}
                >
                    {/* Dynamic segments with text positioned around the circle */}
                    {options.map((option, index) => {
                        const segmentAngle = 360 / options.length;
                        // Calculate angle for the center of the text
                        const textAngle = (index * segmentAngle) + (segmentAngle / 2);

                        // Convert angle to radians for Math.sin/cos
                        const angleInRadians = (textAngle - 90) * (Math.PI / 180); // -90 to start from top

                        // Calculate x, y coordinates
                        const x = TEXT_OFFSET_FROM_CENTER * Math.cos(angleInRadians);
                        const y = TEXT_OFFSET_FROM_CENTER * Math.sin(angleInRadians);

                        return (
                            <View
                                key={index}
                                style={[
                                    styles.segmentTextContainer,
                                    {
                                        // Position the text container
                                        transform: [
                                            { translateX: x },
                                            { translateY: y },
                                            { rotate: `${textAngle}deg` } // Rotate text to align with segment
                                        ]
                                    }
                                ]}
                            >
                                <Text style={styles.segmentText}>{option}</Text>
                            </View>
                        );
                    })}

                    {/* Center hub - re-added */}
                    <Image
                        source={require('../assets/img/Ellipse6.png')} // Replace with your wheel center icon
                        style={styles.wheelCenterIcon}
                    />
                </Animated.View>
                {/* Pointer/Drop indicator - placed outside the rotating wheel */}
                <Image
                    source={require('../assets/img/Union.png')} // Replace with your pointer/drop icon
                    style={styles.pointerDrop}
                />
            </View>

            {/* Result Display */}
            {result && (
                <Text style={styles.resultText}>Result: {result}</Text>
            )}

            {/* Spin Button */}
            <TouchableOpacity
                style={[styles.spinButton, isSpinning && styles.spinButtonDisabled]}
                onPress={handleSpin} // This already calls handleSpin which has vibration
                disabled={isSpinning}
            >
                <Text style={styles.spinButtonText}>{isSpinning ? 'Spinning...' : 'Spin'}</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        backgroundColor: '#4a90e2', // Keeping background color as requested
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 10,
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
        fontSize: 28, // Keeping your desired font size
        fontWeight: '900', // Keeping your desired font weight
        color: '#F9E3A1',
    },
    placeholderRight: {
        width: 44, // Match back button size for alignment
    },
    wheelArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        position: 'relative', // Needed for pointerDrop positioning
    },
    wheelPlaceholder: {
        width: WHEEL_SIZE,
        height: WHEEL_SIZE,
        borderRadius: WHEEL_SIZE / 2, // Makes it a circle
        backgroundColor: '#6b92cc', // A darker blue for the wheel background
        justifyContent: 'center', // Center segment text conceptually
        alignItems: 'center', // Center segment text conceptually
        position: 'relative', // For absolute positioning of pointer/center
        borderWidth: 4,
        borderColor: '#95b8d2',
        overflow: 'hidden', // Crucial for clipping segments
    },
    segmentTextContainer: { // New style for text positioning
        position: 'absolute',
        padding: 5,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 50, // Example: ensure minimum width
    },
    segmentText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
    },
    wheelCenterIcon: { // Re-added this style
        width: 60,
        height: 60,
        position: 'absolute',
        zIndex: 2, // Above segments
    },
    pointerDrop: {
        // width: 50, // Adjust size as needed
        // height: 50,
        position: 'absolute',
        top: '50%', // Position relative to wheelArea
        left: '50%', // Position relative to wheelArea
        transform: [{ translateX: -25 }, { translateY: WHEEL_RADIUS - 25 }], // Adjust to be at the bottom of the wheel
        zIndex: 3,
    },
    resultText: {
        fontSize: 22,
        fontWeight: '900',
        color: '#F9E3A1',
        marginTop: 20,
        marginBottom: 20,
    },
    spinButton: {
        backgroundColor: '#ffa500',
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
    spinButtonDisabled: {
        backgroundColor: '#cccccc', // Grey out when disabled
    },
    spinButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
});

export default SpinWheelScreen;
