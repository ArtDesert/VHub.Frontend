import { useState } from "react";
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
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context";

const CreateMoviePage = () => {
	const [formState, setFormState] = useState({
		title: "",
		originalTitle: "",
		releaseDate: "",
		durationInMinutes: 120,
		description: "",
		posterPath: "",
		genres: [1, 18, 19],
		countries: [],
		persons: [],
		trailerPath: "f2929ea9-1a63-4504-886d-33582b084d6a_odyssey.mp4"
	});

	const navigate = useNavigate();
	const { setMovies } = useAppContext();

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Отправляемые данные:", JSON.stringify(formState));

		// Проверка обязательных полей
		const requiredFields = ['title', 'originalTitle', 'releaseDate', 'description'];
		const missingFields = requiredFields.filter(field => !formState[field]?.trim());

		if (missingFields.length > 0) {
			toast.error(`Заполните обязательные поля: ${missingFields.join(', ')}`);
			return;
		}

		fetch("http://localhost:2025/media/movies/new", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				...formState
			}),
		})
			.then((res) => {
				if (!res.ok) {
					throw new Error(`HTTP error! status: ${res.status}`);
				}
				return res.text();
			})
			.then((id) => {
				console.log("Полученный ID фильма:", id);

				// Создаем объект фильма с полученным ID
				const newMovie = { ...formState, id: id };
				setMovies((prevState) => [...prevState, newMovie]);
				toast.success(
					<div>
						<div>🎬 Фильм создан!</div>
						<div style={{
							height: '3px',
							background: 'rgba(255,255,255,0.3)',
							marginTop: '8px',
							borderRadius: '2px',
							overflow: 'hidden'
						}}>
							<div style={{
								height: '100%',
								width: '100%',
								background: 'white',
								animation: 'progress 1.5s linear forwards',
							}} />
						</div>
						<style>{`
			@keyframes progress {
				from { width: 100%; }
				to { width: 0%; }
			}
		`}</style>
					</div>,
					{
						duration: 1500,
						position: 'top-center',
						style: {
							minWidth: '300px',
							textAlign: 'center',
						},
					}
				);

				// Переход через setTimeout, так как react-hot-toast не имеет onClose
				setTimeout(() => {
					console.log("Переход на /movie/" + id);
					navigate("/movie/" + id);
				}, 1600);
			})
			.catch((err) => {
				console.error("Ошибка при создании фильма:", err);
				toast.error(`Ошибка при создании фильма: ${err.message}`);
			});

		// Не сбрасываем форму здесь, а после успешного создания
		// setFormState(...) удаляем отсюда
	};

	const handleChange = (e) => {
		const { name, value, type } = e.target;

		setFormState(prev => ({
			...prev,
			[name]: type === 'number' ? parseInt(value) || 0 : value
		}));
	};

	return (
		<Flex direction="column" p={8} pt={4} w="100%">
			<Flex
				as="form"
				direction="column"
				h={0}
				flexGrow={1}
				overflowY="scroll"
				gap={4}
				onSubmit={handleSubmit} // Добавляем onSubmit на форму
			>
				<Heading size="lg">Создать фильм</Heading>

				{/* Поля формы остаются без изменений */}
				<FormControl p={1}>
					<FormLabel>Название фильма</FormLabel>
					<Input
						value={formState?.title}
						onChange={handleChange}
						name="title"
						placeholder="Введите название фильма"
						type="text"
						required
					/>
				</FormControl>

				<FormControl p={1}>
					<FormLabel>Название ориг. фильма</FormLabel>
					<Input
						value={formState?.originalTitle}
						onChange={handleChange}
						name="originalTitle"
						placeholder="Введите название фильма"
						type="text"
						required
					/>
				</FormControl>

				<FormControl p={1}>
					<FormLabel>Дата выхода</FormLabel>
					<Input
						value={formState?.releaseDate}
						onChange={handleChange}
						name="releaseDate"
						placeholder="Введите год выпуска"
						type="date"
						required
					/>
				</FormControl>

				<FormControl p={1}>
					<FormLabel>Длительность (мин)</FormLabel>
					<Input
						value={formState?.durationInMinutes}
						onChange={handleChange}
						name="durationInMinutes"
						placeholder="Введите продолжительность фильма"
						type="number"
						min="1"
					/>
				</FormControl>

				<FormControl p={1}>
					<FormLabel>Описание</FormLabel>
					<Textarea
						value={formState?.description}
						onChange={handleChange}
						name="description"
						placeholder="Введите описание фильма"
						required
					/>
				</FormControl>

				<FormControl p={1}>
					<FormLabel>Постер</FormLabel>
					<Input
						value={formState.posterPath}
						onChange={handleChange}
						name="posterPath"
						placeholder="Введите путь до постера"
						type="url"
					/>
				</FormControl>
			</Flex>

			<Box mt={4}>
				<Divider />
				<Flex mt={4} gap={4} w="100%" justifyContent="flex-end">
					<Button onClick={() => navigate(-1)}>Отменить</Button>
					<Button
						colorScheme="green"
						type="submit" // Изменяем на type="submit"
						onClick={handleSubmit}
					>
						Сохранить
					</Button>
				</Flex>
			</Box>
		</Flex>
	);
};

export default CreateMoviePage;