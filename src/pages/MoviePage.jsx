import { useEffect, useState } from "react";
import {
	Button,
	Box,
	Flex,
	Image,
	VStack,
	Tag,
	Text,
	Heading,
	IconButton,
	Modal,
	ModalOverlay,
	ModalContent,
	ModalBody,
	useDisclosure,
	Spinner,
} from "@chakra-ui/react";
import { EditIcon, AddIcon, DeleteIcon } from "@chakra-ui/icons";
import { FaPlay } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../context";

const MoviePage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { selectedMovie, setSelectedMovie, favoriteMovies, setFavoriteMovies } = useAppContext();
	const { isOpen, onOpen, onClose } = useDisclosure();
	const [trailerPath, setTrailerPath] = useState("");
	const [isLoadingTrailer, setIsLoadingTrailer] = useState(false);

	useEffect(() => {
		if (id) {
			fetch("http://localhost:2025/media/movies/" + id)
				.then((res) => res.json())
				.then((data) =>
					Object.keys(data).length > 0
						? setSelectedMovie(data)
						: setSelectedMovie(null)
				)
				.catch((err) => {
					console.error(err);
				});
		}
	}, [id]);

	const addToFavorite = () => {
		setFavoriteMovies((p) => [...p, selectedMovie]);
		localStorage.setItem(
			"favoriteMovies",
			JSON.stringify([...favoriteMovies, selectedMovie])
		);
	};

	const removeFromFavorite = () => {
		setFavoriteMovies((p) =>
			p.filter((movie) => movie?.id !== selectedMovie?.id)
		);
		localStorage.setItem(
			"favoriteMovies",
			JSON.stringify(
				favoriteMovies.filter((movie) => movie?.id !== selectedMovie?.id)
			)
		);
	};

	// Добавь состояния для контроля видео
	const [videoError, setVideoError] = useState(false);
	const [videoLoading, setVideoLoading] = useState(true);

	const openTrailer = () => {
		if (!selectedMovie?.trailerPath) {
			console.log("У фильма нет трейлера");
			alert("У этого фильма нет трейлера");
			return;
		}

		// Сбрасываем состояния
		setVideoError(false);
		setVideoLoading(true);

		// Формируем URL
		const trailerUrl = `http://localhost:2025/media/files/download/${selectedMovie.trailerPath}`;
		console.log("URL трейлера:", trailerUrl);

		// Проверяем, доступен ли файл
		fetch(trailerUrl, { method: 'GET' })
			.then(res => {
				console.log("Проверка файла - статус:", res.status);
				if (res.ok) {
					setTrailerPath(trailerUrl);
					onOpen();
				} else {
					throw new Error(`Файл не доступен (${res.status})`);
				}
			})
			.catch(err => {
				console.error("Ошибка проверки файла:", err);
				setVideoError(true);
				setTrailerPath(trailerUrl); // Все равно попробуем
				onOpen();
			});
	};

	// Обработчики событий видео
	const handleVideoLoaded = () => {
		console.log("Видео загружено");
		setVideoLoading(false);
	};

	const handleVideoError = (e) => {
		console.error("Ошибка загрузки видео:", e);
		setVideoError(true);
		setVideoLoading(false);
	};

	if (!selectedMovie) {
		return (
			<Flex w="100%" h="100%" align="center" justify="center">
				<Heading size="md">Фильм с номером {id} не найден</Heading>
			</Flex>
		);
	}

	return (
		<Box p={6} w="100%">
			<Flex justify="space-between" align="center" className="movie__header">
				<Flex gap={4}>
					<Tag h="32px" size="md">
						Номер: {id}
					</Tag>
					<IconButton
						icon={<FaPlay />}
						colorScheme="red"
						aria-label="Смотреть трейлер"
						onClick={openTrailer}
						isLoading={isLoadingTrailer}
					/>
					{favoriteMovies?.find((movie) => movie?.id === selectedMovie?.id)
						? (
							<Button
								size="sm"
								leftIcon={<DeleteIcon />}
								colorScheme="red"
								onClick={removeFromFavorite}
							>
								Удалить из избранного
							</Button>
						) : (
							<Button
								size="sm"
								leftIcon={<AddIcon />}
								colorScheme="green"
								onClick={addToFavorite}
							>
								Добавить в избранное
							</Button>
						)}
				</Flex>
				<Button
					leftIcon={<EditIcon />}
					color="teal"
					size="sm"
					variant="outline"
					onClick={() => {
						navigate(`/editMovie/${id}`);
					}}
				>
					Редактировать
				</Button>
			</Flex>
			<Flex mt={4} gap={8}>
				<Image
					width="200"
					height="300"
					src={"http://localhost:2025/media/files/download/" + selectedMovie?.posterPath}
					alt="Thumbnail"
					fallbackSrc="https://via.placeholder.com/200x300"
				/>
				<VStack align="flex-start" w="100%">
					<Heading size="lg">{selectedMovie?.title}</Heading>
					<Heading size="lg">{selectedMovie?.originalTitle}</Heading>
					<Heading size="sm" color="gray.500">
						{selectedMovie?.slogan}
					</Heading>
					<Heading mt={4} size="md">
						Параметры
					</Heading>
					<Flex w="100%" maxW="400px" gap={6} justify="space-between">
						<Text>Дата выхода</Text>
						<Text>{selectedMovie?.releaseDate}</Text>
					</Flex>
					{!selectedMovie?.isSerial ?
						(
							<Flex w="100%" maxW="400px" gap={6} justify="space-between">
								<Text>Продолжительность</Text>
								<Text>{selectedMovie?.durationInMinutes} мин.</Text>
							</Flex>
						) : null
					}
					{selectedMovie?.budget !== 0 ?
						(
							<Flex w="100%" maxW="400px" gap={6} justify="space-between">
								<Text>Бюджет</Text>
								<Text>{selectedMovie?.budget} $.</Text>
							</Flex>
						) : null
					}
					<Flex w="100%" maxW="400px" gap={6} justify="space-between">
						<Text>Жанры</Text>
						<Text noOfLines={3}>{selectedMovie?.genres?.join(", ")}</Text>
					</Flex>
					<Flex w="100%" maxW="400px" gap={6} justify="space-between">
						<Text>Актеры</Text>
						<Text noOfLines={2}>{selectedMovie?.persons?.map(person => person.fullName).join(', ')}</Text>
					</Flex>
				</VStack>
			</Flex>
			<Box mt={8}>
				<Heading size="lg">Описание</Heading>
				<Text mt={2}>{selectedMovie?.description}</Text>
			</Box>

			<Modal isOpen={isOpen} onClose={onClose} size="xl" onCloseComplete={() => {
				setTrailerPath("");
				setVideoError(false);
				setVideoLoading(true);
			}}>
				<ModalOverlay />
				<ModalContent>
					<ModalBody p={0}>
						{trailerPath ? (
							<Box position="relative">
								{videoLoading && (
									<Flex
										position="absolute"
										top="0"
										left="0"
										right="0"
										bottom="0"
										justify="center"
										align="center"
										bg="rgba(0,0,0,0.5)"
										zIndex="1"
									>
										<Spinner size="xl" color="white" />
									</Flex>
								)}
								{videoError ? (
									<Flex justify="center" align="center" h="300px" direction="column">
										<Text fontSize="lg" color="gray.500" mb={4}>
											Не удалось загрузить видео
										</Text>
										<Button onClick={onClose}>
											Закрыть
										</Button>
									</Flex>
								) : (
									<video
										controls
										autoPlay
										style={{ width: "100%", height: "auto" }}
										onLoadedData={handleVideoLoaded}
										onError={handleVideoError}
										key={trailerPath} // Важно для принудительного обновления
									>
										<source src={trailerPath} type="video/mp4" />
										<source src={trailerPath} type="video/webm" />
										<source src={trailerPath} type="video/ogg" />
										Ваш браузер не поддерживает видео.
									</video>
								)}
							</Box>
						) : (
							<Flex justify="center" align="center" h="300px">
								<Spinner size="xl" />
							</Flex>
						)}
					</ModalBody>
				</ModalContent>
			</Modal>
		</Box>
	);
};

export default MoviePage;