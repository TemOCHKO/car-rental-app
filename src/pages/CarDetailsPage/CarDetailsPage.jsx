import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getCarById, createBooking, createReview } from '../../services/carService';
import styles from './CarDetailsPage.module.scss';

function formatDate(date) {
    if (!date) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

export function CarDetailsPage() {
    const { id } = useParams();
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [message, setMessage] = useState('');
    const [submittingBooking, setSubmittingBooking] = useState(false);

    const [author, setAuthor] = useState('');
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    useEffect(() => {
        let active = true;
        setLoading(true);

        getCarById(id)
            .then((data) => {
                if (active) {
                    setCar(data);
                    setError(null);
                }
            })
            .catch((err) => {
                if (active) setError(err.message);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [id]);

    if (loading) return <p className={styles.status}>Loading vehicle details...</p>;
    if (error || !car) return <p className={styles.status}>Error: {error || 'Car not found.'}</p>;

    const activeBookings = (car.bookings || [])
        .filter((b) => b.status !== 'cancelled')
        .map((b) => ({
            start: new Date(`${b.startDate}T00:00:00`),
            end: new Date(`${b.endDate}T23:59:59`),
        }));

    const isSelectingEnd = Boolean(startDate && !endDate);

    const nextBlockedDate = isSelectingEnd
        ? activeBookings
              .map((b) => b.start)
              .filter((bStart) => bStart > startDate)
              .sort((a, b) => a - b)[0] || null
        : null;

    const maxSelectableEnd = nextBlockedDate
        ? new Date(
              nextBlockedDate.getFullYear(),
              nextBlockedDate.getMonth(),
              nextBlockedDate.getDate() - 1
          )
        : null;

    const effectiveEndDate = endDate || startDate;

    const days =
        startDate && effectiveEndDate && effectiveEndDate >= startDate
            ? Math.round((effectiveEndDate - startDate) / 86400000) + 1
            : 0;
    const totalPrice = days * Number(car.pricePerDay || 0);

    const handleBook = async (e) => {
        e.preventDefault();
        if (!days) return;

        setSubmittingBooking(true);
        setMessage('');
        try {
            const newBooking = await createBooking({
                carId: car.id,
                customerName: customerName.trim(),
                customerPhone: customerPhone.trim(),
                startDate: formatDate(startDate),
                endDate: formatDate(effectiveEndDate),
                totalPrice,
            });

            setCar((prev) => ({
                ...prev,
                bookings: [...(prev.bookings || []), newBooking],
            }));
            setStartDate(null);
            setEndDate(null);
            setCustomerName('');
            setCustomerPhone('');
            setMessage('Booked! Dates are reserved for you!.');
        } catch (err) {
            setMessage(err.message);
        } finally {
            setSubmittingBooking(false);
        }
    };

    const handleReview = async (e) => {
        e.preventDefault();
        if (!author.trim() || !comment.trim()) return;

        setSubmittingReview(true);
        try {
            const newReview = await createReview({
                carId: car.id,
                author: author.trim(),
                rating: Number(rating),
                comment: comment.trim(),
            });

            setCar((prev) => ({
                ...prev,
                reviews: [newReview, ...(prev.reviews || [])],
            }));
            setAuthor('');
            setRating(5);
            setComment('');
        } catch (err) {
            console.error(err);
        } finally {
            setSubmittingReview(false);
        }
    };

    return (
        <div className={styles.page}>
            <Link to="/cars" className={styles.backLink}>
                ← Back to Autopark
            </Link>

            <div className={styles.mainGrid}>
                <div className={styles.card}>
                    <img
                        src={car.image}
                        alt={`${car.make} ${car.model}`}
                        className={styles.photo}
                    />
                    <div className={styles.details}>
                        {car.category && <span className={styles.badge}>{car.category}</span>}
                        <h1>
                            {car.make} {car.model} ({car.year})
                        </h1>
                        <p className={styles.price}>
                            ${Number(car.pricePerDay).toFixed(2)} <span>/ day</span>
                        </p>
                        <p className={styles.specs}>
                            {car.transmission || 'Automatic'} • {car.fuel || 'Petrol'} •{' '}
                            {car.seats ?? 5} seats • {car.doors ?? 4} doors
                        </p>
                    </div>
                </div>

                <div className={styles.card}>
                    <h2>Book This Car</h2>

                    <form onSubmit={handleBook} className={styles.form}>
                        <label>
                            Select rental dates
                            <DatePicker
                                selectsRange
                                startDate={startDate}
                                endDate={endDate}
                                onChange={([start, end]) => {
                                    setStartDate(start);
                                    setEndDate(end);
                                    setMessage('');
                                }}
                                minDate={isSelectingEnd ? startDate : new Date()}
                                maxDate={maxSelectableEnd}
                                excludeDateIntervals={activeBookings}
                                selectsDisabledDaysInRange={false}
                                shouldCloseOnSelect={false}
                                placeholderText="Pick-up date — Return date"
                                dateFormat="dd.MM.yyyy"
                                className={styles.dateInput}
                                required
                            />
                        </label>

                        {days > 0 && (
                            <p className={styles.total}>
                                Total ({days} {days === 1 ? 'day' : 'days'}):{' '}
                                <strong>${totalPrice.toFixed(2)}</strong>
                            </p>
                        )}

                        <input
                            type="text"
                            placeholder="Your name"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            required
                        />
                        <input
                            type="tel"
                            placeholder="Phone number"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            required
                        />

                        <button type="submit" disabled={!days || submittingBooking}>
                            {submittingBooking ? 'Booking...' : 'Confirm Booking'}
                        </button>
                        {message && <p className={styles.successText}>{message}</p>}
                    </form>
                </div>
            </div>

            <section className={styles.reviewsSection}>
                <h2>Reviews ({(car.reviews || []).length})</h2>

                <form onSubmit={handleReview} className={styles.reviewForm}>
                    <input
                        type="text"
                        placeholder="Your name"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                    />
                    <select value={rating} onChange={(e) => setRating(e.target.value)}>
                        <option value={5}>5 Stars </option>
                        <option value={4}>4 Stars </option>
                        <option value={3}>3 Stars </option>
                        <option value={2}>2 Stars </option>
                        <option value={1}>1 Star </option>
                    </select>
                    <textarea
                        rows="3"
                        placeholder="Write your review..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                    />
                    <button type="submit" disabled={submittingReview}>
                        {submittingReview ? 'Submitting...' : 'Add Review'}
                    </button>
                </form>

                <div className={styles.reviewList}>
                    {(car.reviews || []).length === 0 ? (
                        <p className={styles.emptyReviews}>No reviews yet.</p>
                        ) : (
                        car.reviews.map((r) => (
                            <div key={r.id} className={styles.reviewItem}>
                                <div className={styles.reviewTop}>
                                    <strong>{r.author}</strong>
                                    <span>{'⭐'.repeat(r.rating)}</span>
                                </div>
                                {r.createdAt && <small className={styles.reviewDate}>{r.createdAt}</small>}
                                <p>{r.comment}</p>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
}