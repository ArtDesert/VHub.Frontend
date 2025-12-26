import { Flex } from "@chakra-ui/react";
import { useAppContext } from "../context";
import Movie from "./Movie";

const MovieList = () => {
	const { movies } = useAppContext();

	return (
		<Flex
			direction="column"
			p={1}
			gap={4}
			h={0}
			flexGrow={1}
			overflowY="scroll"
		>
			{movies.map((movie) => (
				<Movie key={movie?.id} movie={movie} />
			))}
		</Flex>
	);
};

export default MovieList;
