import React from 'react';
import {
  View,
  ScrollView,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useState, useEffect } from 'react';
import {
  removeFromShortlist,
  addToShortlist,
} from '../../services/shortlistService';
import { userAuthentication } from '../../config/userAuthentication';

const PropertyDetailScreen = ({ route, navigation }: any) => {
  const { user } = userAuthentication();
  const { property } = route.params;
  const [isInShortlist, setIsInShortlist] = useState(false);

  const handleShortlistToggle = async () => {
    if (!user) return;

    try {
      if (isInShortlist) {
        await removeFromShortlist(user.uid, property.id);
        setIsInShortlist(false);
        Alert.alert('Success', 'Removed from shortlist');
      } else {
        await addToShortlist(user.uid, property.id);
        setIsInShortlist(true);
        Alert.alert('Success', 'Added to shortlist');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Property Details</Text>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Title:</Text>
        <Text style={styles.value}>{property.title}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Description:</Text>
        <Text style={styles.value}>{property.description}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Price:</Text>
        <Text style={styles.value}>${property.price}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Location:</Text>
        <Text style={styles.value}>{property.location}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Owner ID:</Text>
        <Text style={styles.value}>{property.ownerId}</Text>
      </View>
      <View style={[styles.buttonContainer]}>
        <TouchableOpacity
          style={[
            styles.favouriteButton,
            {
              backgroundColor: isInShortlist ? '#C2F970' : '#F2F2F2',
            },
          ]}
          onPress={handleShortlistToggle}
        >
          <Text
            style={[
              styles.favouriteButtonText,
              ,
              { color: isInShortlist ? '#dc3545' : '#666' },
            ]}
          >
            {' '}
            {isInShortlist ? 'Remove from shortlist' : 'Add to shortlist'}
          </Text>
          <Icon
            name={isInShortlist ? 'favourite' : 'favourite-border'}
            size={28}
            color={isInShortlist ? '#dc3545' : '#555'}
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
  },
  label: {
    fontSize: 28,
    color: 'blue',
    marginBottom: 20,
  },
  detail_box: {
    width: '100%',
    marginBottom: 10,
    backgroundColor: '#cadcee9a',
    padding: 15,
    borderRadius: 6,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2f3542',
  },
  value: {
    fontSize: 16,
    color: '#57606f',
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  favouriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#1B3022',
    paddingVertical: 10,
    justifyContent: 'space-evenly',
    width: '48%',
  },
  favouriteButtonText: {
    fontSize: 16,
    fontFamily: 'Nunito_600SemiBold',
    color: '#1B3022',
  },
});

export default PropertyDetailScreen;
