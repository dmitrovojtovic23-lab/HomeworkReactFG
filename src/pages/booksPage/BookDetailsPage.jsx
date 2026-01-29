import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import axios from "axios";
import {
    Box,
    Typography,
    CircularProgress,
    CardMedia,
    Rating,
    Button,
} from "@mui/material";

const BookDetailsPage = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const baseUrl = "https://api.bigbookapi.com";
                const apiKey = "5ad8b9ded74346bf88546955e588547e";
                const url = `${baseUrl}/${id}?api-key=${apiKey}`;
                const response = await axios.get(url);
                if (response.status === 200) {
                    setBook(response.data);
                } else {
                    setError("Не вдалося завантажити дані книги");
                }
            } catch (e) {
                setError("Помилка при зверненні до API");
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center" }}>
                <CircularProgress size="3rem" sx={{ mt: 4 }} />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ p: 4 }}>
                <Typography variant="h6" color="error">
                    {error}
                </Typography>
                <Button component={Link} to="/books" sx={{ mt: 2 }}>
                    Назад
                </Button>
            </Box>
        );
    }

    if (!book) {
        return (
            <Box sx={{ p: 4 }}>
                <Typography variant="h6">Книга не знайдена</Typography>
                <Button component={Link} to="/books" sx={{ mt: 2 }}>
                    Назад
                </Button>
            </Box>
        );
    }

    return (
        <Box sx={{ display: "flex", gap: 4, p: 4, alignItems: "flex-start" }}>
            <CardMedia
                component="img"
                image={
                    book.image ||
                    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1665px-No-Image-Placeholder.svg.png"
                }
                alt={book.title}
                sx={{ width: 300, height: 420, objectFit: "contain" }}
            />

            <Box sx={{ maxWidth: 800 }}>
                <Typography variant="h4" gutterBottom>
                    {book.title}
                </Typography>

                <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                    {book.authors && book.authors.length > 0 ? book.authors[0].name : "Невідомий автор"}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                    <Typography>Сторінок: {book.number_of_pages ?? "—"}</Typography>
                    <Typography>Рік публікації: {book.publish_date ? (typeof book.publish_date === 'number' ? Math.round(book.publish_date) : book.publish_date) : "—"}</Typography>
                    <Rating readOnly max={10} value={Math.round((book.rating?.average ?? 0) * 10)} />
                </Box>

                <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                    {(() => {
                        const desc = book.description && typeof book.description === "object" && book.description.value ? book.description.value : book.description;
                        return desc ?? "Опис відсутній";
                    })()}
                </Typography>

                <Box sx={{ mt: 3 }}>
                    <Button component={Link} to="/books">
                        Назад до списку
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default BookDetailsPage;
