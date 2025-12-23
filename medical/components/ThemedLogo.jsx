import { useColorScheme, Image } from "react-native";

import DarkLogo from "../assets/moon.png";
import WhiteLogo from "../assets/sun.png";

const ThemedView = ({ style, ...props }) => {
    const colorScheme = useColorScheme();
    const logo = colorScheme === "dark" ? DarkLogo : WhiteLogo;

    return <Image source={logo} {...props} />;
};

export default ThemedView;
