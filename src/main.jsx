import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, extendTheme, ColorModeScript } from "@chakra-ui/react";
import { Toaster } from "react-hot-toast";
import AppContextProvider from "./context";
import App from "./App";

const config = {
	initialColorMode: "dark",
	useSystemColorMode: true,
};

const theme = extendTheme({ config });

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<ChakraProvider>
			<AppContextProvider>
				<BrowserRouter>
					<ColorModeScript initialColorMode={theme.config.initialColorMode} />
					<App />
					<Toaster />
				</BrowserRouter>
			</AppContextProvider>
		</ChakraProvider>
	</React.StrictMode>
);
