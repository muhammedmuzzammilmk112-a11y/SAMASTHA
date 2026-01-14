import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, User, ShieldCheck, X } from 'lucide-react';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if ((username === 'smastha' || username === 'samastha') && password === '100thcentenary') {
      onLoginSuccess();
      onClose();
    } else {
      setError('Official credentials required for administrative access.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="login-overlay">
          <motion.div
            className="login-modal luxury-card"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
          >
            <button className="close-btn" onClick={onClose}><X size={20} /></button>

            <div className="login-header">
              <div className="shield-icon">
                <ShieldCheck size={50} color="#D4AF37" />
              </div>
              <h2 className="serif">Verified Access</h2>
              <p>Samastha Centenary Legacy Portal Administration</p>
            </div>

            <form onSubmit={handleLogin} className="login-form">
              <div className="input-group">
                <User size={20} color="#004B23" />
                <input
                  type="text"
                  placeholder="Official Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <Lock size={20} color="#004B23" />
                <input
                  type="password"
                  placeholder="Security Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-text">{error}</motion.p>}

              <button type="submit" className="btn-gold submit-btn">Initialize Session</button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
