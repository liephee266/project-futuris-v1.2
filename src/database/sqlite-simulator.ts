// Simulateur SQLite en mémoire pour WebContainer
import { 
  Utilisateur, Etablissement, Serie, Filiere, Debouche, 
  Analyse, Preference, HistoriqueActivite 
} from '../types/database';

class SQLiteSimulator {
  private utilisateurs: Utilisateur[] = [];
  private etablissements: Etablissement[] = [];
  private series: Serie[] = [];
  private filieres: Filiere[] = [];
  private debouches: Debouche[] = [];
  private analyses: Analyse[] = [];
  private preferences: Preference[] = [];
  private historique: HistoriqueActivite[] = [];
  private nextId = 1;

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Établissements du Congo-Brazzaville
    this.etablissements = [
      { id: 1, nom: "Lycée Marien Ngouabi", ville: "Brazzaville", type: "Public", niveau: "Lycee", adresse: "Avenue Marien Ngouabi", telephone: "+242 06 123 4567", description: "Lycée public prestigieux de la capitale" },
      { id: 2, nom: "Lycée Jean Moulin", ville: "Brazzaville", type: "Public", niveau: "Lycee", adresse: "Quartier Poto-Poto", telephone: "+242 06 234 5678", description: "Établissement public d'excellence" },
      { id: 3, nom: "Lycée Saint-Exupéry", ville: "Brazzaville", type: "Privé", niveau: "Lycee", adresse: "Quartier Bacongo", telephone: "+242 06 345 6789", description: "Institution privée de qualité" },
      { id: 4, nom: "Lycée Technique de Pointe-Noire", ville: "Pointe-Noire", type: "Public", niveau: "Lycee", adresse: "Centre-ville", telephone: "+242 06 456 7890", description: "Formation technique et professionnelle" },
      { id: 5, nom: "Lycée de Dolisie", ville: "Dolisie", type: "Public", niveau: "Lycee", adresse: "Centre de Dolisie", telephone: "+242 06 567 8901", description: "Lycée régional de référence" },
      { id: 6, nom: "Lycée d'Owando", ville: "Owando", type: "Public", niveau: "Lycee", adresse: "Centre d'Owando", telephone: "+242 06 678 9012", description: "Institution éducative du nord" },
      { id: 7, nom: "Université Marien Ngouabi", ville: "Brazzaville", type: "Public", niveau: "Universite", adresse: "Campus universitaire", telephone: "+242 05 123 4567", site_web: "https://umng.cg", description: "Principale université du Congo" },
      { id: 8, nom: "Université de Pointe-Noire", ville: "Pointe-Noire", type: "Public", niveau: "Universite", adresse: "Avenue de l'Université", telephone: "+242 05 234 5678", description: "Université côtière spécialisée" },
      { id: 9, nom: "Institut Supérieur de Management", ville: "Brazzaville", type: "Privé", niveau: "Universite", adresse: "Quartier des Affaires", telephone: "+242 05 345 6789", description: "Formation en management et gestion" }
    ];

    // Séries du système éducatif congolais
    this.series = [
      { id: 1, code: "A1", nom: "Lettres modernes", description: "Formation littéraire moderne", matieres_principales: "Français, Anglais, Histoire-Géographie", niveau: "BAC" },
      { id: 2, code: "A2", nom: "Lettres classiques", description: "Formation littéraire classique", matieres_principales: "Français, Latin, Grec", niveau: "BAC" },
      { id: 3, code: "C", nom: "Mathématiques et Physique", description: "Sciences exactes", matieres_principales: "Maths, Physique-Chimie", niveau: "BAC" },
      { id: 4, code: "D", nom: "Mathématiques et Sciences naturelles", description: "Sciences de la vie", matieres_principales: "Maths, SVT", niveau: "BAC" },
      { id: 5, code: "E", nom: "Mathématiques et Techniques", description: "Sciences techniques", matieres_principales: "Maths, Technique", niveau: "BAC" }
    ];

    // Filières universitaires
    this.filieres = [
      { id: 1, nom: "Informatique", description: "Développement logiciel et systèmes", domaine: "Sciences et Techniques", etablissement_id: 7 },
      { id: 2, nom: "Mathématiques", description: "Mathématiques pures et appliquées", domaine: "Sciences et Techniques", etablissement_id: 7 },
      { id: 3, nom: "Physique-Chimie", description: "Sciences physiques et chimiques", domaine: "Sciences et Techniques", etablissement_id: 7 },
      { id: 4, nom: "Médecine générale", description: "Formation médicale complète", domaine: "Médecine", etablissement_id: 7 },
      { id: 5, nom: "Pharmacie", description: "Sciences pharmaceutiques", domaine: "Médecine", etablissement_id: 7 },
      { id: 6, nom: "Droit", description: "Sciences juridiques", domaine: "Droit et Sciences Politiques", etablissement_id: 7 },
      { id: 7, nom: "Sciences politiques", description: "Administration publique", domaine: "Droit et Sciences Politiques", etablissement_id: 7 },
      { id: 8, nom: "Économie", description: "Sciences économiques", domaine: "Économie et Gestion", etablissement_id: 7 },
      { id: 9, nom: "Gestion", description: "Management d'entreprise", domaine: "Économie et Gestion", etablissement_id: 9 }
    ];

    // Débouchés professionnels
    this.debouches = [
      { id: 1, titre: "Développeur informatique", description: "Création d'applications et sites web", categorie: "Technologie", filiere_id: 1 },
      { id: 2, titre: "Enseignant de mathématiques", description: "Enseignement secondaire et supérieur", categorie: "Éducation", filiere_id: 2 },
      { id: 3, titre: "Médecin généraliste", description: "Soins de santé primaires", categorie: "Santé", filiere_id: 4 },
      { id: 4, titre: "Pharmacien", description: "Distribution et conseil pharmaceutique", categorie: "Santé", filiere_id: 5 },
      { id: 5, titre: "Avocat", description: "Représentation juridique", categorie: "Juridique", filiere_id: 6 },
      { id: 6, titre: "Fonctionnaire", description: "Administration publique", categorie: "Administration", filiere_id: 7 },
      { id: 7, titre: "Économiste", description: "Analyse économique", categorie: "Finance", filiere_id: 8 },
      { id: 8, titre: "Manager d'entreprise", description: "Direction d'équipes", categorie: "Management", filiere_id: 9 }
    ];

    this.nextId = Math.max(
      ...this.etablissements.map(e => e.id),
      ...this.series.map(s => s.id),
      ...this.filieres.map(f => f.id),
      ...this.debouches.map(d => d.id)
    ) + 1;
  }

  // CRUD Operations
  createUtilisateur(data: Omit<Utilisateur, 'id' | 'date_creation'>): Utilisateur {
    const user: Utilisateur = {
      id: this.nextId++,
      date_creation: new Date().toISOString(),
      ...data
    };
    this.utilisateurs.push(user);
    return user;
  }

  findUtilisateur(email: string): Utilisateur | undefined {
    return this.utilisateurs.find(u => u.email === email);
  }

  updateUtilisateur(id: number, data: Partial<Utilisateur>): Utilisateur | null {
    const index = this.utilisateurs.findIndex(u => u.id === id);
    if (index === -1) return null;
    this.utilisateurs[index] = { ...this.utilisateurs[index], ...data };
    return this.utilisateurs[index];
  }

  getEtablissements(filters?: { ville?: string; type?: string; niveau?: string }): Etablissement[] {
    let result = [...this.etablissements];
    if (filters?.ville) result = result.filter(e => e.ville.toLowerCase().includes(filters.ville!.toLowerCase()));
    if (filters?.type) result = result.filter(e => e.type === filters.type);
    if (filters?.niveau) result = result.filter(e => e.niveau === filters.niveau);
    return result;
  }

  getSeries(niveau?: string): Serie[] {
    if (niveau) return this.series.filter(s => s.niveau === niveau);
    return [...this.series];
  }

  getFilieres(etablissementId?: number): Filiere[] {
    if (etablissementId) return this.filieres.filter(f => f.etablissement_id === etablissementId);
    return [...this.filieres];
  }

  getDebouches(seriId?: number, filiereId?: number): Debouche[] {
    let result = [...this.debouches];
    if (seriId) result = result.filter(d => d.serie_id === seriId);
    if (filiereId) result = result.filter(d => d.filiere_id === filiereId);
    return result;
  }

  createAnalyse(data: Omit<Analyse, 'id' | 'date_analyse'>): Analyse {
    const analyse: Analyse = {
      id: this.nextId++,
      date_analyse: new Date().toISOString(),
      ...data
    };
    this.analyses.push(analyse);
    return analyse;
  }

  getAnalyses(utilisateurId: number): Analyse[] {
    return this.analyses.filter(a => a.utilisateur_id === utilisateurId);
  }

  createPreference(data: Omit<Preference, 'id'>): Preference {
    const preference: Preference = { id: this.nextId++, ...data };
    this.preferences.push(preference);
    return preference;
  }

  getPreference(utilisateurId: number): Preference | undefined {
    return this.preferences.find(p => p.utilisateur_id === utilisateurId);
  }

  updatePreference(utilisateurId: number, data: Partial<Preference>): Preference | null {
    const index = this.preferences.findIndex(p => p.utilisateur_id === utilisateurId);
    if (index === -1) return null;
    this.preferences[index] = { ...this.preferences[index], ...data };
    return this.preferences[index];
  }

  addHistorique(utilisateurId: number, action: string, description?: string) {
    this.historique.push({
      id: this.nextId++,
      utilisateur_id: utilisateurId,
      action,
      description,
      date_action: new Date().toISOString()
    });
  }

  getHistorique(utilisateurId: number): HistoriqueActivite[] {
    return this.historique.filter(h => h.utilisateur_id === utilisateurId);
  }
}

export const db = new SQLiteSimulator();