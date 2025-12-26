import { Flex, Box, Divider, Button, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context";
import Search from "./Search";
import MovieList from "./MovieList";

const Sidebar = () => {
	const { movies } = useAppContext();

	const navigate = useNavigate();

	return (
		<Flex direction="column" p={4} pb={8} width="400px" flexShrink={0}>
			<Box p={1}>
				<Search />
			</Box>
			<MovieList />
			<Box mt="4">
				<Divider />
				<Flex align="center" mt="4" justify="space-between">
					<Text>Найдено {movies?.length} фильмов</Text>
					<Button color="teal" onClick={() => navigate("/createMovie")}>
						Добавить
					</Button>
				</Flex>
			</Box>
		</Flex>
	);
};

export default Sidebar;
