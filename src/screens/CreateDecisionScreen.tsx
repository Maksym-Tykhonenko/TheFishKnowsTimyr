import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Image,
    Platform,
    Alert,
    Vibration // Import Vibration API
} from 'react-native';
import { useNavigation } from '@react-navigation/native'; // For navigation
import { useSelector } from 'react-redux'; // Import useSelector to get settings

const CreateDecisionScreen = () => {
    const [title, setTitle] = useState('');
    const [variants, setVariants] = useState(['', '']); // Start with 2 empty variants
    const maxVariants = 4; // As per screenshot

    const navigation = useNavigation();
    const isVibrationEnabled = useSelector(state => state.settings.isVibrationEnabled); // Get vibration setting

    // Function to handle vibration conditionally
    const handlePressWithVibration = (action) => {
        if (isVibrationEnabled) {
            Vibration.vibrate(50); // Vibrate for 50 milliseconds
        }
        action(); // Execute the original action
    };

    const addVariant = () => {
        handlePressWithVibration(() => { // Wrap action with vibration
            if (variants.length < maxVariants) {
                setVariants([...variants, '']);
            }
        });
    };

    const removeVariant = (indexToRemove) => {
        handlePressWithVibration(() => { // Wrap action with vibration
            setVariants(variants.filter((_, index) => index !== indexToRemove));
        });
    };

    const handleVariantChange = (text, index) => {
        const newVariants = [...variants];
        newVariants[index] = text;
        setVariants(newVariants);
    };

    const handleCreate = () => {
        handlePressWithVibration(() => { // Wrap action with vibration
            // Filter out empty variants before navigating
            const decisionOptions = variants.filter(variant => variant.trim() !== '');

            if (!title.trim()) {
                Alert.alert('Please enter a title for your decision!');
                return;
            }
            if (decisionOptions.length < 2) {
                Alert.alert('Please add at least two non-empty variants to spin the wheel!');
                return;
            }
            // Navigate to SpinWheelScreen, passing the title and variants
            navigation.navigate('SpinWheel', { decisionTitle: title, options: decisionOptions });
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.screenTitle}>Create new</Text>

                {/* Title Input */}
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Type title here"
                        placeholderTextColor="#ccc"
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                {/* Variants Inputs */}
                {variants.map((variant, index) => (
                    <View key={index} style={styles.variantInputContainer}>
                        <TouchableOpacity
                            style={styles.removeVariantButton}
                            onPress={() => removeVariant(index)} // Use the wrapped function
                            disabled={variants.length <= 2} // Disable removal if less than 2 variants
                        >
                            <Image
                                source={require('../assets/img/Frame64.png')} // Replace with your minus icon
                                style={[styles.removeVariantIcon, variants.length <= 2 && { tintColor: '#888' }]}
                            />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.textInput}
                            placeholder={`Variant: ${index + 1}`}
                            placeholderTextColor="#ccc"
                            value={variant}
                            onChangeText={(text) => handleVariantChange(text, index)}
                        />
                    </View>
                ))}

                {/* Add Variant Button */}
                {variants.length < maxVariants && (
                    <TouchableOpacity style={styles.addVariantButton} onPress={addVariant}> {/* Use the wrapped function */}
                        <Image
                            source={require('../assets/img/Frame66.png')} // Replace with your plus icon
                            style={styles.addVariantIcon}
                        />
                        <Text style={styles.addVariantText}>Add variant</Text>
                    </TouchableOpacity>
                )}

                <Text style={styles.maxVariantsText}>Max variants: {maxVariants}</Text>

                {/* OK/Create Button */}
                <TouchableOpacity style={styles.okButton} onPress={handleCreate}> {/* Use the wrapped function */}
                    <Text style={styles.okButtonText}>Ok</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        backgroundColor: '#4a90e2',
    },
    scrollContent: {
        flexGrow: 1,
        alignItems: 'center',
        paddingVertical: 30,
        paddingHorizontal: 20,
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 30,
    },
    inputContainer: {
        width: '100%',
        backgroundColor: '#95b8d2', // Similar to your card background
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 8,
    },
    textInput: {
        fontSize: 18,
        fontWeight: '900',
        color: '#F9E3A1',
        width: '100%',
        paddingVertical: Platform.OS === 'ios' ? 8 : 0, // Adjust padding for Android text inputs
    },
    variantInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        backgroundColor: '#95b8d2',
        borderRadius: 15,
        paddingRight: 15, // Padding for the right side where the icon is
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 8,
    },
    removeVariantButton: {
        padding: 10,
    },
    removeVariantIcon: {
        width: 24,
        height: 24,
        tintColor: 'red', // Red for minus icon
    },
    addVariantButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#95b8d2',
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 8,
    },
    addVariantIcon: {
        width: 24,
        height: 24,
        tintColor: 'green', // Green for plus icon
        marginRight: 10,
    },
    addVariantText: {
        fontSize: 18,
        fontWeight: '900',
        color: '#F9E3A1',
    },
    maxVariantsText: {
        fontSize: 16,
        fontWeight: '900',
        color: '#F9E3A1',
        marginBottom: 30,
    },
    okButton: {
        backgroundColor: '#ffa500', // Orange color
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
    okButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    presetsText: {
        fontSize: 16,
        color: '#fff',
    },
    presetsLink: {
        textDecorationLine: 'underline',
    },
});

export default CreateDecisionScreen;
