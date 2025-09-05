import React, { createContext, useContext, useState, useEffect } from 'react';
import { Utilisateur } from '../types/database';
import { db } from '../database/sqlite-simulator';

interface AuthContextType {
  currentUser: Utilisateur | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<Utilisateur, 'id' | 'date_creation'>) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<Utilisateur>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Utilisateur | null>(null);

  useEffect(() => {
    // Vérifier s'il y a un utilisateur connecté dans le localStorage
    const savedUser = localStorage.getItem('futuris_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const user = db.findUtilisateur(email);
    if (user && user.mot_de_passe === password) {
      const updatedUser = db.updateUtilisateur(user.id, { 
        derniere_connexion: new Date().toISOString() 
      });
      if (updatedUser) {
        setCurrentUser(updatedUser);
        localStorage.setItem('futuris_user', JSON.stringify(updatedUser));
        db.addHistorique(user.id, 'Connexion', 'Connexion réussie à la plateforme');
        return true;
      }
    }
    return false;
  };

  const register = async (userData: Omit<Utilisateur, 'id' | 'date_creation'>): Promise<boolean> => {
    try {
      const existingUser = db.findUtilisateur(userData.email);
      if (existingUser) {
        return false; // Email déjà utilisé
      }
      const newUser = db.createUtilisateur(userData);
      setCurrentUser(newUser);
      localStorage.setItem('futuris_user', JSON.stringify(newUser));
      db.addHistorique(newUser.id, 'Inscription', 'Nouveau compte créé');
      return true;
    } catch (error) {
      return false;
    }
  };

  const logout = () => {
    if (currentUser) {
      db.addHistorique(currentUser.id, 'Déconnexion', 'Déconnexion de la plateforme');
    }
    setCurrentUser(null);
    localStorage.removeItem('futuris_user');
  };

  const updateProfile = (data: Partial<Utilisateur>) => {
    if (currentUser) {
      const updatedUser = db.updateUtilisateur(currentUser.id, data);
      if (updatedUser) {
        setCurrentUser(updatedUser);
        localStorage.setItem('futuris_user', JSON.stringify(updatedUser));
        db.addHistorique(currentUser.id, 'Mise à jour profil', 'Profil utilisateur modifié');
      }
    }
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}