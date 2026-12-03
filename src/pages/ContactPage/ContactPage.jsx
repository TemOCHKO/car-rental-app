import { useState } from 'react';
import styles from './ContactPage.module.scss';

export function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: '',
    });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (sent)
             setSent(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            return;
        }

        setSent(true);
        setFormData({ name: '', phone: '', email: '', message: '' });
    };

    return (
        <section className={styles.pageWrapper}>
            <div className={styles.formContainer}>
                <h1 className={styles.heading}>Get in touch.</h1>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label htmlFor="name">Name</label>
                        <input id="name" name="name" type="text" 
                        value={formData.name} onChange={handleChange} required/>
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="phone">Phone</label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="message">Message</label>
                        <textarea
                        id="message"
                        name="message"
                        rows="6"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        />
                    </div>

                    <button type="submit" className={styles.sendBtn}>
                        SUBMIT
                    </button>

                    {sent && (
                        <p className={styles.successMsg}>
                        Thank you! Your message has been sent.
                        </p>
                    )}
                    </form>
            </div>
        </section>
    );
}