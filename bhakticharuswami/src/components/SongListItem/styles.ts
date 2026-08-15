import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: 150,
    marginRight: 12,
  },
  image: {
    width: 80,
    height: 80,
    
    margin: 8,
  },
  info: {
    flex: 1,
    flexDirection: "row",
  },
  details: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: "black",
    fontSize: 24,
    fontWeight: "600",
  },
  artist: {
    color: "grey",
    fontSize: 18,
    marginTop: 2,
  },
});

export default styles;