import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../AuthContext';
import { User, Mail, Phone, MapPin, FileText, Save, Loader2, CheckCircle } from 'lucide-react';

export default function CustomerForm() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        notes: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        try {
            const { error } = await supabase.from('customers').insert({
                full_name: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                address: formData.address,
                notes: formData.notes,
                user_id: user.id
            });

            if (error) throw error;

            setSuccess(true);
            setFormData({ fullName: '', email: '', phone: '', address: '', notes: '' });
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            console.error('Error adding customer:', error);
            alert('Error adding customer');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.8rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    New Customer
                </h2>
                {success && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22c55e', animation: 'fadeIn 0.5s ease' }}>
                        <CheckCircle size={20} />
                        <span>Saved successfully</span>
                    </div>
                )}
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <div style={{ position: 'relative' }}>
                        <User size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
                        <input
                            id="fullName"
                            required
                            value={formData.fullName}
                            onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="Jane Doe"
                            style={{ paddingLeft: '40px' }}
                        />
                    </div>
                </div>

                <div className="grid-2">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
                            <input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                placeholder="jane@example.com"
                                style={{ paddingLeft: '40px' }}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <div style={{ position: 'relative' }}>
                            <Phone size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
                            <input
                                id="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="+1 (555) 000-0000"
                                style={{ paddingLeft: '40px' }}
                            />
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="address">Billing Address</label>
                    <div style={{ position: 'relative' }}>
                        <MapPin size={20} style={{ position: 'absolute', left: '12px', top: '16px', color: 'var(--color-text-secondary)' }} />
                        <textarea
                            id="address"
                            rows={3}
                            value={formData.address}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                            placeholder="123 Market St, Suite 400..."
                            style={{ paddingLeft: '40px' }}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="notes">Internal Notes</label>
                    <div style={{ position: 'relative' }}>
                        <FileText size={20} style={{ position: 'absolute', left: '12px', top: '16px', color: 'var(--color-text-secondary)' }} />
                        <textarea
                            id="notes"
                            rows={3}
                            value={formData.notes}
                            onChange={e => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="Any additional details..."
                            style={{ paddingLeft: '40px' }}
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                    <button
                        type="submit"
                        className="primary"
                        disabled={loading}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: '140px', justifyContent: 'center' }}
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                        {loading ? 'Saving...' : 'Save Customer'}
                    </button>
                </div>
            </form>
        </div>
    );
}
