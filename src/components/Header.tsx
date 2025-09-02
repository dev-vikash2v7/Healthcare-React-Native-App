 import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import Svg, { Path, G, ClipPath, Defs, Rect } from 'react-native-svg';


 const Header= () => {

  
   return (
 
    <View style={styles.header}>
    {/* Hamburger Menu */}
    <TouchableOpacity style={styles.hamburgerButton}>
      <Svg width="25" height="25" viewBox="0 0 33 33" fill="none">
        <Path d="M0 6.1875C0 5.04668 1.05335 4.125 2.35714 4.125H30.6429C31.9467 4.125 33 5.04668 33 6.1875C33 7.32832 31.9467 8.25 30.6429 8.25H2.35714C1.05335 8.25 0 7.32832 0 6.1875ZM0 16.5C0 15.3592 1.05335 14.4375 2.35714 14.4375H30.6429C31.9467 14.4375 33 15.3592 33 16.5C33 17.6408 31.9467 18.5625 30.6429 18.5625H2.35714C1.05335 18.5625 0 17.6408 0 16.5ZM33 26.8125C33 27.9533 31.9467 28.875 30.6429 28.875H2.35714C1.05335 28.875 0 27.9533 0 26.8125C0 25.6717 1.05335 24.75 2.35714 24.75H30.6429C31.9467 24.75 33 25.6717 33 26.8125Z" fill="black"/>
      </Svg>
    </TouchableOpacity>

    <View style={styles.logoContainer}>
      <Image source={require('./logo.png')} />
    </View>

    <TouchableOpacity style={styles.microphoneButton}>
      <Svg width="50" height="50" viewBox="0 0 57 58" fill="none">
        <Path d="M28.5 1C43.6715 1 56 13.5196 56 29C56 44.4804 43.6715 57 28.5 57C13.3285 57 1 44.4804 1 29C1 13.5196 13.3285 1 28.5 1Z" fill="white" stroke="#5F5B5B" strokeWidth="2"/>
      </Svg>
      <View style={styles.micIcon}>
        <Svg width="30" height="30" viewBox="0 0 35 33" fill="none">
          <Path d="M10.1667 0C7.40625 0 5.16667 1.93164 5.16667 4.3125V11.5C5.16667 13.8809 7.40625 15.8125 10.1667 15.8125C12.9271 15.8125 15.1667 13.8809 15.1667 11.5V4.3125C15.1667 1.93164 12.9271 0 10.1667 0ZM3.5 9.70312C3.5 9.10566 2.94271 8.625 2.25 8.625C1.55729 8.625 1 9.10566 1 9.70312V11.5C1 15.5025 4.44792 18.8088 8.91667 19.3344V20.8438H6.41667C5.72396 20.8438 5.16667 21.3244 5.16667 21.9219C5.16667 22.5193 5.72396 23 6.41667 23H10.1667H13.9167C14.6094 23 15.1667 22.5193 15.1667 21.9219C15.1667 21.3244 14.6094 20.8438 13.9167 20.8438H11.4167V19.3344C15.8854 18.8088 19.3333 15.5025 19.3333 11.5V9.70312C19.3333 9.10566 18.776 8.625 18.0833 8.625C17.3906 8.625 16.8333 9.10566 16.8333 9.70312V11.5C16.8333 14.676 13.849 17.25 10.1667 17.25C6.48437 17.25 3.5 14.676 3.5 11.5V9.70312Z" fill="black"/>
        </Svg>
      </View>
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
    width: 37,
    height: 42,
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
    position: 'absolute',
    width: 10,
    height: 23,
  },
 });
export default Header;