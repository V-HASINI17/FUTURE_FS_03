import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiUsers, FiUser, FiMail, FiPhone, FiMessageSquare, FiCheck, FiAlertCircle } from 'react-icons/fi';
import API from '../api/axios';
import toast from 'react-hot-toast';

const timeSlots = ['08:00 AM','09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM','07:00 PM','08:00 PM','09:00 PM'];

const initialForm = { name: '', email: '', phone: '', date: '', time: '', guests: 2, specialRequests: '' };

function InputField({ icon: Icon, label, id, error, ...props }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-dark-50/70 text-xs font-medium tracking-wider uppercase flex items-center gap-2">
        <Icon size={12} className="text-gold-400" /> {label}
      </label>
      <input
        id={id}
        {...props}
        className={`w-full glass gold-border rounded-xl px-4 py-3 text-cream bg-transparent placeholder-dark-50/30 focus:outline-none focus:border-gold-400 focus:shadow-gold transition-all duration-300 text-sm ${error ? 'border-red-500/50' : ''}`}
      />
      {error && <p className="text-red-400 text-xs flex items-center gap-1"><FiAlertCircle size={11} />{error}</p>}
    </div>
  );
}

export default function Reservation() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.phone.trim() || form.phone.length < 7) e.phone = 'Valid phone required';
    if (!form.date) e.date = 'Date is required';
    else if (new Date(form.date) < new Date(new Date().toDateString())) e.date = 'Date cannot be in the past';
    if (!form.time) e.time = 'Time is required';
    if (!form.guests || form.guests < 1 || form.guests > 20) e.guests = 'Between 1 and 20 guests';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('loading');
    try {
      await API.post('/reservations', form);
      setStatus('success');
      setForm(initialForm);
      toast.success('🎉 Reservation confirmed! We look forward to seeing you.');
    } catch (err) {
      setStatus('error');
      toast.error(err.response?.data?.message || 'Something went wrong. Please try again.');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section id="reservation" className="section-padding bg-gradient-to-b from-dark-950 to-dark-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-xs font-medium tracking-[0.3em] uppercase mb-4">Book Your Experience</p>
          <h2 className="font-playfair text-5xl sm:text-6xl font-bold text-cream mb-4">
            Make a <span className="gold-text italic">Reservation</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-dark-50/60 mt-6 max-w-xl mx-auto leading-relaxed">
            Secure your table and let us craft an unforgettable experience tailored just for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass gold-border rounded-2xl p-6 space-y-5">
              {[
                { icon: FiClock, title: 'Opening Hours', lines: ['Mon – Fri: 8am – 10pm', 'Sat – Sun: 9am – 11pm'] },
                { icon: FiPhone, title: 'Reservations', lines: ['+1 (555) 123-4567', 'reservations@auracafe.com'] },
                { icon: FiMapPin, title: 'Location', lines: ['12 Aura Boulevard', 'New York, NY 10001'] },
              ].map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="text-gold-400" size={16} />
                  </div>
                  <div>
                    <p className="text-gold-400 text-xs font-semibold tracking-wider uppercase mb-1">{title}</p>
                    {lines.map((l) => <p key={l} className="text-dark-50/70 text-sm">{l}</p>)}
                  </div>
                </div>
              ))}
            </div>

            {/* Ambience image */}
            <div className="rounded-2xl overflow-hidden gold-border h-48">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80"
                alt="Aura Café Interior"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass gold-border rounded-2xl p-10 text-center space-y-5"
              >
                <div className="w-20 h-20 bg-gold-500/10 border border-gold-500/30 rounded-full flex items-center justify-center mx-auto">
                  <FiCheck className="text-gold-400" size={36} />
                </div>
                <h3 className="font-playfair text-3xl text-cream font-bold">Reservation Confirmed!</h3>
                <p className="text-dark-50/60 leading-relaxed max-w-sm mx-auto">
                  Thank you! We've received your reservation and will send a confirmation to your email shortly.
                </p>
                <button onClick={() => setStatus('idle')} className="btn-gold mx-auto block">
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass gold-border rounded-2xl p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField icon={FiUser} label="Full Name" id="name" name="name" type="text" placeholder="Jane Doe" value={form.name} onChange={handleChange} error={errors.name} />
                  <InputField icon={FiMail} label="Email Address" id="email" name="email" type="email" placeholder="jane@example.com" value={form.email} onChange={handleChange} error={errors.email} />
                  <InputField icon={FiPhone} label="Phone Number" id="phone" name="phone" type="tel" placeholder="+1 555 000 0000" value={form.phone} onChange={handleChange} error={errors.phone} />

                  {/* Guests */}
                  <div className="space-y-1.5">
                    <label htmlFor="guests" className="text-dark-50/70 text-xs font-medium tracking-wider uppercase flex items-center gap-2">
                      <FiUsers size={12} className="text-gold-400" /> Number of Guests
                    </label>
                    <input
                      id="guests" name="guests" type="number" min="1" max="20"
                      value={form.guests} onChange={handleChange}
                      className={`w-full glass gold-border rounded-xl px-4 py-3 text-cream bg-transparent focus:outline-none focus:border-gold-400 transition-all duration-300 text-sm ${errors.guests ? 'border-red-500/50' : ''}`}
                    />
                    {errors.guests && <p className="text-red-400 text-xs flex items-center gap-1"><FiAlertCircle size={11} />{errors.guests}</p>}
                  </div>

                  <InputField icon={FiCalendar} label="Date" id="date" name="date" type="date" value={form.date} onChange={handleChange} error={errors.date} />

                  {/* Time Select */}
                  <div className="space-y-1.5">
                    <label htmlFor="time" className="text-dark-50/70 text-xs font-medium tracking-wider uppercase flex items-center gap-2">
                      <FiClock size={12} className="text-gold-400" /> Preferred Time
                    </label>
                    <select
                      id="time" name="time" value={form.time} onChange={handleChange}
                      className={`w-full glass gold-border rounded-xl px-4 py-3 text-cream bg-dark-900 focus:outline-none focus:border-gold-400 transition-all duration-300 text-sm ${errors.time ? 'border-red-500/50' : ''}`}
                    >
                      <option value="" className="bg-dark-900">Select a time</option>
                      {timeSlots.map((t) => <option key={t} value={t} className="bg-dark-900">{t}</option>)}
                    </select>
                    {errors.time && <p className="text-red-400 text-xs flex items-center gap-1"><FiAlertCircle size={11} />{errors.time}</p>}
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-1.5">
                  <label htmlFor="specialRequests" className="text-dark-50/70 text-xs font-medium tracking-wider uppercase flex items-center gap-2">
                    <FiMessageSquare size={12} className="text-gold-400" /> Special Requests
                  </label>
                  <textarea
                    id="specialRequests" name="specialRequests" rows={3}
                    placeholder="Dietary requirements, special occasions, seating preferences..."
                    value={form.specialRequests} onChange={handleChange}
                    className="w-full glass gold-border rounded-xl px-4 py-3 text-cream bg-transparent placeholder-dark-50/30 focus:outline-none focus:border-gold-400 transition-all duration-300 text-sm resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-gold w-full text-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Confirming Your Reservation...
                    </span>
                  ) : 'Confirm Reservation'}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FiMapPin(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 16} height={props.size || 16} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className={props.className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
