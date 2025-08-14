// src/screens/CreatePresetScreen.js
import React, { useState, useEffect } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import {addPreset, updatePreset} from "../redux/slices/presetsSlice"; // Import useSelector
// Removed uuid imports as requested to keep Math.random() ID generation

const CreatePresetScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const dispatch = useDispatch();
    const isVibrationEnabled = useSelector(state => state.settings.isVibrationEnabled); // Get vibration setting

    // Function to handle vibration conditionally
    const handlePressWithVibration = (action) => {
        if (isVibrationEnabled) {
            Vibration.vibrate(50); // Vibrate for 50 milliseconds
        }
        action(); // Execute the original action
    };

    // Check if we are editing an existing preset
    const { presetId, presetTitle, presetOptions } = route.params || {};

    const [title, setTitle] = useState(presetTitle || '');
    const [variants, setVariants] = useState(presetOptions || ['', '']); // Start with 2 empty or existing variants
    const maxVariants = 4; // As per screenshot

    // Adjust title based on whether we're creating or editing
    const screenTitle = presetId ? 'Edit Preset' : 'Create new Preset';

    useEffect(() => {
        // Ensure minimum 2 variants if editing and less than 2 were provided
        if (variants.length < 2) {
            setVariants(prev => [...prev, ...Array(2 - prev.length).fill('')]);
        }
    }, [variants.length]);


    const addVariant = () => {
        handlePressWithVibration(() => { // Wrap action with vibration
            if (variants.length < maxVariants) {
                setVariants([...variants, '']);
            }
        });
    };

    const removeVariant = (indexToRemove) => {
        handlePressWithVibration(() => { // Wrap action with vibration
            if (variants.length > 2) { // Ensure at least 2 variants remain
                setVariants(variants.filter((_, index) => index !== indexToRemove));
            } else {
                Alert.alert("Minimum Variants", "You need at least 2 variants for a preset.");
            }
        });
    };

    const handleVariantChange = (text, index) => {
        const newVariants = [...variants];
        newVariants[index] = text;
        setVariants(newVariants);
    };

    const handleSavePreset = () => {
        handlePressWithVibration(() => { // Wrap action with vibration
            const cleanedVariants = variants.filter(variant => variant.trim() !== '');

            if (!title.trim()) {
                Alert.alert('Error', 'Please enter a title for your preset.');
                return;
            }
            if (cleanedVariants.length < 2) {
                Alert.alert('Error', 'Please add at least two non-empty variants for your preset.');
                return;
            }

            const presetData = {
                id: presetId || Math.floor(Math.random() * 99) + 1, // Use existing ID if editing, otherwise generate new
                title: title.trim(),
                options: cleanedVariants,
            };

            if (presetId) {
                dispatch(updatePreset(presetData));
                Alert.alert('Success', 'Preset updated successfully!');
            } else {
                dispatch(addPreset(presetData));
                Alert.alert('Success', 'Preset created successfully!');
            }
            navigation.goBack(); // Go back to PresetsScreen
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => handlePressWithVibration(() => navigation.goBack())} style={styles.backButton}>
                    <Image
                        source={require('../assets/img/Vector6.png')}
                        style={styles.backIcon}
                    />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{screenTitle}</Text>
                <View style={styles.placeholderRight} /> {/* Placeholder for consistent spacing */}
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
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
                            disabled={variants.length <= 2}
                        >
                            <Image
                                source={require('../assets/img/Frame64.png')}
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
                            source={require('../assets/img/Frame66.png')}
                            style={styles.addVariantIcon}
                        />
                        <Text style={styles.addVariantText}>Add variant</Text>
                    </TouchableOpacity>
                )}

                <Text style={styles.maxVariantsText}>Max variants: {maxVariants}</Text>

                {/* Save Button */}
                <TouchableOpacity style={styles.saveButton} onPress={handleSavePreset}> {/* Use the wrapped function */}
                    <Text style={styles.saveButtonText}>{presetId ? 'Save Changes' : 'Create Preset'}</Text>
                </TouchableOpacity>

                {/* Presets Link (optional on this screen, but keeping for consistency if needed) */}
                {/* <TouchableOpacity onPress={() => handlePressWithVibration(() => console.log('Presets link pressed'))}>
                    <Text style={styles.presetsText}>Or try <Text style={styles.presetsLink}>presets</Text></Text>
                </TouchableOpacity> */}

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
        backgroundColor: '#4a90e2'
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
    placeholderRight: {
        width: 44, // Match back button size for alignment
    },
    scrollContent: {
        flexGrow: 1,
        alignItems: 'center',
        paddingVertical: 30,
        paddingHorizontal: 20,
    },
    inputContainer: {
        width: '100%',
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
    textInput: {
        fontSize: 18,
        fontWeight: '900',
        color: '#F9E3A1',
        width: '100%',
        paddingVertical: Platform.OS === 'ios' ? 8 : 0,
    },
    variantInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        backgroundColor: '#95b8d2',
        borderRadius: 15,
        paddingRight: 15,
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
        tintColor: 'red',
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
        tintColor: 'green',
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
    saveButton: {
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
    saveButtonText: {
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

export default CreatePresetScreen;
