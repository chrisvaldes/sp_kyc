export interface VerificationResult {
  status: string;
  ocr_text: string;
  is_blurry: boolean;
  blur_variance: number;
  face_verified: boolean;
  similarity: number;
  match_score: number;
  payload: any;
  nom: string;
  prenom: string;
  dateNaissance: string;
}