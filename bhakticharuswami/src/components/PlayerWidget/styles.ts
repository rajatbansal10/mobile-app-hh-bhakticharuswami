import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 72,
    backgroundColor: '#fff',
    width: '100%',
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 5,
    zIndex: 10,
  },
  progress: {
    height: 3,
    backgroundColor: '#bcbcbc',
    borderRadius: 5
  },
  row: {
    flexDirection: 'row',
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
  },
  rightContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  nameContainer: {
    
    justifyContent: 'center',
  },
  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 100,
    justifyContent: 'space-around'
  },
  title: {
    color: '#000',
    fontSize: 15,
    fontWeight: 'bold',
    
  },
  artist: {
    color: 'grey',
    fontSize: 15,
  }
})

export default styles;