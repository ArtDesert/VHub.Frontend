import { Box, Text, Tag, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context";

const Movie = ({ movie }) => {
	const navigate = useNavigate();

	const { selectedMovie, setSelectedMovie } = useAppContext();

	return (
		<Box
			py={2}
			px={4}
			cursor="pointer"
			rounded="md"
			shadow="base"
			borderWidth="1px"
			onClick={() => {
				setSelectedMovie(movie);
				navigate("/movie/" + movie?.id);
			}}
			borderColor={selectedMovie?.id !== movie?.id ? "white.400" : "gray.400"}
		>
			<Text fontWeight={500} mb={1} noOfLines={1}>
				{movie?.title}
			</Text>
			<Flex gap={4}>
				<Text>{movie?.releaseDate}</Text>
				{movie?.genres?.map((genre) => (
					<Tag color="teal" key={genre}>
						{genre}
					</Tag>
				))}
			</Flex>
		</Box>
	);
};

export default Movie;
