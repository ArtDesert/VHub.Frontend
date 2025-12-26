import { useEffect, useState } from "react";
import {
	Box,
	Flex,
	FormControl,
	FormLabel,
	Input,
	Heading,
	Divider,
	Button,
	Textarea,
} from "@chakra-ui/react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../context";

const CreateMoviePage = () => {
	const [formState, setFormState] = useState({
		title: "",
		director: "",
		year: "",
		runtime: "",
		plot: "",
		actors: "",
		genres: [],
		posterUrl: "",
	});

	const navigate = useNavigate();

	const { setMovies, selectedMovie, setSelectedMovie } = useAppContext();

	const { id } = useParams();

	useEffect(() => {
		if (id) {
			fetch("http://localhost:8080/movies/" + id)
				.then((res) => res.json())
				.then((data) => {
					Object.keys(data).length > 0
						? setSelectedMovie(data)
						: setSelectedMovie(null);
					setFormState(data);
				})
				.catch((err) => {
					console.error(err);
				});
		}
	}, [id]);

	const handleSubmit = (e) => {
		e.preventDefault();

		if (Object.values(formState).some((value) => !Boolean(value))) {
			toast.error("Не все поля заполнены");
			return;
		}

		fetch("http://localhost:8080/movies/" + id, {
			method: "PATCH",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				...formState,
				id: selectedMovie.id,
			}),
		})
			.then((res) => res.json())
			.then((data) => {
				setMovies((prevState) =>
					prevState.map((movie) => (movie.id === id ? data : movie))
				);
				navigate("/movie/" + id);
			})
			.catch((err) => console.log(err));
	};

	const handleChange = (e) => {
		setFormState({
			...formState,
			[e.target.name]:
				e.target.name === "genres"
					? e.target.value.split(", ")
					: e.target.value,
		});
	};

	if (!selectedMovie) {
		return (
			<Flex w="100%" h="100%" align="center" justify="center">
				<Heading size="md">Фильм с номером {id} не найден</Heading>
			</Flex>
		);
	}

	return (
		<Flex direction="column" p={8} pt={4} w="100%">
			<Flex
				as="form"
				direction="column"
				h={0}
				flexGrow={1}
				overflowY="scroll"
				gap={4}
			>
				<Heading size="lg">Создать фильм</Heading>
				<FormControl p={1}>
					<FormLabel>Название фильма</FormLabel>
					<Input
						value={formState?.title}
						onChange={handleChange}
						name="title"
						placeholder="Введите название фильма"
						type="text"
					/>
				</FormControl>
				<FormControl p={1}>
					<FormLabel>Режиссер</FormLabel>
					<Input
						value={formState?.director}
						onChange={handleChange}
						name="director"
						placeholder="Введите имя режиссера"
						type="text"
					/>
				</FormControl>
				<FormControl p={1}>
					<FormLabel>Год выпуска</FormLabel>
					<Input
						value={formState?.year}
						onChange={handleChange}
						name="year"
						placeholder="Введите год выпуска"
						type="number"
					/>
				</FormControl>
				<FormControl p={1}>
					<FormLabel>Продолжительность</FormLabel>
					<Input
						value={formState?.runtime}
						onChange={handleChange}
						name="runtime"
						placeholder="Введите продолжительность фильма"
						type="number"
					/>
				</FormControl>
				<FormControl p={1}>
					<FormLabel>Актеры</FormLabel>
					<Input
						value={formState?.actors}
						onChange={handleChange}
						name="actors"
						placeholder="Введите актеров (через запятую)"
						type="text"
					/>
				</FormControl>
				<FormControl p={1}>
					<FormLabel>Описание</FormLabel>
					<Textarea
						value={formState?.plot}
						onChange={handleChange}
						name="plot"
						label="Описание"
						placeholder="Введите описание фильма"
					/>
				</FormControl>
				<FormControl p={1}>
					<FormLabel>Обложка</FormLabel>
					<Input
						value={formState.posterUrl}
						onChange={handleChange}
						name="posterUrl"
						placeholder="Введите ссылку на обложку"
						type="url"
					/>
				</FormControl>
				<FormControl p={1}>
					<FormLabel>Жанры</FormLabel>
					<Input
						value={formState.genres.join(", ")}
						onChange={handleChange}
						name="genres"
						placeholder="Введите жанры"
						type="text"
					/>
				</FormControl>
			</Flex>
			<Box mt={4}>
				<Divider />
				<Flex mt={4} gap={4} w="100%" justifyContent="flex-end">
					<Button onClick={() => navigate(-1)}>Отменить</Button>
					<Button colorScheme="green" onClick={handleSubmit}>
						Сохранить
					</Button>
				</Flex>
			</Box>
		</Flex>
	);
};

export default CreateMoviePage;
