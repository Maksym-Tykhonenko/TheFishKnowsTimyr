import React from 'react';
import {StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView, ImageBackground} from 'react-native';

const WelcomeScreen = ({navigation}) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            {/*<View style={styles.topSection}>*/}
                <Image
                    source={require('../assets/img/baad3f788e1f99716372b3e96905c1a7233f50ca.png')} // Replace with your fish image
                    style={styles.fishImage}
                    resizeMode="contain"
                />
                {/* Add the fisherman image and logo container here to match the screenshot */}

            {/*</View>*/}

            <ImageBackground
                source={require('../assets/img/dc3bed2bcfd38aced6532991c2d85ade6b7713ba.png')} // Path to your card background image
                imageStyle={styles.cardBackgroundImage}
                style={styles.card}
            >
                <Text style={styles.cardTitle}>Welcome to</Text>
                <Text style={styles.cardTitleBold}>The Fish Knows</Text>
                <View style={styles.divider} /> {/* Uncommented the divider */}
                <Text style={styles.cardDescription}>Welcome aboard, fisher of fate!</Text>
                <Text style={styles.cardDescription}>Let a wise fish guide your daily decisions.</Text>
            </ImageBackground>

            <TouchableOpacity style={styles.nextButton} onPress={() => {navigation.navigate('MainTab')}}>
                <Text style={styles.nextButtonText}>Next</Text>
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
        justifyContent: 'space-around', // Distributes space between items
        backgroundColor: '#4a90e2', // Main background color
        paddingVertical: 20,
    },
    topSection: {
        alignItems: 'center',
        // marginBottom: 40, // Removed, let flex handle spacing
        flex: 1, // Allow top section to grow and push card down
        justifyContent: 'flex-end', // Aligns content to the bottom of topSection
        width: '100%', // Ensure it takes full width for positioning
    },
    fishImage: {
        width: 250, // Smaller fish to fit better with fisherman
        height: 250,
        // position: 'absolute', // Position fish absolutely
        // top: -50, // Adjust as needed
        left: '20%', // Position relative to topSection
        transform: [{ translateX: -75 }], // Center based on its own width
        zIndex: 2, // Ensure fish is above fisherman
    },
    fishermanImage: {
        width: 200,
        height: 250,
        marginTop: 50, // Adjusted margin to pull it up slightly if needed
        zIndex: 1, // Fisherman below fish
    },
    logoContainer: {
        backgroundColor: '#3b5998',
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
        zIndex: 1, // Ensure logo is above fisherman/fish if needed for overlap
    },
    logoTextThe: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    logoTextFish: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#fff',
    },
    logoTextKnows: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
    },
    card: {
        // backgroundColor: '#95b8d2', // Remove this line
        borderRadius: 15, // Apply border radius to the container
        padding: 0, // Keep padding for internal text
        width: '100%', // Keep width for the card
        height: 320, // Explicit height to contain content, adjust as needed based on image size
        alignItems: 'center',
        justifyContent: 'center', // Center content vertically within the card
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 8,
        overflow: 'hidden', // Crucial: clips content that goes outside the borderRadius
    },
    cardBackgroundImage: {
        resizeMode: 'stretch', // or 'cover' or 'contain' depending on your image
        borderRadius: 15, // Apply border radius to the image to match the container
        position: 'absolute', // Make image fill the card container
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: '100%', // Ensure image takes full width of the card
        height: '100%', // Ensure image takes full height of the card
    },
    cardTitle: {
        fontSize: 20,
        color: '#F9E3A1', // Text color for contrast
        marginBottom: 5,
        zIndex: 1, // Ensure text is above the background image
    },
    cardTitleBold: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#F9E3A1',
        marginBottom: 10,
        zIndex: 1, // Ensure text is above the background image
    },
    divider: {
        width: '80%',
        height: 2,
        backgroundColor: '#F9E3A1', // Changed color for better visibility on dark background
        marginVertical: 10,
        zIndex: 1, // Ensure divider is above the background image
    },
    cardDescription: {
        fontSize: 16,
        color: '#F9E3A1', // Text color for contrast
        textAlign: 'center',
        lineHeight: 24,
        zIndex: 1, // Ensure text is above the background image
    },
    nextButton: {
        backgroundColor: '#ffa500',
        borderRadius: 30,
        paddingVertical: 15,
        paddingHorizontal: 80,
        marginTop: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 10,
    },
    nextButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
});

export default WelcomeScreen;
