import { Routes, Route } from "react-router-dom";
import {
	Box,
	IconButton,
	Container,
	Flex,
	Heading,
	Tag,
	useColorMode,
} from "@chakra-ui/react";
import { FaSun, FaMoon } from "react-icons/fa";
import MoviePage from "./pages/MoviePage";
import EditMoviePage from "./pages/EditMoviePage";
import CreateMoviePage from "./pages/CreateMoviePage";
import Sidebar from "./components/Sidebar";

const App = () => {
	const { colorMode, toggleColorMode } = useColorMode();

	return (
		<Box>
			<Box shadow="md">
				<Container maxWidth="1280px">
					<Flex justifyContent="space-between" alignItems="center" p={4}>
						<Heading as="h2" fontSize={24}>
							VHub
						</Heading>
						<Flex gap={4}>
							<IconButton
								icon={colorMode === "light" ? <FaMoon /> : <FaSun />}
								onClick={toggleColorMode}
							/>
							<Tag size="lg">Иванов Иван</Tag>
						</Flex>
					</Flex>
				</Container>
			</Box>
			<Container maxWidth="1280px">
				<Flex height="calc(100vh - 72px)">
					<Sidebar />
					<Routes>
						<Route
							path="/"
							element={
								<Flex w="100%" h="100%" align="center" justify="center">
									<Heading size="md">Выберите фильм</Heading>
								</Flex>
							}
						/>
						<Route path="/movie/:id" element={<MoviePage />} />
						<Route path="/editMovie/:id" element={<EditMoviePage />} />
						<Route path="/createMovie" element={<CreateMoviePage />} />
					</Routes>
				</Flex>
			</Container>
		</Box>
	);
};

export default App;
