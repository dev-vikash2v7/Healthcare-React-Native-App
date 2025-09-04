 import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  Button,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';


 const Header= () => {
  
   return (
 
    <View style={styles.header}>
    <TouchableOpacity style={styles.hamburgerButton} >
      <Svg width="25" height="25" viewBox="0 0 33 33" fill="none">
        <Path d="M0 6.1875C0 5.04668 1.05335 4.125 2.35714 4.125H30.6429C31.9467 4.125 33 5.04668 33 6.1875C33 7.32832 31.9467 8.25 30.6429 8.25H2.35714C1.05335 8.25 0 7.32832 0 6.1875ZM0 16.5C0 15.3592 1.05335 14.4375 2.35714 14.4375H30.6429C31.9467 14.4375 33 15.3592 33 16.5C33 17.6408 31.9467 18.5625 30.6429 18.5625H2.35714C1.05335 18.5625 0 17.6408 0 16.5ZM33 26.8125C33 27.9533 31.9467 28.875 30.6429 28.875H2.35714C1.05335 28.875 0 27.9533 0 26.8125C0 25.6717 1.05335 24.75 2.35714 24.75H30.6429C31.9467 24.75 33 25.6717 33 26.8125Z" fill="black"/>
      </Svg>


    </TouchableOpacity>

  

    <View style={styles.logoContainer}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
    </View>

    <TouchableOpacity style={styles.microphoneButton}>
     
      <Image source={require('../assets/mic.png')} style={styles.micIcon} />
    </TouchableOpacity>
  </View>

    )
 } 
   
 const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 26,
    paddingTop: 20,
    paddingBottom: 20,
  },
  hamburgerButton: {
    width: 20,
    height: 20,
  },
  logoContainer: {
    // width: 30,
    // height: 30,
  },
  logo: {
    width: 60,
    height: 60,
  },
  logoPlaceholder: {
    width: 37,
    height: 42,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
  },
  microphoneButton: {
    width: 10,
    height: 58,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  micIcon: {
    width: 53,
    height: 50, 
    resizeMode: 'contain',
    marginRight:30

  },
  overlay: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
  },
 });
export default Header;